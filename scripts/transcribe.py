import json
from faster_whisper import WhisperModel
m = WhisperModel("small", device="cpu", compute_type="int8")
segs, info = m.transcribe("public/audio/narration.wav", language="bn", word_timestamps=True, vad_filter=False, beam_size=3)
out = []
for s in segs:
    out.append({"start": round(s.start, 2), "end": round(s.end, 2), "text": s.text.strip(), "words": [{"w": w.word, "s": round(w.start, 2), "e": round(w.end, 2)} for w in (s.words or [])]})
units = json.load(open("story/units.json"))["units"]
# drift report: for every spoken quote find the whisper segment covering its aligned start
rep = []
for u in units:
    if u["kind"] != "say":
        continue
    cover = [o for o in out if o["start"] - 1.0 <= u["t0"] <= o["end"] + 1.0]
    rep.append({"unit": u["id"], "who": u["who"], "aligned": [round(u["t0"], 2), round(u["t1"], 2)], "whisper": cover[0]["text"][:60] if cover else None})
json.dump({"language": info.language, "segments": out, "quote_check": rep}, open("build/transcript.json", "w"), ensure_ascii=False, indent=1)
print("segments", len(out))
