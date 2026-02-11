import fs from "fs";
import path from "path";

const WAV_DIR = path.resolve("WAV_waves");
const MANIFEST_PATH = path.join(WAV_DIR, "manifest.json");
const OUT_PATH = path.join(WAV_DIR, "phoneme_map.json");

const TARGET_SR = 16000;
const FRAME_MS = 25;
const HOP_MS = 10;
const FFT_SIZE = 512;

const CLASS_SHAPE = {
  SIL:       { voiceGain: 0.82, noiseGain: 0.62, consonantTightness: 0.92, vowelFlow: 0.95, releaseScale: 0.9,  vibratoBoost: 0.0 },
  STOP:      { voiceGain: 1.08, noiseGain: 1.16, consonantTightness: 1.28, vowelFlow: 0.96, releaseScale: 0.96, vibratoBoost: 0.0005 },
  FRIC:      { voiceGain: 0.94, noiseGain: 1.28, consonantTightness: 1.34, vowelFlow: 0.92, releaseScale: 0.94, vibratoBoost: 0.0003 },
  VOW_BACK:  { voiceGain: 1.22, noiseGain: 0.86, consonantTightness: 1.0,  vowelFlow: 1.24, releaseScale: 1.1,  vibratoBoost: 0.003 },
  VOW_MID:   { voiceGain: 1.2,  noiseGain: 0.9,  consonantTightness: 1.04, vowelFlow: 1.22, releaseScale: 1.08, vibratoBoost: 0.0035 },
  VOW_FRONT: { voiceGain: 1.16, noiseGain: 0.94, consonantTightness: 1.08, vowelFlow: 1.18, releaseScale: 1.06, vibratoBoost: 0.0025 },
  SONORANT:  { voiceGain: 1.1,  noiseGain: 0.82, consonantTightness: 1.06, vowelFlow: 1.12, releaseScale: 1.08, vibratoBoost: 0.0015 },
  MIX:       { voiceGain: 1.02, noiseGain: 1.02, consonantTightness: 1.12, vowelFlow: 1.04, releaseScale: 1.0,  vibratoBoost: 0.001 }
};

const CLASS_ARPA_HINT = {
  SIL: "PAUSE",
  STOP: "T/K/P",
  FRIC: "S/SH/F",
  VOW_BACK: "AO/UW",
  VOW_MID: "AH/EH",
  VOW_FRONT: "IY/AE",
  SONORANT: "M/N/L/R",
  MIX: "AX"
};

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function round(v, digits = 5) {
  if (!Number.isFinite(v)) return 0;
  const p = 10 ** digits;
  return Math.round(v * p) / p;
}

function quantile(values, q) {
  if (!values.length) return 0;
  const s = [...values].sort((a, b) => a - b);
  const pos = clamp(q, 0, 1) * (s.length - 1);
  const lo = Math.floor(pos);
  const hi = Math.min(s.length - 1, lo + 1);
  const t = pos - lo;
  return lerp(s[lo], s[hi], t);
}

function mean(values) {
  if (!values.length) return 0;
  return values.reduce((acc, v) => acc + v, 0) / values.length;
}

function stddev(values, mu = mean(values)) {
  if (!values.length) return 0;
  const v = mean(values.map(x => (x - mu) ** 2));
  return Math.sqrt(v);
}

function toAscii(str) {
  return String(str || "").replace(/[^\x20-\x7E]/g, "");
}

