import fs from "fs";
import path from "path";

const ROOT = path.resolve(".");
const mdPath = path.join(ROOT, "shield-ripples", "final-production-kit", "album_10_tracks_full.md");
const outJson = path.join(ROOT, "shield-ripples", "final-production-kit", "album_10_tracks_full.json");
const outJs = path.join(ROOT, "shield-ripples", "final-production-kit", "album_10_tracks_full.bundle.js");

const SECTION_HEADER = /^\[(Intro|Verse 1|Hook|Verse 2|Bridge|Outro)\]\s*$/i;
const TRACK_HEADER = /^## TRACK\s+(\d+)\s*-\s*(.+)$/i;

function normalizeLine(line) {
  return line.replace(/\r/g, "").trimEnd();
}

function cleanLyricLine(line) {
  return line.replace(/\s+/g, " ").trim();
}

function parseTrackBlock(lines, trackId, title) {
  const meta = {};
  const sections = [];
  let currentSection = null;
  let hookCount = 0;
  let seenLyrics = false;

  const pushSectionIfNeeded = () => {
    if (!currentSection) return;
    currentSection.lines = currentSection.lines
      .map(cleanLyricLine)
      .filter(Boolean);
    currentSection.text = currentSection.lines.join(" ");
    sections.push(currentSection);
  };

  for (const raw of lines) {
    const line = normalizeLine(raw);
    if (!line.trim()) continue;

    const secMatch = line.trim().match(SECTION_HEADER);
    if (secMatch) {
      seenLyrics = true;
      pushSectionIfNeeded();
      const base = secMatch[1].replace(/\s+/g, " ").trim();
      let name = base;
      if (base.toLowerCase() === "hook") {
        hookCount += 1;
        name = hookCount > 1 ? `Hook ${hookCount}` : "Hook";
      }
      currentSection = { name, lines: [] };
      continue;
    }

    if (!seenLyrics) {
      const idx = line.indexOf(":");
      if (idx > 0 && idx < 40) {
        const k = line.slice(0, idx).trim();
        const v = line.slice(idx + 1).trim();
        if (k && v) {
          meta[k] = v;
          continue;
        }
      }
    }

    if (currentSection) {
      currentSection.lines.push(line.trim());
    }
  }

  pushSectionIfNeeded();

  return {
    track_id: String(trackId).padStart(2, "0"),
    title: title.trim(),
    metadata: meta,
    sections
  };
}

function parseAlbumMarkdown(md) {
  const lines = md.split("\n");
  const tracks = [];

  let activeTrackId = null;
  let activeTitle = null;
  let activeLines = [];

  const flushTrack = () => {
    if (!activeTrackId || !activeTitle) return;
    const parsed = parseTrackBlock(activeLines, activeTrackId, activeTitle);
    if (parsed.sections.length) {
      tracks.push(parsed);
    }
  };

  for (const raw of lines) {
    const line = normalizeLine(raw);
    const match = line.match(TRACK_HEADER);
    if (match) {
      flushTrack();
      activeTrackId = match[1];
      activeTitle = match[2];
      activeLines = [];
      continue;
    }
    if (activeTrackId) {
      activeLines.push(line);
    }
  }
  flushTrack();

  return tracks;
}

function main() {
  if (!fs.existsSync(mdPath)) {
    throw new Error(`Missing source markdown: ${mdPath}`);
  }
  const md = fs.readFileSync(mdPath, "utf8");
  const tracks = parseAlbumMarkdown(md);
  if (!tracks.length) {
    throw new Error("No tracks parsed from album markdown.");
  }

  const payload = {
    source_markdown: "shield-ripples/final-production-kit/album_10_tracks_full.md",
    generated_at: new Date().toISOString(),
    tracks
  };

  fs.writeFileSync(outJson, `${JSON.stringify(payload, null, 2)}\n`);

  const js = `window.TX160_LYRICS_BUNDLE = ${JSON.stringify(payload, null, 2)};\n`;
  fs.writeFileSync(outJs, js);

  console.log(`Generated bundle for ${tracks.length} tracks.`);
  console.log(`JSON: ${outJson}`);
  console.log(`JS:   ${outJs}`);
}

main();

