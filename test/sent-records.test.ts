/** Records sealed on 25 December 2026. People have records like these in their chats: they have to open for ever. */
import { describe, expect, it } from 'vitest';
import vectors from '../vectors/records.json' with { type: 'json' };
import { fromHex, utf8Decode } from '../src/hex.js';
import { openLegacyRecord, openRecord, type EpochSecret } from '../src/index.js';

const epoch = (): EpochSecret => ({ bytes: fromHex(vectors.epoch.exporter), mlsEpoch: vectors.epoch.mlsEpoch, conversationId: vectors.epoch.conversationId, source: 'mls-exporter' });
const open = (r: (typeof vectors.records)[number]) =>
  r.version === 1 ? openLegacyRecord(r.message, vectors.members) : openRecord(r.message, vectors.members, epoch(), r.ciphertext ? fromHex(r.ciphertext) : undefined);

describe('records already sent', () => {
  it('there is one of each kind', () => {
    expect(vectors.records.map((r) => r.name)).toEqual(['v1 note', 'v2 note', 'v2 handoff', 'v2 file']);
  });
  it.each(vectors.records.map((r) => [r.name, r] as const))('%s opens', async (_name, r) => {
    const opened = await open(r);
    if (r.text) expect(opened.text ?? utf8Decode(opened.plain)).toBe(r.text);
    if (r.action) expect([opened.pointer.action, opened.pointer.peer]).toEqual([r.action, r.peer]);
  });
  it.each(vectors.records.map((r) => [r.name, r] as const))('%s does not open for other people', async (_name, r) => {
    const others = [vectors.members[0]!, '0x' + 'cc'.repeat(20)];
    await expect(r.version === 1 ? openLegacyRecord(r.message, others) : openRecord(r.message, others, epoch(), r.ciphertext ? fromHex(r.ciphertext) : undefined)).rejects.toThrow();
  });
});
