import fs from "fs";
import path from "path";

const outDir = path.resolve("shield-ripples");
fs.mkdirSync(outDir, { recursive: true });

const orchestration = {
  Meta: {
    Engine_Name: "Tchaikovsky_Ripple_Simulator",
    Logic_Framework: "Recursive_Consequence_Modeling",
    Core_Loop: "Drop Stone -> Trace Ripples -> Extract Friction -> Observe Plot"
  },
  System_Role:
    "You are a Ripple Architect. Follow one premise across recursive therefore-steps. Never skip causal layers.",
  Ripple_Process_Model: {
    Input_Layer: {
      name: "The_Stone",
      action: "Define the One Big Lie / track premise.",
      constraint: "Only one permitted Left-Wall violation."
    },
    Processing_Layer: {
      name: "The_Ripples",
      Sequence: [
        {
          id: "Ripple_1_Immediate",
          focus: "Biological & Physical Realities",
          prompt:
            "If [The_Stone] is true, what immediate physical/scientific therefore follows?"
        },
        {
          id: "Ripple_2_Infrastructure",
          focus: "Economic & Architectural Impact",
          prompt:
            "Because [Ripple_1] is true, how is the city/world physically built or sustained? Therefore?"
        },
        {
          id: "Ripple_3_Sociopolitical",
          focus: "Power Dynamics & Factionalism",
          prompt:
            "Because [Ripple_2] changed resources, who gains power and who loses it? Therefore?"
        },
        {
          id: "Ripple_4_Psychological",
          focus: "The Individual & The Numinous",
          prompt:
            "Because [Ripple_3] defines social order, how does the common Pawn Broker feel? Therefore?"
        }
      ]
    },
    Output_Layer: {
      name: "Friction_Extraction",
      logic: [
        "Identify where Ripple 3 (Power) crushes Ripple 4 (Individual).",
        "This contact is the Fracture Point.",
        "Narrative begins at the Fracture Point."
      ]
    }
  },
  Validation_Rules: [
    "No Leapfrogging: do not model society before biology/physics layer.",
    "Left Wall Check: if a therefore violates known physics outside the Stone, recalculate.",
    "Unearned Ending Rule: do not solve conflict; end in momentum and fire."
  ],
  Sensory_Directive:
    "Describe final Fracture Point as panicky cacophony through the character Mask Filter at Ripple 4."
};

