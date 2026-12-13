#!/usr/bin/env python3
"""Pre-generate lesson audio with Meta MMS-TTS (facebook/mms-tts-swh).

Runs in GitHub Actions (.github/workflows/lesson-audio.yml):
  python scripts/gen_audio.py build/lesson-texts.json public/audio

Input: { clipId: text } from scripts/export-lesson-texts.mjs.
Output: public/audio/<clipId>.m4a (AAC, mono) + public/audio/manifest.json.
Only missing clips are generated; clips whose text left the course are deleted.

Model licence: CC-BY-NC 4.0 (Meta, "Scaling Speech Technology to 1,000+ Languages").
"""
import json
import os
import subprocess
import sys
import tempfile
import time

import numpy as np
import torch
from scipy.io import wavfile
from transformers import AutoTokenizer, VitsModel

MODEL = 'facebook/mms-tts-swh'


def main() -> None:
    texts_path, out_dir = sys.argv[1], sys.argv[2]
    texts: dict[str, str] = json.load(open(texts_path, encoding='utf8'))
    os.makedirs(out_dir, exist_ok=True)

    existing = {f[:-4] for f in os.listdir(out_dir) if f.endswith('.m4a')}
    stale = existing - texts.keys()
    for cid in stale:
        os.remove(os.path.join(out_dir, f'{cid}.m4a'))
    todo = [(cid, t) for cid, t in texts.items() if cid not in existing]
    print(f'{len(texts)} texts, {len(existing)} existing, {len(stale)} stale removed, {len(todo)} to generate', flush=True)

    failed: list[str] = []
    if todo:
        tok = AutoTokenizer.from_pretrained(MODEL)
        model = VitsModel.from_pretrained(MODEL)
        model.eval()
        rate = model.config.sampling_rate
        # A touch slower than default: clearer for learners.
        model.speaking_rate = 0.92
        start = time.time()
        with tempfile.TemporaryDirectory() as tmp:
            for i, (cid, text) in enumerate(todo):
                try:
                    inputs = tok(text, return_tensors='pt')
                    if inputs['input_ids'].shape[-1] < 2:
                        raise ValueError('no speakable characters')
                    torch.manual_seed(1234)  # deterministic voice for the same text
                    with torch.no_grad():
                        wav = model(**inputs).waveform[0].cpu().numpy()
                    pad = np.zeros(int(rate * 0.12), dtype=np.float32)
                    wav = np.concatenate([pad, wav, pad])
                    pcm = (np.clip(wav, -1, 1) * 32767).astype(np.int16)
                    wav_path = os.path.join(tmp, 'clip.wav')
                    wavfile.write(wav_path, rate, pcm)
                    subprocess.run(
                        ['ffmpeg', '-loglevel', 'error', '-y', '-i', wav_path, '-ac', '1', '-c:a', 'aac', '-b:a', '40k',
                         '-movflags', '+faststart', os.path.join(out_dir, f'{cid}.m4a')],
                        check=True,
                    )
                except Exception as e:  # keep going; the app falls back to other voices
                    failed.append(cid)
                    print(f'  ! {cid} {text!r}: {e}', flush=True)
                if (i + 1) % 100 == 0:
                    print(f'  {i + 1}/{len(todo)} ({time.time() - start:.0f}s)', flush=True)

    ids = sorted(f[:-4] for f in os.listdir(out_dir) if f.endswith('.m4a'))
    manifest = {'engine': MODEL, 'licence': 'CC-BY-NC-4.0', 'format': 'm4a', 'ids': ids}
    with open(os.path.join(out_dir, 'manifest.json'), 'w', encoding='utf8') as f:
        json.dump(manifest, f, separators=(',', ':'))
    print(f'manifest: {len(ids)} clips, {len(failed)} failed', flush=True)


if __name__ == '__main__':
    main()
