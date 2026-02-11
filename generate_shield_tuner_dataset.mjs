import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const WAV_DIR = path.join(ROOT, 'WAV_waves');
const MANIFEST_PATH = path.join(WAV_DIR, 'manifest.json');
const PHONEME_PATH = path.join(WAV_DIR, 'phoneme_map.json');
const OUT_PATH = path.join(WAV_DIR, 'shield_tuner_dataset.json');

function parseWavPCM16(buffer) {
  const dv = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  const readStr = (off, len) => {
    let out = '';
    for (let i = 0; i < len; i++) out += String.fromCharCode(dv.getUint8(off + i));
    return out;
  };

  if (readStr(0, 4) !== 'RIFF' || readStr(8, 4) !== 'WAVE') {
    throw new Error('Not a RIFF/WAVE file');
  }

  let offset = 12;
  let fmt = null;
  let dataOffset = -1;
  let dataSize = 0;

  while (offset + 8 <= dv.byteLength) {
    const chunkId = readStr(offset, 4);
    const chunkSize = dv.getUint32(offset + 4, true);
    const chunkData = offset + 8;

    if (chunkId === 'fmt ') {
      fmt = {
        audioFormat: dv.getUint16(chunkData, true),
        channels: dv.getUint16(chunkData + 2, true),
        sampleRate: dv.getUint32(chunkData + 4, true),
        bitsPerSample: dv.getUint16(chunkData + 14, true)
      };
    } else if (chunkId === 'data') {
      dataOffset = chunkData;
      dataSize = chunkSize;
    }

    offset = chunkData + chunkSize + (chunkSize % 2);
  }

  if (!fmt || dataOffset < 0) {
    throw new Error('Missing fmt or data chunk');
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

function hammingWindow(n) {
  const out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    out[i] = 0.54 - 0.46 * Math.cos((2 * Math.PI * i) / (n - 1));
  }
  return out;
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

function downsampleEnvelope(samples, points = 256) {
  const out = new Array(points).fill(0);
  const chunk = Math.max(1, Math.floor(samples.length / points));
  for (let i = 0; i < points; i++) {
    let peak = 0;
    const s = i * chunk;
    const e = Math.min(samples.length, s + chunk);
    for (let j = s; j < e; j++) {
      const a = Math.abs(samples[j]);
      if (a > peak) peak = a;
    }
    out[i] = Number(peak.toFixed(6));
  }
  return out;
}

function computeTrackFeatures(mono, sampleRate) {
  const FFT = 1024;
  const HOP = 256;
  const FRAME = 1024;
  const BINS = FFT >> 1;
  const TERRAIN_BINS = 48;

  const win = hammingWindow(FRAME);
  const re = new Float32Array(FFT);
  const im = new Float32Array(FFT);
  let prevMag = new Float32Array(BINS);

  let rmsMean = 0;
  let rmsPeak = 0;
  let zcrMean = 0;
  let centroidMean = 0;
  let flatnessMean = 0;
  let fluxMean = 0;
  let frames = 0;

  const meanBins = new Float64Array(TERRAIN_BINS);
  const meanSqBins = new Float64Array(TERRAIN_BINS);

  for (let start = 0; start + FRAME <= mono.length; start += HOP) {
    let rmsAcc = 0;
    let zc = 0;
    let prev = mono[start];
    for (let i = 0; i < FRAME; i++) {
      const s = mono[start + i];
      rmsAcc += s * s;
      if ((s >= 0 && prev < 0) || (s < 0 && prev >= 0)) zc++;
      prev = s;
      re[i] = s * win[i];
      im[i] = 0;
    }
    for (let i = FRAME; i < FFT; i++) {
      re[i] = 0;
      im[i] = 0;
    }

    fftRadix2(re, im);

    let magSum = 0;
    let magLogSum = 0;
    let centroidAcc = 0;
    let flux = 0;
    const mag = new Float32Array(BINS);

    for (let b = 1; b < BINS; b++) {
      const m = Math.hypot(re[b], im[b]) + 1e-12;
      mag[b] = m;
      magSum += m;
      magLogSum += Math.log(m);
      const hz = (b / BINS) * (sampleRate / 2);
      centroidAcc += hz * m;
      const d = m - prevMag[b];
      flux += d > 0 ? d : 0;

      const tb = Math.min(TERRAIN_BINS - 1, Math.floor((b / BINS) * TERRAIN_BINS));
      meanBins[tb] += m;
      meanSqBins[tb] += m * m;
    }

    const rms = Math.sqrt(rmsAcc / FRAME);
    const zcr = zc / FRAME;
    const centroid = magSum > 1e-9 ? centroidAcc / magSum : 0;
    const flatness = magSum > 1e-9
      ? Math.exp(magLogSum / (BINS - 1)) / (magSum / (BINS - 1))
      : 0;

    rmsMean += rms;
    rmsPeak = Math.max(rmsPeak, rms);
    zcrMean += zcr;
    centroidMean += centroid;
    flatnessMean += flatness;
    fluxMean += flux;
    frames++;
    prevMag = mag;
  }

  if (!frames) frames = 1;

  const binMean = [];
  const binVar = [];
  let meanTotal = 0;
  for (let i = 0; i < TERRAIN_BINS; i++) {
    const m = meanBins[i] / frames;
    const v = Math.max(0, meanSqBins[i] / frames - m * m);
    binMean.push(m);
    binVar.push(v);
    meanTotal += m;
  }
  const norm = meanTotal > 1e-9 ? meanTotal : 1;
  const binEnergy = binMean.map(v => v / norm);

  const hzForBin = idx => ((idx + 0.5) / TERRAIN_BINS) * (sampleRate / 2);

  const constructive = binEnergy
    .map((v, idx) => ({ hz: hzForBin(idx), score: v }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 10)
    .map(x => Number(x.hz.toFixed(2)));

  const deconstructive = binVar
    .map((v, idx) => ({ hz: hzForBin(idx), score: v * (1 - binEnergy[idx]) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 10)
    .map(x => Number(x.hz.toFixed(2)));

  return {
    duration_s: Number((mono.length / sampleRate).toFixed(4)),
    sample_rate: sampleRate,
    frame_count: frames,
    rms_mean: Number((rmsMean / frames).toFixed(6)),
    rms_peak: Number(rmsPeak.toFixed(6)),
    zcr_mean: Number((zcrMean / frames).toFixed(6)),
    centroid_mean_hz: Number((centroidMean / frames).toFixed(3)),
    flatness_mean: Number((flatnessMean / frames).toFixed(6)),
    flux_mean: Number((fluxMean / frames).toFixed(6)),
    spectral_bins: binEnergy.map(v => Number(v.toFixed(7))),
    constructive_hz: constructive,
    deconstructive_hz: deconstructive,
    waveform_envelope_256: downsampleEnvelope(mono, 256)
  };
}

function main() {
  if (!fs.existsSync(MANIFEST_PATH)) {
    throw new Error(`Missing manifest: ${MANIFEST_PATH}`);
  }
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  let phonemeMap = null;
  if (fs.existsSync(PHONEME_PATH)) {
    phonemeMap = JSON.parse(fs.readFileSync(PHONEME_PATH, 'utf8'));
  }

  const phonemeById = {};
  (phonemeMap?.tracks || []).forEach(track => {
    if (track?.id) phonemeById[track.id] = track;
  });

  const tracks = [];
  for (const track of manifest.tracks || []) {
    const relPath = decodeURIComponent(String(track.path || '').replace(/^\.\//, ''));
    const absPath = path.join(ROOT, relPath);
    const buf = fs.readFileSync(absPath);
    const wav = parseWavPCM16(buf);
    const stats = computeTrackFeatures(wav.mono, wav.sampleRate);
    tracks.push({
      id: track.id,
      file: track.file,
      path: track.path,
      track_number: track.track_number,
      title: track.title,
      bytes: track.bytes,
      ...stats,
      phoneme_track: phonemeById[track.id] || null
    });
    console.log(`processed ${track.track_number}: ${track.title}`);
  }

  const payload = {
    version: 'shield-tuner-v1',
    generated_at: new Date().toISOString(),
    source_manifest: './WAV_waves/manifest.json',
    source_phoneme_map: fs.existsSync(PHONEME_PATH) ? './WAV_waves/phoneme_map.json' : null,
    count: tracks.length,
    tracks
  };

  fs.writeFileSync(OUT_PATH, `${JSON.stringify(payload, null, 2)}\n`);
  console.log(`wrote ${OUT_PATH}`);
}

main();