const tracks = [
  {
    track_id: "01",
    title: "WELCOME, GODDESS",
    zones: ["Z0_FORGE(preheat)", "palace_threshold"],
    assumptions: ["Use only the provided Pope excerpt as source; no outside lore."],
    intent:
      "Open the album at the threshold where hospitality admits grief into the forge-world.",
    objective_primary:
      "Generate full performance lyrics that stage welcome as a gate mechanism that enables craft-ritual.",
    deliverables: [
      "Full lyrics with sections: Intro, Verse 1, Hook, Verse 2, Bridge, Chorus, Outro",
      "1-2 ad-lib slogans for live delivery (ALL CAPS) that do not add new plot"
    ],
    style_invariants: [
      "Original voice; do NOT imitate any specific living artist.",
      "Energy: tech-ancestral surreal + street-poetic; slogan-heavy choruses.",
      "No long quotation of the poem (max 1 short phrase <=10 words)."
    ],
    content_invariants: [
      "No empty praise; every bar must point to an action/object/state from the excerpt."
    ],
    required_elements: [
      "welcoming address inside honored walls",
      "stranger-return framing",
      "permission/command invitation (lay the command)"
    ],
    audio_design: {
      tempo_bpm: 86,
      palette: [
        "stone-hall reverb",
        "distant bellows breath",
        "single anvil hit every 8 bars"
      ],
      field_traces: ["footsteps on basalt", "door latch", "inhale before speech"]
    },
    eno_rule: "Stereo widens on gate-word; narrows on stranger.",
    mutation_lever: "Swap gate-word (welcome/honor/duty) and rewrite only Hook.",
    action_space_allowed: [
      "compress scene into concrete images",
      "call-and-response chants",
      "internal rhyme + percussive consonants"
    ],
    evaluation_checks: [
      "All required_elements appear explicitly.",
      "No new story facts beyond excerpt.",
      "Hook is memorable + chantable (<=4 lines).",
      "Sections match deliverables.",
      "No direct voice imitation; no long poem quotes."
    ],
    state_to_track: ["coverage_required_elements", "no_new_facts"]
  },
  {
    track_id: "02",
    title: "CRYSTAL DROPS",
    zones: ["Z13_ARMOR_DELIVERY(foreshadow)", "Z0_FORGE(foreshadow)"],
    assumptions: [
      "Only use events explicitly in excerpt (Thetis, son, prize taken, friend uses arms, friend slain)."
    ],
    intent:
      "Make the mother’s plea a thick packet: grief -> political demand -> request for new arms.",
    objective_primary:
      "Translate Thetis grief into clear ask for immortal arms while preserving causal chain.",
    deliverables: ["Full lyrics: Intro, Verse 1, Hook, Verse 2, Bridge, Chorus, Outro"],
    style_invariants: [
      "Original voice; no living-artist imitation.",
      "Tech-ancestral imagery + grounded family grief; slogans + chants.",
      "Max 1 short poem phrase <=10 words."
    ],
    content_invariants: [
      "Maintain order: grief -> son raised -> sent to Troy -> prize stolen -> refusal to fight -> friend uses arms -> friend slain -> ask Vulcan."
    ],
    required_elements: [
      "crystal drops/tears trembling",
      "Thetis uniquely burdened",
      "son grew like a plant under her care",
      "sent to Troy; will not return",
      "prize robbed by king; grief",
      "friend used arms/steeds/forces; nearly conquers",
      "friend slain; armor/life/fame lost",
      "explicit request: immortal arms for short-lived son"
    ],
    audio_design: {
      tempo_bpm: 82,
      palette: ["no drums until Hook", "sub-bass like deep water", "glassy ticks = tears"],
      field_traces: ["voice crack on a name", "swallow + exhale"]
    },
    eno_rule: "Kick enters only when plea becomes command.",
    mutation_lever:
      "Switch POV (mother / silent witness / forge listening) without changing required_elements.",
    action_space_allowed: [
      "encode causality as because/therefore lines",
      "turn key moments into refrain anchors"
    ],
    evaluation_checks: [
      "All required_elements present.",
      "Causal order preserved.",
      "No extra mythology or names beyond excerpt.",
      "Hook contains explicit ask."
    ],
    state_to_track: ["coverage_required_elements", "causal_order", "quote_limit"]
  },
  {
    track_id: "03",
    title: "OATH: ENVIED ARMS",
    zones: ["Z0_FORGE(vow)", "Z13_ARMOR_DELIVERY(setup)"],
    assumptions: [
      "Vulcan cannot stop Fate; can forge envied arms for ages to wonder."
    ],
    intent: "Craft-as-consolation: engineering vow in the face of Fate.",
    objective_primary:
      "Convert Vulcan reply into oath: constraint acknowledged -> craft offered -> future gaze invoked.",
    deliverables: ["Full lyrics: Intro, Verse 1, Hook, Verse 2, Bridge, Chorus, Outro"],
    style_invariants: [
      "Original voice; no living-artist imitation.",
      "Minimal but forceful; vow-language; slogan-ready hook."
    ],
    content_invariants: [
      "Explicitly state: cannot hide from Fate; can forge arms that amaze ages/world."
    ],
    required_elements: [
      "comfort/reassurance to Thetis",
      "cannot repel cruel stroke / cannot hide from Fates",
      "will forge most envied arms",
      "wondering ages / world’s amaze"
    ],
    audio_design: {
      tempo_bpm: 94,
      palette: ["steady stamped snare", "unresolved pad", "bright chime = ages"],
      field_traces: ["embers shifting", "calm voice over room noise"]
    },
    eno_rule: "Harmony avoids resolution (Fate remains).",
    mutation_lever: "Rewrite Hook as contract clauses; keep meaning unchanged.",
    action_space_allowed: ["oath phrasing", "call-and-response hook", "dense internal rhyme"],
    evaluation_checks: [
      "All required_elements included.",
      "Mentions both constraint (Fate) and offer (forge).",
      "No new plot or outside lore."
    ],
    state_to_track: ["coverage_required_elements", "constraint_offer_balance"]
  },
  {
    track_id: "04",
    title: "TWENTY FORGES",
    zones: ["Z0_FORGE"],
    assumptions: ["Forge is a control system: loud/low bellows modulate outcome."],
    intent:
      "Industrial ritual: forge as governed atmosphere (breath, heat, metal, rebound).",
    objective_primary:
      "Sonify manufacturing process as ordered operations (blow -> catch fires -> roll metals -> tools -> rebound).",
    deliverables: ["Full lyrics: Intro, Verse 1, Hook, Verse 2, Bridge, Chorus, Outro"],
    style_invariants: [
      "Original voice; no living-artist imitation.",
      "Percussive diction; onomatopoeia; slogan hook."
    ],
    content_invariants: ["Do not skip steps; keep operations concrete."],
    required_elements: [
      "bellows with iron mouths; resounding breath",
      "blast loud/low; tempest/gentle",
      "twenty forges catch at once",
      "silver bars roll; brass; tin; solid gold",
      "eternal anvils fixed",
      "hammer in right hand; tongs in left; turn vexed metal",
      "thick strong strokes; vaults rebound"
    ],
    audio_design: {
      tempo_bpm: 78,
      palette: ["bellows whoosh", "anvil hits as snare", "metal-name timbre swaps"],
      field_traces: ["tongs clack", "hiss", "hammer echo"]
    },
    eno_rule: "Mix automates loud/low; fires pan in ring.",
    mutation_lever: "Swap order of metals without changing actions/tools.",
    action_space_allowed: [
      "stepwise process narration",
      "percussive rhyme",
      "sound-words"
    ],
    evaluation_checks: [
      "Every required_element appears.",
      "Operations appear in correct order.",
      "No new tools beyond excerpt."
    ],
    state_to_track: ["coverage_required_elements", "process_order"]
  },
  {
    track_id: "05",
    title: "THREEFOLD RIM",
    zones: ["Z1_RIM"],
    assumptions: [
      "Rim/chain/plates are constraint systems that make later scenes legible."
    ],
    intent: "Bind the world: border as design ethic.",
    objective_primary:
      "Treat rim as causal prerequisite: enclosure -> suspension -> layering -> readiness.",
    deliverables: ["Full lyrics: Intro, Verse 1, Hook, Verse 2, Bridge, Chorus, Outro"],
    style_invariants: [
      "Original voice; no living-artist imitation.",
      "Slogan hook; compact reasoning; concrete objects."
    ],
    required_elements: [
      "immense solid shield formed",
      "threefold circle bounds the verge",
      "silver chain suspends the round",
      "five ample plates compose expanse",
      "godlike labours rise on surface"
    ],
    audio_design: {
      tempo_bpm: 100,
      palette: ["chain rattle motif", "three interlocking loops", "circular reverb"],
      field_traces: ["chain drag", "ring tap"]
    },
    eno_rule: "Three motifs drift (never perfectly align).",
    mutation_lever:
      "Swap rim metaphor (law/orbit/shore) while keeping required_elements literal.",
    action_space_allowed: [
      "constraint framing",
      "hook-driven repetition",
      "minimal metaphors anchored to objects"
    ],
    evaluation_checks: [
      "All required_elements included.",
      "Rim described as enabling constraint."
    ],
    state_to_track: ["coverage_required_elements", "constraint_framing"]
  },
  {
    track_id: "06",
    title: "AXLE OF SKY",
    zones: ["Z2_COSMOS"],
    assumptions: ["Cosmos rendered as composed map with named bodies."],
    intent: "Cosmic orientation: naming as control of unknown.",
    objective_primary:
      "Enumerate cosmic layer with mapping logic (components + relations + rotation).",
    deliverables: ["Full lyrics: Intro, Verse 1, Hook, Verse 2, Bridge, Chorus, Outro"],
    style_invariants: [
      "Original voice; no living-artist imitation.",
      "Must include exact lines: this is a model and this is an instruction."
    ],
    content_invariants: [
      "Name each celestial set; include Bear non-bathing constraint."
    ],
    required_elements: [
      "earth, heaven, ocean",
      "sun unwearied; moon completely round",
      "starry lights crown heaven’s convex",
      "Pleiads; Hyads; northern team; Orion",
      "Bear revolving around axle; golden eye; never bathes in main",
      "line exactly: this is a model",
      "line exactly: this is an instruction"
    ],
    audio_design: {
      tempo_bpm: 108,
      palette: ["dome reverb", "star arps", "rotating polyrhythm for Bear"],
      field_traces: ["whispered star roll-call", "finger point tap"]
    },
    eno_rule: "Each constellation adds harmonic partial; Bear motif rotates.",
    mutation_lever:
      "Swap order of earth/heaven/ocean mention; keep names intact.",
    action_space_allowed: [
      "enumeration with rhythm",
      "map language",
      "rotation metaphors anchored to axle"
    ],
    evaluation_checks: [
      "All required_elements included.",
      "Both required lines included verbatim.",
      "No outside astronomy facts."
    ],
    state_to_track: ["coverage_required_elements", "required_lines_present"]
  },
  {
    track_id: "07",
    title: "PEACE CITY: TORCH PROCESSION",
    zones: ["Z3_CITY_PEACE"],
    assumptions: ["Peace rendered via ritual + spectatorship."],
    intent: "Peace as maintained ritual and public infrastructure.",
    objective_primary:
      "Stage peace as observable actions (procession -> music -> circle dance -> porch watching).",
    deliverables: ["Full lyrics: Intro, Verse 1, Hook, Verse 2, Bridge, Chorus, Outro"],
    style_invariants: [
      "Original voice; no living-artist imitation.",
      "Chantable hook; warm but not sentimental."
    ],
    required_elements: [
      "two cities appear; one is peace",
      "sacred pomp; genial feast; hymeneal rite",
      "brides led with torches to nuptial bed",
      "youthful dancers in a circle",
      "soft flute; cithern silver sound",
      "matrons in porches enjoy the show"
    ],
    audio_design: {
      tempo_bpm: 96,
      palette: ["torch crackle", "flute + bright plucks", "crowd chorus"],
      field_traces: ["porch murmurs", "soft laughter", "circle footsteps"]
    },
    eno_rule: "Stereo widens on circle.",
    mutation_lever: "Rewrite from matron porch POV; keep literals.",
    action_space_allowed: [
      "street-scene detail",
      "choral refrains",
      "ritual-as-system framing"
    ],
    evaluation_checks: [
      "All required_elements included.",
      "Peace depicted as actions/ritual."
    ],
    state_to_track: ["coverage_required_elements", "action_grounding"]
  },
  {
    track_id: "08",
    title: "LAW CITY: TWO TALENTS",
    zones: ["Z4_CITY_LAW"],
    assumptions: ["Law staged as attention choreography and procedure."],
    intent: "Legitimacy choreography: dispute processing as civic machine.",
    objective_primary:
      "Preserve court pipeline (conflict -> evidence -> crowd bias -> control -> judgment incentive).",
    deliverables: ["Full lyrics: Intro, Verse 1, Hook, Verse 2, Bridge, Chorus, Outro"],
    style_invariants: [
      "Original voice; no living-artist imitation.",
      "Crisp procedural imagery; hook emphasizes ring + prize."
    ],
    required_elements: [
      "forum swarm; numerous train",
      "townsman slain as subject",
      "fine discharged vs denied; public and laws decide",
      "witness on either hand",
      "partial people stand for this/that",
      "heralds still bands; ring with sceptres",
      "elders on stone; each rises and speaks sentence",
      "two golden talents prize for best adjudged right"
    ],
    audio_design: {
      tempo_bpm: 92,
      palette: ["staff taps", "gated crowd noise", "two chimes = two talents"],
      field_traces: ["hush drop", "sceptre tap on stone"]
    },
    eno_rule: "Herald intervention snaps noise into rhythm grid.",
    mutation_lever: "Change verdict outcome; keep procedure identical.",
    action_space_allowed: [
      "pipeline narration",
      "role callouts",
      "compressed logic lines"
    ],
    evaluation_checks: [
      "All required_elements included.",
      "Procedure preserved in order.",
      "No modern legal facts added."
    ],
    state_to_track: ["coverage_required_elements", "procedure_order"]
  },
  {
    track_id: "09",
    title: "WAR CITY: SILVER FLOOD BLUSHING",
    zones: ["Z5_CITY_WAR"],
    assumptions: ["War toggles calm pastoral to ambush violence + personified forces."],
    intent:
      "War as abrupt state transition: surveillance -> misread safety -> slaughter -> chaos.",
    objective_primary:
      "Preserve ambush chain and end with silver flood blushing with blood.",
    deliverables: ["Full lyrics: Intro, Verse 1, Hook, Verse 2, Bridge, Chorus, Outro"],
    style_invariants: [
      "Original voice; no living-artist imitation.",
      "Jagged momentum shifts; slogans in chorus."
    ],
    content_invariants: [
      "Maintain calm->rush contrast; include Tumult/Contention/Fate."
    ],
    required_elements: [
      "leaguered town; one pillage, one burn",
      "townsmen silent care; secret ambush",
      "wives/children/parents trembling on turrets",
      "Pallas and Mars lead; gold garments/armor; superior by head",
      "ambush beside silver flood; covered with shields",
      "two spies watching stream for sheep/oxen",
      "white flocks; slow steers; two shepherd swains piping unaware",
      "glittering squadron rush; hills of slaughter",
      "flocks/herds bleeding; shepherds dead",
      "bellowing oxen; besiegers rise; take horse; meet war",
      "silver flood blush with blood",
      "Tumult; Contention; Fate; dagger/captive; living foe bleeding; dragged dead; carcasses torn"
    ],
    audio_design: {
      tempo_bpm: 116,
      palette: ["hoofbeats", "reed pipe cut-off", "shield scrape", "filter opens red on blood"],
      field_traces: ["distant shouting", "gasp from turrets"]
    },
    eno_rule: "Tempo lurch: pastoral loop -> sudden rush, repeated.",
    mutation_lever: "Spies misread signs (cause changes) but required outcome intact.",
    action_space_allowed: [
      "state-transition framing",
      "hard cuts between calm/violence",
      "personification callouts"
    ],
    evaluation_checks: [
      "All required_elements included.",
      "Causal order preserved.",
      "Calm->rush contrast occurs at least once."
    ],
    state_to_track: ["coverage_required_elements", "order", "contrast_present"]
  },
  {
    track_id: "10",
    title: "SWEATING HIND (THIRD LABOR)",
    zones: ["Z6_PLOUGH"],
    assumptions: ["Labor cyclical; goblet timed reward; soil appears black though gold."],
    intent: "Agrarian recursion: repetition as survival algorithm.",
    objective_primary:
      "Encode ploughing loop (wheel -> cleave -> ridges) with reward interrupt.",
    deliverables: ["Full lyrics: Intro, Verse 1, Hook, Verse 2, Bridge, Chorus, Outro"],
    style_invariants: [
      "Original voice; no living-artist imitation.",
      "Concrete labor sounds; repetitive hook."
    ],
    required_elements: [
      "field deep furrowed",
      "third time labored; sweating hind",
      "shining shares; many ploughmen guide",
      "crooked yokes turned every side",
      "wheel around at either end",
      "master meets them with goblet crowned",
      "hearty draught rewards; renews toil",
      "ploughshares cleave soil",
      "earth rises in ridges; sable though molten gold"
    ],
    audio_design: {
      tempo_bpm: 90,
      palette: ["yoke creak percussion", "soil tear", "one-beat drop on goblet"],
      field_traces: ["labor breath", "cup set down", "boots in dirt"]
    },
    eno_rule: "Loop wheels around every 4 bars.",
    mutation_lever: "Make ploughshare narrator; keep literals.",
    action_space_allowed: ["loop phrasing", "cause-effect labor lines", "sound imagery"],
    evaluation_checks: [
      "All required_elements included.",
      "Loop structure explicit."
    ],
    state_to_track: ["coverage_required_elements", "loop_explicit"]
  },
  {
    track_id: "11",
    title: "REAPERS / OAK-SHADE",
    zones: ["Z7_HARVEST"],
    assumptions: ["Harvest is pipeline: cut -> gather -> carry -> stack -> feast."],
    intent: "Abundance as workflow culminating in shaded meal.",
    objective_primary:
      "Preserve harvest assembly line and social roles.",
    deliverables: ["Full lyrics: Intro, Verse 1, Hook, Verse 2, Bridge, Chorus, Outro"],
    style_invariants: [
      "Original voice; no living-artist imitation.",
      "Bright but grounded; coordination-focused hook."
    ],
    required_elements: [
      "field with waving grain",
      "reapers with bended sickles",
      "levelled swarths in ranks; sheaves heaped on sheaves",
      "mowers sweep; gatherers collect in bands",
      "children carry brown sheaves (too short to gripe)",
      "rustic monarch watches with silent glee",
      "banquet on turf beneath ample oak",
      "victim ox; sturdy youth prepare; woman's care"
    ],
    audio_design: {
      tempo_bpm: 102,
      palette: ["sickle swish hats", "stack thumps", "oak-shade calm pad"],
      field_traces: ["grain rustle", "laughter under shade", "plate set-down"]
    },
    eno_rule: "Rhythm densifies cutting->stacking->feast.",
    mutation_lever: "Shift narrator (child/mower/monarch), keep elements.",
    action_space_allowed: ["workflow narration", "role callouts", "stage-chant chorus"],
    evaluation_checks: [
      "All required_elements included.",
      "Workflow order recognizable."
    ],
    state_to_track: ["coverage_required_elements", "workflow_order"]
  },
  {
    track_id: "12",
    title: "VINEYARD / LINUS",
    zones: ["Z8_VINEYARD"],
    assumptions: ["Scene blends material detail + procession + song."],
    intent:
      "Harvest becomes performance: grapes + procession + lament-song metadata.",
    objective_primary:
      "Keep layered materials and Linus-song/dance as emotional checksum.",
    deliverables: ["Full lyrics: Intro, Verse 1, Hook, Verse 2, Bridge, Chorus, Outro"],
    style_invariants: [
      "Original voice; no living-artist imitation.",
      "Sensory detail; hook echoes pathway/procession/song."
    ],
    required_elements: [
      "vineyard ripe in yellow gold; vines bent with harvest",
      "clusters deeper dye; dangling",
      "silver props; curls in order",
      "darker metal trench",
      "tin pales enclose",
      "single winding pathway",
      "train with baskets on heads (maids + youths) smiling; purple product",
      "youth plays warbling strings; sings fate of Linus",
      "measured dance behind; tune soft voice; answer to strain"
    ],
    audio_design: {
      tempo_bpm: 104,
      palette: ["string-pluck lead", "basket rustle", "tin click percussion"],
      field_traces: ["footsteps on path", "soft group response", "grape crush"]
    },
    eno_rule: "Call-response enters only after Linus lament introduced.",
    mutation_lever: "Turn Linus section into Chorus; keep elements.",
    action_space_allowed: ["material enumeration", "procession staging", "call-and-response"],
    evaluation_checks: [
      "All required_elements included.",
      "Material and musical layers both present."
    ],
    state_to_track: ["coverage_required_elements", "material_plus_song"]
  },
  {
    track_id: "13",
    title: "BULL / LIONS / NINE DOGS",
    zones: ["Z9_HERDS_LIONS"],
    assumptions: ["Predation scene: guardians fail to stop lions; fear propagates."],
    intent: "Wild interruption: order meets violent inevitability.",
    objective_primary:
      "Preserve predation sequence and failure cascade (in vain -> distance bay).",
    deliverables: ["Full lyrics: Intro, Verse 1, Hook, Verse 2, Bridge, Chorus, Outro"],
    style_invariants: [
      "Original voice; no living-artist imitation.",
      "Tense pacing; seizure moment in hook."
    ],
    required_elements: [
      "herds of oxen march; horns high; low in gold",
      "meadows by sounding shores; rapid torrent through rushes",
      "four golden herdsmen guardians",
      "nine sour dogs",
      "two lions rush from wood; seize bull",
      "bull roars; dogs/men in vain",
      "lions tear flesh; drink sable blood",
      "dogs desert prey; dread; bay at distance"
    ],
    audio_design: {
      tempo_bpm: 112,
      palette: ["torrent roar sub", "snapping percussion", "distant dog-bark"],
      field_traces: ["rushes wind", "hoof stomps", "far baying"]
    },
    eno_rule: "Dynamics jump at lions rush; drop to distance on bay.",
    mutation_lever: "Dog POV while preserving events.",
    action_space_allowed: ["sequence narration", "tension ramps", "distance-near cues"],
    evaluation_checks: [
      "All required_elements included.",
      "Failure cascade explicit."
    ],
    state_to_track: ["coverage_required_elements", "cascade_present"]
  },
  {
    track_id: "14",
    title: "FOLDS & FLEECE",
    zones: ["Z10_FLOCKS_PASTORAL"],
    assumptions: ["Pastoral interlude is spatial survey map."],
    intent: "Breathing room: stability as constructed landscape.",
    objective_primary:
      "Pan across landscape elements as coherent spatial map.",
    deliverables: [
      "Full lyrics: Intro, Verse 1, Hook, Verse 2 (short), Bridge (short), Chorus, Outro"
    ],
    style_invariants: [
      "Original voice; no living-artist imitation.",
      "Minimalist interlude; airy hook."
    ],
    required_elements: [
      "fair forests",
      "length of meads",
      "stalls and folds",
      "scattered cots between",
      "fleecy flocks whiten all the scene"
    ],
    audio_design: {
      tempo_bpm: 88,
      palette: ["open-air pad", "sheep-bell ticks", "soft footstep percussion"],
      field_traces: ["wind in trees", "distant bleat", "wood creak"]
    },
    eno_rule: "Wide stereo panorama; no heavy drums.",
    mutation_lever: "Rewrite as camera pan/tilt/track list while keeping literals.",
    action_space_allowed: ["spatial listing", "panoramic metaphors", "breathable chorus"],
    evaluation_checks: [
      "All required_elements included.",
      "Spatial coherence reads as map."
    ],
    state_to_track: ["coverage_required_elements", "spatial_coherence"]
  },
  {
    track_id: "15",
    title: "MOVING MAZE",
    zones: ["Z11_DANCE_MAZE"],
    assumptions: ["Dance is algorithmic transform sequence."],
    intent: "Kinetic algorithm: social order as choreography.",
    objective_primary:
      "Preserve dance description as sequence of transformations/perceptions.",
    deliverables: ["Full lyrics: Intro, Verse 1, Hook, Verse 2, Bridge, Chorus, Outro"],
    style_invariants: [
      "Original voice; no living-artist imitation.",
      "High energy; hook emphasizes maze/ring/wheel/spokes."
    ],
    required_elements: [
      "seen in lofty Gnossus for the Cretan queen",
      "Daedalean art; youths + maidens hand in hand",
      "maids in linen simars; youths in glossy vest",
      "locks with flowery wreath; swords gold; silver belts",
      "rise/descend together; well-taught feet",
      "oblique ways; confusedly regular moving maze",
      "spring too swift for sight; blend flying ring",
      "wheel whirls; single spokes lost",
      "multitudes admire around",
      "two tumblers in center; bend high/low",
      "general songs end revel"
    ],
    audio_design: {
      tempo_bpm: 124,
      palette: ["rapid footwork percussion", "spinning synth", "crowd awe bed"],
      field_traces: ["handclaps", "shoe scuffs", "crowd gasp"]
    },
    eno_rule: "Tempo subtly accelerates each chorus; spokes-lost blur.",
    mutation_lever: "Bridge mantra on wheel/spokes while keeping all elements.",
    action_space_allowed: ["transform sequencing", "speed-blur language", "group-center callouts"],
    evaluation_checks: [
      "All required_elements included.",
      "Movement reads as ordered transforms."
    ],
    state_to_track: ["coverage_required_elements", "transform_sequence"]
  },
  {
    track_id: "16",
    title: "OCEAN RING",
    zones: ["Z12_OCEAN_RING"],
    assumptions: ["Ocean is final boundary and closure operation."],
    intent: "Closure as design: world-object sealed by moving water.",
    objective_primary:
      "Render ocean-round as seal -> motion -> boundary.",
    deliverables: [
      "Full lyrics: Intro, Verse 1, Hook, Verse 2 (short), Bridge, Chorus, Outro"
    ],
    style_invariants: [
      "Original voice; no living-artist imitation.",
      "Spacious, slow; hook loops/returns."
    ],
    required_elements: [
      "broad shield complete; artist crowned",
      "poured the ocean round",
      "living silver waves seem to roll",
      "beat the buckler verge; bound the whole"
    ],
    audio_design: {
      tempo_bpm: 80,
      palette: ["wave-swell bass", "silver shimmer noise", "slow heartbeat kick"],
      field_traces: ["water lap", "metallic ping", "distant wind"]
    },
    eno_rule: "Circular delay feedback; ending resolves into loop.",
    mutation_lever: "Hook as sealing incantation (<=4 lines).",
    action_space_allowed: ["closure framing", "looped imagery", "minimalist chorus"],
    evaluation_checks: [
      "All required_elements included.",
      "Scene reads as final seal."
    ],
    state_to_track: ["coverage_required_elements", "closure_present"]
  },
  {
    track_id: "17",
    title: "BLAZING PRESENT",
    zones: ["Z13_ARMOR_DELIVERY"],
    assumptions: ["After shield, remaining armor forged; Thetis departs like falcon."],
    intent: "Delivery & lift-off: artifact becomes fate courier.",
    objective_primary:
      "Enumerate forged kit and end with Thetis aerial departure bearing blazing present.",
    deliverables: ["Full lyrics: Intro, Verse 1, Hook, Verse 2, Bridge, Chorus, Outro"],
    style_invariants: [
      "Original voice; no living-artist imitation.",
      "Finale energy: triumphant but fatalistic."
    ],
    required_elements: [
      "whatever a warrior requires also forged",
      "cuirass outshone fires",
      "greaves of ductile tin",
      "helm with sculpture; golden crest",
      "finished labor at Thetis feet",
      "Thetis like falcon cuts aerial way",
      "swift from Olympus snowy summit",
      "bears blazing present through skies"
    ],
    audio_design: {
      tempo_bpm: 98,
      palette: ["bright metal fanfare", "wind-rush risers", "final anvil downbeat"],
      field_traces: ["armor clink", "wing/air whoosh", "footstep into flight"]
    },
    eno_rule: "Final chorus lifts octave; outro collapses to wind + one anvil.",
    mutation_lever: "Make Verse 2 entirely flight sequence; keep elements.",
    action_space_allowed: ["enumeration -> launch sequence", "handoff language", "closing mantra"],
    evaluation_checks: [
      "All required_elements included.",
      "Ends with flight + blazing present final image."
    ],
    state_to_track: ["coverage_required_elements", "final_image_present"]
  }
];

