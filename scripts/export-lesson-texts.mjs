// Writes every fixed Swahili text of the course to a JSON file { clipId: text }.
// Used by scripts/gen_audio.py (GitHub Actions) to pre-generate lesson audio.
//   node scripts/export-lesson-texts.mjs build/lesson-texts.json
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { createServer } from 'vite';

const out = process.argv[2] ?? 'build/lesson-texts.json';
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
try {
  const { lessonTexts, clipId } = await server.ssrLoadModule('/src/audio/clips.ts');
  const map = {};
  for (const t of lessonTexts()) map[clipId(t)] = t;
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, JSON.stringify(map, null, 1));
  console.log(`${Object.keys(map).length} texts → ${out}`);
} finally {
  await server.close();
}