function parseWavPCM16(buffer) {
  const dv = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  const readStr = (off, len) => {
    let out = "";
    for (let i = 0; i < len; i++) out += String.fromCharCode(dv.getUint8(off + i));
    return out;
  };
  if (readStr(0, 4) !== "RIFF" || readStr(8, 4) !== "WAVE") {
    throw new Error("Not a RIFF/WAVE file");
  }

  let offset = 12;
  let fmt = null;
  let dataOffset = -1;
  let dataSize = 0;

  while (offset + 8 <= dv.byteLength) {
    const chunkId = readStr(offset, 4);
    const chunkSize = dv.getUint32(offset + 4, true);
    const chunkData = offset + 8;

    if (chunkId === "fmt ") {
      fmt = {
        audioFormat: dv.getUint16(chunkData, true),
        channels: dv.getUint16(chunkData + 2, true),
        sampleRate: dv.getUint32(chunkData + 4, true),
        byteRate: dv.getUint32(chunkData + 8, true),
        blockAlign: dv.getUint16(chunkData + 12, true),
        bitsPerSample: dv.getUint16(chunkData + 14, true)
      };
    } else if (chunkId === "data") {
      dataOffset = chunkData;
      dataSize = chunkSize;
    }

    offset = chunkData + chunkSize + (chunkSize % 2);
  }

  if (!fmt || dataOffset < 0) {
    throw new Error("Missing fmt or data chunk");
  }
  if (fmt.audioFormat !== 1 || fmt.bitsPerSample !== 16) {
    throw new Error(`Unsupported WAV format: format=${fmt.audioFormat} bits=${fmt.bitsPerSample}`);
  }

  const samples = dataSize / (fmt.bitsPerSample / 8) / fmt.channels;
  const mono = new Float32Array(samples);
  let ptr = dataOffset;
  for (let i = 0; i < samples; i++) {
    let sum = 0;
    for (let c = 0; c < fmt.channels; c++) {
      const s16 = dv.getInt16(ptr, true);
      ptr += 2;
      sum += s16 / 32768;
    }
    mono[i] = sum / fmt.channels;
  }

  return {
    sampleRate: fmt.sampleRate,
    channels: fmt.channels,
    mono
  };
}

function resampleLinear(input, srcRate, dstRate) {
  if (srcRate === dstRate) return input;
  const outLen = Math.max(1, Math.floor(input.length * dstRate / srcRate));
  const out = new Float32Array(outLen);
  for (let i = 0; i < outLen; i++) {
    const srcPos = (i * srcRate) / dstRate;
    const lo = Math.floor(srcPos);
    const hi = Math.min(input.length - 1, lo + 1);
    const t = srcPos - lo;
    out[i] = input[lo] * (1 - t) + input[hi] * t;
  }
  return out;
}

function hammingWindow(n) {
  const win = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    win[i] = 0.54 - 0.46 * Math.cos((2 * Math.PI * i) / (n - 1));
  }
  return win;
}

function fftRadix2(re, im) {
  const n = re.length;
  let j = 0;
  for (let i = 0; i < n; i++) {
    if (i < j) {
      const tr = re[i];
      const ti = im[i];
      re[i] = re[j];
      im[i] = im[j];
      re[j] = tr;
      im[j] = ti;
    }
    let m = n >> 1;
    while (m >= 1 && j >= m) {
      j -= m;
      m >>= 1;
    }
    j += m;
  }

  for (let size = 2; size <= n; size <<= 1) {
    const half = size >> 1;
    const step = -2 * Math.PI / size;
    for (let i = 0; i < n; i += size) {
      for (let k = 0; k < half; k++) {
        const a = i + k;
        const b = a + half;
        const ang = step * k;
        const wr = Math.cos(ang);
        const wi = Math.sin(ang);
        const br = wr * re[b] - wi * im[b];
        const bi = wr * im[b] + wi * re[b];
        const ar = re[a];
        const ai = im[a];
        re[a] = ar + br;
        im[a] = ai + bi;
        re[b] = ar - br;
        im[b] = ai - bi;
      }
    }
  }
}