function slug(input) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 64);
}

function makeNode(id, layer, focus, promptSeed, checks) {
  return {
    node_id: id,
    layer,
    focus,
    status: "seeded",
    summary: "",
    prompt_seed: promptSeed,
    checks,
    child_spawn_template: {
      allowed: true,
      rule: "therefore_only",
      prompt:
        `Because [${id}.summary] is true, therefore what changes next in ${focus}?`,
      required_checks: checks,
      children: []
    },
    children: []
  };
}

function buildRecursiveTree(track) {
  const stone = {
    node_id: "S0_STONE",
    layer: "stone",
    focus: "One Big Lie / driving premise",
    status: "seeded",
    summary: track.intent,
    prompt_seed: track.objective_primary,
    checks: ["left_wall_check", "no_new_facts", "therefore_chain_only"],
    children: []
  };

  const r1 = makeNode(
    "R1_IMMEDIATE",
    "ripple_1_immediate",
    "Physical/Sensory cause",
    `If "${track.title}" premise is true, immediate physical therefore is visible through: ${track.required_elements
      .slice(0, 3)
      .join("; ")}.`,
    ["physics_plausibility", "concrete_objects_present"]
  );
  const r2 = makeNode(
    "R2_INFRASTRUCTURE",
    "ripple_2_infrastructure",
    "Systems/Architecture",
    `Because R1 is true, staging and production infrastructure must satisfy: ${track.audio_design.palette
      .slice(0, 2)
      .join(", ")}.`,
    ["resource_logic", "sequence_integrity"]
  );
  const r3 = makeNode(
    "R3_SOCIOPOLITICAL",
    "ripple_3_sociopolitical",
    "Power/Faction pressure",
    `Because R2 determines constraints, power narrative concentrates around zones ${track.zones.join(
      ", "
    )}.`,
    ["power_shift_explicit", "factional_pressure_clear"]
  );
  const r4 = makeNode(
    "R4_PSYCHOLOGICAL",
    "ripple_4_psychological",
    "Character mask filter",
    "Because R3 defines order, write emotional lived state of one witness in panicky cacophony.",
    ["mask_filter_applied", "numinous_tension_present"]
  );

  stone.children.push(r1);
  r1.children.push(r2);
  r2.children.push(r3);
  r3.children.push(r4);

  return {
    recursion_controls: {
      max_depth: 8,
      branch_mode: "manual_or_auto",
      continuation_rule: "therefore_from_parent_only",
      left_wall_check:
        "Any child node violating known physics beyond Stone must be rejected and regenerated."
    },
    root: stone
  };
}

