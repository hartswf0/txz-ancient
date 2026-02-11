import fs from "fs";
import path from "path";

const WAV_DIR = path.resolve("WAV_waves");
const OUT_FILE = path.join(WAV_DIR, "manifest.json");

function toSlug(input) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function humanTitleFromFilename(base) {
  const noExt = base.replace(/\.wav$/i, "");
  return noExt
    .replace(/_/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseTrackNumber(name) {
  const m = name.match(/track[_\s-]*(\d+)/i);
  return m ? parseInt(m[1], 10) : null;
}

function main() {
  if (!fs.existsSync(WAV_DIR)) {
    throw new Error(`Missing directory: ${WAV_DIR}`);
  }

  const files = fs.readdirSync(WAV_DIR)
    .filter((file) => /\.wav$/i.test(file))
    .sort((a, b) => {
      const ta = parseTrackNumber(a) ?? Number.MAX_SAFE_INTEGER;
      const tb = parseTrackNumber(b) ?? Number.MAX_SAFE_INTEGER;
      if (ta !== tb) return ta - tb;
      return a.localeCompare(b);
    });

  const tracks = files.map((file, idx) => {
    const abs = path.join(WAV_DIR, file);
    const stat = fs.statSync(abs);
    const trackNum = parseTrackNumber(file);
    return {
      id: `wav_${String(idx + 1).padStart(2, "0")}`,
      file,
      path: `./WAV_waves/${encodeURIComponent(file).replace(/%2F/g, "/")}`,
      track_number: trackNum,
      title: humanTitleFromFilename(file),
      slug: toSlug(file.replace(/\.wav$/i, "")),
      bytes: stat.size
    };
  });

  const payload = {
    generated_at: new Date().toISOString(),
    source_dir: "WAV_waves",
    count: tracks.length,
    tracks
  };

  fs.writeFileSync(OUT_FILE, `${JSON.stringify(payload, null, 2)}\n`);
  console.log(`WAV manifest generated: ${OUT_FILE}`);
  console.log(`Tracks: ${tracks.length}`);
}

main();