function computeFrameFeatures(samples, sr) {
  const frameSize = Math.round((FRAME_MS / 1000) * sr);
  const hopSize = Math.round((HOP_MS / 1000) * sr);
  const win = hammingWindow(frameSize);

  const re = new Float32Array(FFT_SIZE);
  const im = new Float32Array(FFT_SIZE);
  let prevMag = new Float32Array(FFT_SIZE / 2);

  const frames = [];
  const nyquist = sr / 2;
  const hzPerBin = nyquist / (FFT_SIZE / 2);

  for (let start = 0, idx = 0; start + frameSize <= samples.length; start += hopSize, idx++) {
    let rmsAcc = 0;
    let zc = 0;
    let prev = samples[start];
    for (let i = 0; i < frameSize; i++) {
      const s = samples[start + i];
      rmsAcc += s * s;
      if ((s >= 0 && prev < 0) || (s < 0 && prev >= 0)) zc++;
      prev = s;
      re[i] = s * win[i];
      im[i] = 0;
    }
    for (let i = frameSize; i < FFT_SIZE; i++) {
      re[i] = 0;
      im[i] = 0;
    }

    fftRadix2(re, im);

    let magSum = 0;
    let magLogSum = 0;
    let centroidNum = 0;
    let flux = 0;
    let low = 0;
    let mid = 0;
    let high = 0;
    const mag = new Float32Array(FFT_SIZE / 2);

    for (let b = 1; b < FFT_SIZE / 2; b++) {
      const m = Math.hypot(re[b], im[b]) + 1e-12;
      mag[b] = m;
      magSum += m;
      magLogSum += Math.log(m);
      const hz = b * hzPerBin;
      centroidNum += hz * m;
      const d = m - prevMag[b];
      flux += d > 0 ? d : 0;
      if (hz < 500) low += m;
      else if (hz < 2000) mid += m;
      else if (hz < 7000) high += m;
    }

    const centroid = magSum > 0 ? centroidNum / magSum : 0;
    const flatness = magSum > 0 ? Math.exp(magLogSum / (FFT_SIZE / 2 - 1)) / (magSum / (FFT_SIZE / 2 - 1)) : 0;
    const rms = Math.sqrt(rmsAcc / frameSize);
    const zcr = zc / frameSize;
    const totalBand = low + mid + high + 1e-9;

    frames.push({
      idx,
      start_s: start / sr,
      end_s: (start + frameSize) / sr,
      rms,
      zcr,
      centroid,
      flatness,
      flux,
      low_ratio: low / totalBand,
      mid_ratio: mid / totalBand,
      high_ratio: high / totalBand
    });

    prevMag = mag;
  }
  return { frames, frameSize, hopSize };
}

function splitByOnsets(segment, frames, fluxThresh, minSplitFrames) {
  const out = [];
  const from = segment.startIdx;
  const to = segment.endIdx;
  const splitPoints = [];
  let last = from;
  for (let i = from + minSplitFrames; i <= to - minSplitFrames; i++) {
    const f = frames[i];
    if (f.flux > fluxThresh) {
      if (i - last >= minSplitFrames) {
        splitPoints.push(i);
        last = i;
      }
    }
  }
  if (!splitPoints.length) return [segment];

  let s = from;
  splitPoints.forEach(point => {
    out.push({ startIdx: s, endIdx: point - 1, voiced: segment.voiced });
    s = point;
  });
  out.push({ startIdx: s, endIdx: to, voiced: segment.voiced });
  return out.filter(seg => seg.endIdx >= seg.startIdx);
}