function buildFrictionExtraction(track) {
  return {
    rule: "Locate where Ripple 3 power pressure crushes Ripple 4 individual psyche.",
    fracture_point: {
      status: "pending",
      candidate_prompt:
        `Find concrete collision in "${track.title}" where social order forces private rupture.`
    },
    narrative_start_rule:
      "Begin narrative at fracture point; do not resolve conflict.",
    sensory_directive:
      "Describe fracture as panicky cacophony through track-specific mask filter."
  };
}

const docs = [];

for (const track of tracks) {
  const filename = `track_${track.track_id}_${slug(track.title)}.json`;
  const doc = {
    doc_id: `shield_ripple_${track.track_id}`,
    schema_version: "1.0.0",
    source: {
      poem_path: "poem.md",
      source_constraint:
        "Only provided Pope excerpt content; no external lore or added mythology."
    },
    track_prompt: track,
    poml_ripple_orchestration: orchestration,
    recursive_ripple_tree: buildRecursiveTree(track),
    friction_extraction: buildFrictionExtraction(track),
    state_tracking: Object.fromEntries(track.state_to_track.map((k) => [k, "pending"])),
    continuation_hooks: {
      recurse_prompt:
        "Continue from any node by generating child nodes using therefore-only logic.",
      ripple_of_ripples_template: {
        parent_ref: "",
        child_id: "",
        therefore: "",
        evidence: [],
        checks: [],
        children: []
      }
    }
  };

  const outPath = path.join(outDir, filename);
  fs.writeFileSync(outPath, JSON.stringify(doc, null, 2));
  docs.push({
    track_id: track.track_id,
    title: track.title,
    file: filename
  });
}

const indexDoc = {
  package: "shield_ripple_docs",
  generated_files: docs.length,
  files: docs
};
fs.writeFileSync(path.join(outDir, "index.json"), JSON.stringify(indexDoc, null, 2));
fs.writeFileSync(path.join(outDir, "master.json"), JSON.stringify({ docs }, null, 2));

console.log(`Generated ${docs.length} ripple docs in ${outDir}`);
