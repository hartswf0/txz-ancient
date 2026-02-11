# TXA Shield Alpha Prime

## Intent

`txa-shield.html` is a bottom-up, WAV-first workbench for pronunciation control.

The system starts from recorded audio as primary evidence, then derives segment classes and articulation shapes. Text and symbolic phonemes are downstream layers.

## First Principles

1. Ground truth is waveform time, not guessed text.
2. Every control must map to an observable acoustic effect.
3. Segment editing must be direct and reversible.
4. Exports must preserve provenance: source map vs rebuilt analysis.

## Pipeline

1. Ingest
- Load `WAV_waves/manifest.json` and `WAV_waves/phoneme_map.json`.
- Select a WAV track.

2. Decode
- Fetch WAV and decode to mono PCM in browser via `AudioContext.decodeAudioData`.

3. Feature Extraction
- Frame-level metrics:
- RMS
- Zero-crossing rate
- Spectral centroid
- Spectral flatness
- Flux
- Low/mid/high band ratios

4. Segmentation
- Adaptive RMS gate creates voiced/silent regions.
- Flux threshold splits voiced segments by onset pressure.
- Short-region merge pass reduces jitter.
- Alternate ML mode:
- KMeans clustering on normalized frame vectors.
- Viterbi smoothing for temporally coherent cluster assignment.
- Cluster-to-class projection for phoneme-shape classes.

5. Classification
- Segment classes:
- `SIL`
- `STOP`
- `FRIC`
- `VOW_BACK`
- `VOW_MID`
- `VOW_FRONT`
- `SONORANT`
- `MIX`

6. Articulation Projection
- Each class maps to synthesis shape parameters:
- `voiceGain`
- `noiseGain`
- `consonantTightness`
- `vowelFlow`
- `releaseScale`
- `vibratoBoost`

7. Human-in-the-loop Editing
- Seek and click segment timeline.
- Reclassify segment.
- Split/merge/revert.
- Export corrected track or full session.

8. RL Optimization (Bias Search)
- Q-learning style tuner explores:
- RMS gate bias
- Flux split bias
- Rule vs KMeans/Viterbi mode
- Reward is segmentation quality score (speech ratio, transition density, confidence, class diversity, anti-jitter penalties).

9. Symbol + Transcript Stack
- Multi-symbol decomposition streams:
- Class stream
- ARPA stream
- Prosody stream
- Composite stream
- Symbolic transcript (pause-delimited phoneme groups)
- Lexical hypothesis from signature matching against loaded lyric lexicon.
- Optional external ASR POST for higher-fidelity transcript.

## Main Tools In Alpha Prime

- Transport: play/pause/stop + precise seek.
- Waveform view: full signal with live cursor.
- Segment timeline: class-color map + selected/active overlays.
- Class assign grid: one-click relabeling.
- Structural edits: split at cursor, merge with next, revert from base map.
- Rebuild controls: RMS gate bias, flux split bias, one-click reanalysis.
- Segmentation mode switch: `RULE_HEURISTIC` or `KMEANS_VITERBI`.
- RL Tune: automatic bias/mode optimization loop.
- Symbol Decode: emits multi-symbol streams + symbolic transcript + lexical hypothesis.
- External STT: POST current WAV analysis buffer to ASR endpoint and merge transcript stack.
- Export:
- Track-level JSON with segments and edit history.
- Track-level JSON includes analysis mode, score, metrics, RL summary, decomposition, transcript stack.
- Session-level JSON with correction logs across tracks.

## File Outputs

- Per-track export (example): `txa_01_alpha_prime.json`
- Session export: `txa_alpha_prime_session.json`

## Why Separate From TXZ

`txz-shield.html` is performance-heavy and synthesis-centric.

`txa-shield.html` isolates analysis and segment curation so phoneme/WAV tooling can evolve independently, then feed downstream systems with cleaner data.