function buildSegments(frames) {
  if (!frames.length) return { segments: [], thresholds: {} };

  const rmsVals = frames.map(f => f.rms);
  const fluxVals = frames.map(f => f.flux);
  const rmsNoise = quantile(rmsVals, 0.2);
  const rmsUpper = quantile(rmsVals, 0.8);
  const rmsThresh = rmsNoise + (rmsUpper - rmsNoise) * 0.2;
  const fluxMu = mean(fluxVals);
  const fluxSigma = stddev(fluxVals, fluxMu);
  const fluxThresh = fluxMu + fluxSigma * 0.75;
  const minFrames = Math.max(2, Math.round(0.04 / (HOP_MS / 1000)));

  const raw = [];
  let start = 0;
  let voiced = frames[0].rms >= rmsThresh;
  for (let i = 1; i < frames.length; i++) {
    const v = frames[i].rms >= rmsThresh;
    if (v !== voiced) {
      raw.push({ startIdx: start, endIdx: i - 1, voiced });
      start = i;
      voiced = v;
    }
  }
  raw.push({ startIdx: start, endIdx: frames.length - 1, voiced });

  const split = [];
  raw.forEach(seg => {
    if (seg.voiced && (seg.endIdx - seg.startIdx + 1) > minFrames * 2) {
      split.push(...splitByOnsets(seg, frames, fluxThresh, minFrames));
    } else {
      split.push(seg);
    }
  });

  const merged = [];
  split.forEach(seg => {
    const durFrames = seg.endIdx - seg.startIdx + 1;
    if (durFrames < minFrames && merged.length && merged[merged.length - 1].voiced === seg.voiced) {
      merged[merged.length - 1].endIdx = seg.endIdx;
    } else {
      merged.push({ ...seg });
    }
  });

  return {
    segments: merged,
    thresholds: {
      rms_noise: rmsNoise,
      rms_threshold: rmsThresh,
      flux_threshold: fluxThresh
    }
  };
}

function classifySegment(seg, frames, thresholds) {
  const s = seg.startIdx;
  const e = seg.endIdx;
  const f = frames.slice(s, e + 1);
  const dur = f.length * (HOP_MS / 1000);
  const avg = {
    rms: mean(f.map(x => x.rms)),
    zcr: mean(f.map(x => x.zcr)),
    centroid: mean(f.map(x => x.centroid)),
    flatness: mean(f.map(x => x.flatness)),
    flux: mean(f.map(x => x.flux)),
    low_ratio: mean(f.map(x => x.low_ratio)),
    mid_ratio: mean(f.map(x => x.mid_ratio)),
    high_ratio: mean(f.map(x => x.high_ratio))
  };

  let label = "MIX";
  let confidence = 0.55;

  if (!seg.voiced || avg.rms < thresholds.rms_threshold * 0.68) {
    label = "SIL";
    confidence = clamp(1 - (avg.rms / Math.max(1e-6, thresholds.rms_threshold)), 0.6, 0.98);
  } else if (dur < 0.085 && avg.flux > thresholds.flux_threshold * 0.92 && avg.high_ratio > 0.28) {
    label = "STOP";
    confidence = clamp(0.62 + (0.11 - dur) * 2 + (avg.high_ratio - 0.28), 0.6, 0.95);
  } else if (avg.high_ratio > 0.38 && avg.flatness > 0.42 && avg.zcr > 0.12) {
    label = "FRIC";
    confidence = clamp(0.62 + (avg.high_ratio - 0.38) + (avg.flatness - 0.42), 0.6, 0.96);
  } else if (avg.low_ratio > 0.44 && avg.centroid < 900 && avg.zcr < 0.1) {
    label = "VOW_BACK";
    confidence = clamp(0.64 + (avg.low_ratio - 0.44) + (900 - avg.centroid) / 3000, 0.62, 0.96);
  } else if (avg.mid_ratio > 0.44 && avg.centroid < 1800) {
    label = "VOW_MID";
    confidence = clamp(0.61 + (avg.mid_ratio - 0.44) + (1800 - avg.centroid) / 4600, 0.6, 0.94);
  } else if (avg.centroid >= 1800 && avg.flatness < 0.42) {
    label = "VOW_FRONT";
    confidence = clamp(0.6 + (avg.centroid - 1800) / 4200 + (0.42 - avg.flatness), 0.58, 0.93);
  } else if (avg.zcr < 0.085 && avg.flatness < 0.32) {
    label = "SONORANT";
    confidence = clamp(0.58 + (0.085 - avg.zcr) * 3 + (0.32 - avg.flatness), 0.56, 0.9);
  }

  return {
    class: label,
    confidence: clamp(confidence, 0.5, 0.98),
    arpa_hint: CLASS_ARPA_HINT[label] || "AX",
    shape: CLASS_SHAPE[label] || CLASS_SHAPE.MIX,
    features: avg
  };
}

