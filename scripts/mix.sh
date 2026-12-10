#!/usr/bin/env bash
# Final audio mix:  narration (foreground)  +  Adana–Teental (very low, gently ducked, swells at the letter & final photo)  +  SFX bed (quiet)
set -euo pipefail
# Background-music level (linear gain on music.mp3, before the narration side-chain ducking).
# Lowered after review: the music was too loud/distracting under the narration.
#   MUSIC_BASE  0.070 -> 0.018  (about -12 dB everywhere)
#   MUSIC_SWELL 0.040 -> 0.0034 (letter & final-photo lift now only ~+1.5 dB instead of ~+4 dB)
# Narration and SFX processing are unchanged. Override from the environment to fine-tune, e.g. MUSIC_BASE=0.025 bash scripts/mix.sh
MUSIC_BASE=${MUSIC_BASE:-0.018}
MUSIC_SWELL=${MUSIC_SWELL:-0.0034}
PLAN=build/plan.json
TOTAL=$(python3 -c "import json;p=json.load(open('$PLAN'));print(p['total']/p['fps'])")
START=$(python3 -c "import json;p=json.load(open('$PLAN'));print(p['narrationStart'])")
DELAY_MS=$(python3 -c "print(int($START*1000))")
SW=$(python3 - <<'PY'
import json
p=json.load(open('build/plan.json'))
terms=[f"between(t,{s['a']:.2f},{s['b']:.2f})" for s in p['swell']]
print("+".join(terms))
PY
)
FADE_OUT_AT=$(python3 -c "print(max(0,$TOTAL-5))")

ffmpeg -y -hide_banner -loglevel warning \
  -i public/audio/narration.wav \
  -stream_loop -1 -i public/audio/music.mp3 \
  -i build/sfx.wav \
  -filter_complex "
    [0:a]aresample=48000,aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo,adelay=${DELAY_MS}|${DELAY_MS},apad=whole_dur=${TOTAL},highpass=f=60,acompressor=threshold=0.1:ratio=2.2:attack=15:release=250,volume=1.0,aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo[nar];
    [nar]asplit=2[narmix][narkey];
    [1:a]aresample=48000,aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo,atrim=0:${TOTAL},asetpts=N/SR/TB,volume='${MUSIC_BASE}+${MUSIC_SWELL}*min(1,${SW})':eval=frame,afade=t=in:st=0:d=3,afade=t=out:st=${FADE_OUT_AT}:d=5,aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo[mus];
    [mus][narkey]sidechaincompress=threshold=0.03:ratio=3.5:attack=60:release=700:makeup=1[musd];
    [2:a]aresample=48000,aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo,atrim=0:${TOTAL},volume=0.75[sfx];
    [narmix][musd][sfx]amix=inputs=3:duration=first:normalize=0,alimiter=limit=0.95[mix]
  " -map "[mix]" -t "${TOTAL}" -c:a pcm_s16le build/final_audio.wav
echo "audio mixed: $(ffprobe -v error -show_entries format=duration -of csv=p=0 build/final_audio.wav)s"
