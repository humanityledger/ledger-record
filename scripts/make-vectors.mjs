// Writes vectors/records.json: sealed records that every later version has to keep opening.
// Do not run it to make a red test pass. It is kept to show how the file was made.
import { existsSync, writeFileSync } from 'node:fs';
import * as v2 from '../dist/index.js';
import * as v1 from '../dist/v1.js';
import { toHex, utf8 } from '../dist/hex.js';

const out = new URL('../vectors/records.json', import.meta.url);
if (existsSync(out) && !process.argv.includes('--replace')) throw new Error('vectors/records.json exists: records already sent do not change');
const members = ['0x' + 'aa'.repeat(20), '0x' + 'bb'.repeat(20)];
const peer = members[1];
const epoch = () => ({ bytes: Uint8Array.from({ length: 32 }, (_, i) => i + 1), mlsEpoch: '4', conversationId: 'conv-1', source: 'mls-exporter' });
const file = utf8('A small file.\n'.repeat(3));
const sealedFile = await v2.sealFileBody(file, { label: 'notes.txt', members, epoch: epoch(), url: '/api/chat/attachments/' + '0f'.repeat(16) });
const records = [
  { name: 'v1 note', version: 1, message: v1.encodeRecordMessage(await v1.sealNote({ text: 'The key is under the mat.', members, label: 'Note' })), text: 'The key is under the mat.' },
  { name: 'v2 note', version: 2, message: (await v2.sealNote({ text: 'The deed is in the drawer.', members, epoch: epoch(), label: 'Note' })).message, text: 'The deed is in the drawer.' },
  { name: 'v2 handoff', version: 2, message: (await v2.sealHandoff({ action: 'pay', peer, members, epoch: epoch() })).message, action: 'pay', peer },
  { name: 'v2 file', version: 2, message: sealedFile.message ?? v2.encodeRecordMessage(sealedFile.pointer), ciphertext: toHex(sealedFile.ciphertext), text: 'A small file.\n'.repeat(3) },
];
writeFileSync(out, `${JSON.stringify({ members, epoch: { exporter: toHex(epoch().bytes), mlsEpoch: '4', conversationId: 'conv-1' }, records }, null, 2)}\n`);
console.log(records.map((r) => r.name).join(', '));