function loadManifest() {
  if (!fs.existsSync(MANIFEST_PATH)) {
    throw new Error(`Missing WAV manifest: ${MANIFEST_PATH}. Run node generate_wav_manifest.mjs first.`);
  }
  const payload = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
  if (!Array.isArray(payload.tracks)) {
    throw new Error("Invalid WAV manifest format.");
  }
  return payload.tracks;
}

function processTrack(entry) {
  const absolute = path.join(path.resolve("."), "WAV_waves", entry.file);
  if (!fs.existsSync(absolute)) {
    throw new Error(`Missing WAV file: ${absolute}`);
  }
  const raw = fs.readFileSync(absolute);
  const parsed = parseWavPCM16(raw);
  const mono16k = resampleLinear(parsed.mono, parsed.sampleRate, TARGET_SR);

  const { frames } = computeFrameFeatures(mono16k, TARGET_SR);
  const { segments: rawSegments, thresholds } = buildSegments(frames);

  const segments = rawSegments.map((seg, idx) => {
    const info = classifySegment(seg, frames, thresholds);
    const start_s = frames[seg.startIdx]?.start_s ?? 0;
    const end_s = frames[seg.endIdx]?.end_s ?? start_s;
    return {
      index: idx,
      start_s: round(start_s, 4),
      end_s: round(end_s, 4),
      dur_s: round(Math.max(0, end_s - start_s), 4),
      class: info.class,
      arpa_hint: info.arpa_hint,
      confidence: round(info.confidence, 4),
      shape: {
        voiceGain: round(info.shape.voiceGain, 4),
        noiseGain: round(info.shape.noiseGain, 4),
        consonantTightness: round(info.shape.consonantTightness, 4),
        vowelFlow: round(info.shape.vowelFlow, 4),
        releaseScale: round(info.shape.releaseScale, 4),
        vibratoBoost: round(info.shape.vibratoBoost, 5)
      },
      features: {
        rms: round(info.features.rms, 6),
        zcr: round(info.features.zcr, 6),
        centroid: round(info.features.centroid, 3),
        flatness: round(info.features.flatness, 6),
        flux: round(info.features.flux, 6),
        low_ratio: round(info.features.low_ratio, 6),
        mid_ratio: round(info.features.mid_ratio, 6),
        high_ratio: round(info.features.high_ratio, 6)
      }
    };
  });

  const classCounts = {};
  segments.forEach(seg => {
    classCounts[seg.class] = (classCounts[seg.class] || 0) + 1;
  });

  const dominantClass = Object.entries(classCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "MIX";

  return {
    id: entry.id,
    file: toAscii(entry.file),
    path: toAscii(entry.path),
    track_number: entry.track_number ?? null,
    title: toAscii(entry.title || entry.file),
    sample_rate_source: parsed.sampleRate,
    sample_rate_analysis: TARGET_SR,
    duration_s: round(mono16k.length / TARGET_SR, 4),
    frame_ms: FRAME_MS,
    hop_ms: HOP_MS,
    thresholds: {
      rms_noise: round(thresholds.rms_noise, 8),
      rms_threshold: round(thresholds.rms_threshold, 8),
      flux_threshold: round(thresholds.flux_threshold, 8)
    },
    dominant_class: dominantClass,
    class_counts: classCounts,
    segments
  };
}

function main() {
  const manifestTracks = loadManifest();
  const tracks = manifestTracks.map(processTrack);
  const payload = {
    generated_at: new Date().toISOString(),
    source_manifest: "WAV_waves/manifest.json",
    notes: [
      "Proxy phoneme classes derived from acoustic features.",
      "Use this as WAV-ground-truth articulation stream during playback."
    ],
    tracks
  };

  fs.writeFileSync(OUT_PATH, `${JSON.stringify(payload, null, 2)}\n`);
  console.log(`Phoneme map generated: ${OUT_PATH}`);
  console.log(`Tracks processed: ${tracks.length}`);
}

main();

