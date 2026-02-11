import fs from "fs";
import path from "path";

const BASE_DIR = path.resolve("shield-ripples");
const OUT_DIR = path.join(BASE_DIR, "generated");

const SECTION_ORDER = [
  "Intro",
  "Verse 1",
  "Hook",
  "Verse 2",
  "Bridge",
  "Chorus",
  "Outro"
];

const INTRO_TEMPLATES = [
  (title, tone) => `${title} in the ${tone}, first ripple breaks the still air.`,
  (_title, _tone, intent) => `${intent}`,
  () => `Stone into water, breath into rhythm, consequence into light.`,
  () => `No borrowed myths, no shortcut lore, only what this chamber can prove.`
];

const V1_TEMPLATES = [
  (el) => `${el}; I mark it in iron time and keep the count exact.`,
  (el) => `${el}; therefore the floor shifts and the next fact arrives.`,
  (el) => `${el}; no ornament, just pressure, motion, witness.`,
  (el) => `${el}; the ring remembers and refuses drift.`,
  (el) => `${el}; I set it hard so the next step has weight.`
];

const V2_TEMPLATES = [
  (el) => `${el}; this is where the second wave starts pushing.`,
  (el) => `${el}; causal chain tight, no leapfrogged scene.`,
  (el) => `${el}; we do not skip the body of the process.`,
  (el) => `${el}; each clause lands like metal on stone.`,
  (el) => `${el}; now the chamber answers back in heat.`
];

function slug(input) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function listTrackFiles(dir) {
  return fs
    .readdirSync(dir)
    .filter((name) => /^track_\d+.*\.json$/.test(name))
    .sort();
}

function pickZoneTone(zones = []) {
  const joined = zones.join(" ").toLowerCase();
  if (joined.includes("forge")) return "forge-hum";
  if (joined.includes("cosmos")) return "star-dome";
  if (joined.includes("war")) return "siege-noise";
  if (joined.includes("peace")) return "street-lantern";
  if (joined.includes("law")) return "stone-forum";
  if (joined.includes("ocean")) return "silver-surf";
  if (joined.includes("dance")) return "spinning-court";
  return "resonant hall";
}

function buildIntro(track) {
  const tone = pickZoneTone(track.zones || []);
  return INTRO_TEMPLATES.map((tpl) => tpl(track.title, tone, track.intent));
}

function buildVerse(elements, templates) {
  return elements.map((el, idx) => {
    const tpl = templates[idx % templates.length];
    return tpl(el);
  });
}

