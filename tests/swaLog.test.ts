import { describe, expect, it } from 'vitest';
import { parseSwaLog } from '../src/ai/swaLog';

describe('parseSwaLog', () => {
  it('reads a fenced swa-log block inside chat text', () => {
    const text = `Great job today!\n\n\`\`\`swa-log\n{"activity":"conversation","scenario":"matatu","minutes":8,
 "new_vocab":[{"sw":"nishukishe","en":"let me off","example_sw":"Nishukishe hapa.","example_en":"Let me off here."}],
 "errors":[{"said":"Jana nimeenda","correct":"Jana nilienda","grammar":"past-li","note":"use -li- with jana"}],
 "grammar_practiced":["past-li"],"score":7,"summary":"Good."}\n\`\`\`\nTutaonana!`;
    const r = parseSwaLog(text);
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.log.activity).toBe('conversation');
    expect(r.log.scenario).toBe('matatu');
    expect(r.log.minutes).toBe(8);
    expect(r.log.new_vocab).toHaveLength(1);
    expect(r.log.errors[0].grammar).toBe('past-li');
  });

  it('accepts a json fence, smart quotes and trailing commas', () => {
    const text = '```json\n{“activity”:“immersion”,“listen_minutes”:12,“new_vocab”:[],“errors”:[],}\n```';
    const r = parseSwaLog(text);
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.log.listen_minutes).toBe(12);
  });

  it('accepts a bare object and clamps numbers', () => {
    const r = parseSwaLog('{"activity":"lesson","minutes":999,"score":"12"}');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.log.minutes).toBe(180);
    expect(r.log.score).toBe(10);
    expect(r.log.new_vocab).toEqual([]);
  });

  it('skips incomplete vocab with a warning, maps unknown activity to other', () => {
    const r = parseSwaLog('{"activity":"dance","new_vocab":[{"sw":"poa"},{"sw":"sawa","en":"ok"}]}');
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.log.activity).toBe('other');
    expect(r.log.new_vocab).toHaveLength(1);
    expect(r.warnings.length).toBe(2);
  });

  it('fails cleanly on missing or broken JSON', () => {
    expect(parseSwaLog('no json here').ok).toBe(false);
    expect(parseSwaLog('```swa-log\n{"activity": }\n```').ok).toBe(false);
    expect(parseSwaLog('[1,2,3]').ok).toBe(false);
  });
});
