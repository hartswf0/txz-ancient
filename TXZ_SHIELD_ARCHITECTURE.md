# TXZ Shield Architecture

This document describes the `txz-shield.html` runtime and how it extends `index-real.html`.

## Goal

Turn the lattice voice system into a full song-performance surface:

- load full track lyrics
- load real WAV song assets
- map per-track mood + production profile into synthesis behavior
- speak/queue lyrics with clearer phoneme shaping
- run backing WAV playback in sync with lyric delivery

## Runtime Inputs

- Lyrics bundle:
  - `shield-ripples/final-production-kit/album_10_tracks_full.bundle.js`
  - generated from: `shield-ripples/final-production-kit/album_10_tracks_full.md`
- Lyrics JSON fallback:
  - `shield-ripples/final-production-kit/album_10_tracks_full.json`
  - `shield-ripples/generated/master_lyrics_world.json`
- WAV manifest:
  - `WAV_waves/manifest.json`
  - generated from local `.wav` files in `WAV_waves/`

## Build/Update Commands

Regenerate lyric bundle:

```bash
node generate_album_lyrics_bundle.mjs
```

Regenerate WAV manifest:

```bash
node generate_wav_manifest.mjs
```

Regenerate WAV-ground-truth phoneme shape map:

```bash
node extract_wav_phoneme_map.mjs
```

## Key Additions In `txz-shield.html`

1. `MODE: LYRICS` console enhancements:
   - lyric track/section selectors
   - `SPEAK_SECTION`
   - `QUEUE_TRACK` and `STOP_QUEUE`
   - `LOAD_WAVS`, `PLAY_WAV`, `STOP_WAV`
   - `APPLY_MOOD`, `APPLY_SHAPE`
   - WAV gain slider

2. Mood engine:
   - derives mood profile from each track's metadata and title
   - maps into:
     - scene mood preset (`MOODS`)
     - tuning params (`consonantBoost`, `vowelSustain`, `prosodyDepth`, `punctuationForce`, `fastLoopComp`)
     - speech style (`breathiness`, `consonantEdge`, `vowelLegato`, `vibratoDepth`)
     - pacing from track BPM metadata

3. Phoneme shaping engine:
   - section-specific articulators (`Intro`, `Verse`, `Hook`, `Bridge`, `Outro`)
   - modifies speech synthesis envelope and transient behavior:
     - voiced gain
     - consonant tightness
     - vowel flow
     - release scaling
     - vibrato boost

4. WAV engine:
   - loads `WAV_waves/manifest.json`
   - loads `WAV_waves/phoneme_map.json` (segment classes + articulation shapes)
   - auto maps lyric tracks to available WAV tracks
   - plays WAV via `Tone.Player` into existing audio graph (`melodicBus`)
   - supports queue + stop integration
   - applies segment-driven speech shaping in real time during playback
   - exposes a timeline strip in `MODE: LYRICS`:
     - class-colored segment map
     - live cursor
     - click-to-seek
     - seek slider
     - segment step (`SEG_PREV` / `SEG_NEXT`)

5. WAV-first articulation model:
   - each WAV is frame-analyzed (RMS, ZCR, centroid, flatness, flux, band ratios)
   - voiced/silent segmentation is built from adaptive thresholds
   - segments are classified into proxy classes (`SIL`, `STOP`, `FRIC`, `VOW_BACK`, `VOW_MID`, `VOW_FRONT`, `SONORANT`, `MIX`)
   - each class maps to a synthesis shape:
     - `voiceGain`
     - `noiseGain`
     - `consonantTightness`
     - `vowelFlow`
     - `releaseScale`
     - `vibratoBoost`
   - at runtime, playback time indexes current segment and that shape is blended into `shieldSpeechShape`

## Track Mapping Strategy

Auto mapping uses:

1. direct track number match if available
2. title keyword heuristics
3. fallback by index

This is necessary because lyrics are 10 tracks while current WAV library has 8 tracks.

## Flow Summary

1. load lyrics bundle/json
2. load WAV manifest
3. select lyric track -> mood auto-applies
4. select section -> shape can be applied
5. speak section or queue full track
6. run mapped WAV backing playback
7. WAV timeline continuously drives articulation shape (ground truth)

## Important Runtime Note

If opening HTML directly from `file://`, `fetch()` for JSON may be blocked depending on browser policy.
Use a local HTTP server for reliable loading.