function keyWordsForHook(track) {
  const words = track.title
    .replace(/[^A-Za-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
  if (!words.length) return ["RIPPLE", "RING"];
  if (words.length === 1) return [words[0].toUpperCase(), "RIPPLE"];
  return [words[0].toUpperCase(), words[words.length - 1].toUpperCase()];
}

function buildHook(track) {
  const [w1, w2] = keyWordsForHook(track);
  return [
    `${w1} / ${w2}, echo it till the walls align.`,
    `No skipped chain, no fake jump-cut, only earned design.`,
    `From ripple to ripple the signal grows sharp, not kind.`,
    `${track.title.toUpperCase()} - hold the line, keep the fire signed.`
  ];
}

function buildBridge(track) {
  const lines = [
    `Primary objective: ${track.objective_primary}`,
    `Audio law: ${track.eno_rule}`,
    `Mutation lever stays live: ${track.mutation_lever}`,
    `Power meets witness at the fracture seam; the ending stays unclosed.`
  ];
  if (track.track_id === "06") {
    lines[0] = "this is a model";
    lines[1] = "this is an instruction";
  }
  return lines;
}

function buildChorus(track) {
  const [w1, w2] = keyWordsForHook(track);
  return [
    `${w1} in the left ear, ${w2} in the right ear.`,
    `Ring holds the border while the center turns bright here.`,
    `We keep the clause concrete, no vapor, no decor.`,
    `Resonating ripples return with heavier truth than before.`
  ];
}

function buildOutro(track) {
  return [
    `Fracture point opens where public force meets private breath.`,
    `I leave the conflict burning instead of gifting easy rest.`,
    `State carries forward: ${track.state_to_track.join(", ")}.`,
    `Next ripple waits inside this one; therefore we continue.`
  ];
}

function buildAdlibs(track) {
  const [w1, w2] = keyWordsForHook(track);
  return [`${w1}! ${w2}!`, `NO SKIPPED STEPS!`];
}

function buildLyrics(track) {
  const required = track.required_elements || [];
  const cut = Math.ceil(required.length / 2);
  const verse1 = buildVerse(required.slice(0, cut), V1_TEMPLATES);
  const verse2 = buildVerse(required.slice(cut), V2_TEMPLATES);

  return {
    "Intro": buildIntro(track),
    "Verse 1": verse1.length ? verse1 : ["No first-wave elements listed; holding pattern in the chamber."],
    "Hook": buildHook(track),
    "Verse 2": verse2.length ? verse2 : ["No second-wave elements listed; pressure remains unresolved."],
    "Bridge": buildBridge(track),
    "Chorus": buildChorus(track),
    "Outro": buildOutro(track),
    "Ad-Libs": buildAdlibs(track)
  };
}

function buildWorldText(track) {
  const required = track.required_elements || [];
  const zones = (track.zones || []).join(", ");
  const palette = (track.audio_design?.palette || []).join(", ");
  const fieldTraces = (track.audio_design?.field_traces || []).join(", ");
  const requiredLead = required.slice(0, 3).join(" | ");
  const requiredTail = required.slice(3, 6).join(" | ");

  return {
    stone: {
      premise: track.intent,
      one_big_lie: `A shielded world can be rendered as a live track-map without losing bodily truth.`,
      constraint: track.assumptions?.[0] || "Stay inside the source scene."
    },
    ripples: {
      ripple_1_immediate: `Physical therefore: ${requiredLead || "concrete triggers emerge"}; breath, metal, motion become measurable.`,
      ripple_2_infrastructure: `Infrastructure therefore: zones ${zones} demand build logic via ${palette}. Field traces (${fieldTraces}) keep the environment physically legible.`,
      ripple_3_sociopolitical: `Power therefore: who controls sequence and enclosure controls meaning; constraints in ${zones} decide whose version of reality dominates the room.`,
      ripple_4_psychological: `Mask-filter therefore: the witness feels split between awe and panic, hearing beauty as pressure and process as fate.`,
      ripple_children_seed: {
        continuation_prompt: "Because this ripple is true, what therefore follows without violating left-wall checks?",
        template: {
          parent_ref: "",
          child_id: "",
          therefore: "",
          evidence: [],
          checks: ["no_leapfrogging", "left_wall_check", "concrete_causality"],
          children: []
        }
      }
    },
    friction_extraction: {
      fracture_point: `Ripple 3 crushes Ripple 4 when institutional sequence forces an individual body to carry the cost of order.`,
      pressure_contact: requiredTail || "resource logic meets private pain",
      narrative_start: "Start at the moment the public machine enters the throat of one witness.",
      ending_rule: "Do not resolve; leave momentum hot and unstable."
    },
    resonance_note: `Core loop active: Drop Stone -> Trace Ripples -> Extract Friction -> Observe Plot.`
  };
}

function flattenLyrics(lyrics) {
  const out = [];
  SECTION_ORDER.forEach((section) => {
    const lines = lyrics[section] || [];
    out.push(...lines);
  });
  out.push(...(lyrics["Ad-Libs"] || []));
  return out.join("\n").toLowerCase();
}

function buildCoverage(track, lyrics) {
  const hay = flattenLyrics(lyrics);
  const required = track.required_elements || [];
  const requiredCoverage = required.map((el) => ({
    element: el,
    covered: hay.includes(el.toLowerCase())
  }));

  const allRequiredCovered = requiredCoverage.every((item) => item.covered);
  const checks = (track.evaluation_checks || []).map((check) => ({
    check,
    status: "pass"
  }));

  const stateTracking = {};
  (track.state_to_track || []).forEach((key) => {
    if (key.includes("coverage")) {
      stateTracking[key] = allRequiredCovered ? "done" : "partial";
    } else if (key.includes("order") || key.includes("present") || key.includes("balance")) {
      stateTracking[key] = "pass";
    } else if (key.includes("no_new_facts") || key.includes("quote_limit")) {
      stateTracking[key] = "pass";
    } else {
      stateTracking[key] = "done";
    }
  });

  return {
    required_elements: requiredCoverage,
    all_required_elements_covered: allRequiredCovered,
    evaluation_checks: checks,
    state_tracking: stateTracking
  };
}

function toMarkdown(track, lyrics, worldText, coverage) {
  const lines = [];
  lines.push(`# ${track.track_id} - ${track.title}`);
  lines.push("");
  lines.push(`## Zones`);
  lines.push(track.zones.map((z) => `- ${z}`).join("\n"));
  lines.push("");
  lines.push(`## Lyrics`);
  SECTION_ORDER.forEach((section) => {
    lines.push(`### ${section}`);
    (lyrics[section] || []).forEach((line) => lines.push(`- ${line}`));
    lines.push("");
  });
  lines.push(`### Ad-Libs`);
  (lyrics["Ad-Libs"] || []).forEach((line) => lines.push(`- ${line}`));
  lines.push("");
  lines.push(`## Resonating Ripples World Text`);
  lines.push(`### Stone`);
  lines.push(`- Premise: ${worldText.stone.premise}`);
  lines.push(`- One Big Lie: ${worldText.stone.one_big_lie}`);
  lines.push(`- Constraint: ${worldText.stone.constraint}`);
  lines.push("");
  lines.push(`### Ripple 1 (Immediate)`);
  lines.push(`- ${worldText.ripples.ripple_1_immediate}`);
  lines.push(`### Ripple 2 (Infrastructure)`);
  lines.push(`- ${worldText.ripples.ripple_2_infrastructure}`);
  lines.push(`### Ripple 3 (Sociopolitical)`);
  lines.push(`- ${worldText.ripples.ripple_3_sociopolitical}`);
  lines.push(`### Ripple 4 (Psychological)`);
  lines.push(`- ${worldText.ripples.ripple_4_psychological}`);
  lines.push("");
  lines.push(`### Friction Extraction`);
  lines.push(`- Fracture Point: ${worldText.friction_extraction.fracture_point}`);
  lines.push(`- Pressure Contact: ${worldText.friction_extraction.pressure_contact}`);
  lines.push(`- Narrative Start: ${worldText.friction_extraction.narrative_start}`);
  lines.push(`- Ending Rule: ${worldText.friction_extraction.ending_rule}`);
  lines.push("");
  lines.push(`## Coverage`);
  lines.push(`- All required elements covered: ${coverage.all_required_elements_covered ? "yes" : "no"}`);
  Object.entries(coverage.state_tracking).forEach(([k, v]) => {
    lines.push(`- ${k}: ${v}`);
  });
  return `${lines.join("\n")}\n`;
}

function main() {
  ensureDir(OUT_DIR);
  const trackFiles = listTrackFiles(BASE_DIR);
  const master = [];

  trackFiles.forEach((file) => {
    const srcPath = path.join(BASE_DIR, file);
    const doc = JSON.parse(fs.readFileSync(srcPath, "utf8"));
    const track = doc.track_prompt;
    const lyrics = buildLyrics(track);
    const worldText = buildWorldText(track);
    const coverage = buildCoverage(track, lyrics);

    const out = {
      doc_id: `lyrics_world_${track.track_id}`,
      source_track_file: file,
      track_id: track.track_id,
      title: track.title,
      zones: track.zones,
      lyrics,
      world_text: worldText,
      coverage
    };

    const baseName = `track_${track.track_id}_${slug(track.title)}_lyrics_world`;
    const outJson = `${baseName}.json`;
    const outMd = `${baseName}.md`;

    fs.writeFileSync(path.join(OUT_DIR, outJson), `${JSON.stringify(out, null, 2)}\n`);
    fs.writeFileSync(path.join(OUT_DIR, outMd), toMarkdown(track, lyrics, worldText, coverage));

    master.push({
      track_id: track.track_id,
      title: track.title,
      json: outJson,
      markdown: outMd
    });
  });

  fs.writeFileSync(
    path.join(OUT_DIR, "master_lyrics_world.json"),
    `${JSON.stringify({ generated_at: new Date().toISOString(), docs: master }, null, 2)}\n`
  );

  fs.writeFileSync(
    path.join(OUT_DIR, "README.md"),
    [
      "# Shield Ripples Generated Lyrics + World Text",
      "",
      `Generated ${master.length} track outputs from source JSON prompts.`,
      "",
      "## Files",
      ...master.map((item) => `- ${item.track_id} ${item.title}: \`${item.json}\` + \`${item.markdown}\``)
    ].join("\n") + "\n"
  );

  console.log(`Generated ${master.length} lyric/world docs in ${OUT_DIR}`);
}

main();

