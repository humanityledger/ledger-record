// Seal a note for two people, open it, and see it refuse a third.
import { openRecord, sealNote, wipeRecordKeys } from '../dist/index.js';

const alice = '0x' + 'aa'.repeat(20);
const bob = '0x' + 'bb'.repeat(20);
const carol = '0x' + 'cc'.repeat(20);
// In a chat, these 32 bytes are the MLS exporter secret of the conversation. Here they are made up.
const epoch = () => ({ bytes: new Uint8Array(32).fill(7), mlsEpoch: '4', conversationId: 'conversation-1', source: 'mls-exporter' });

const sealed = await sealNote({ text: 'The deed is in the drawer.', members: [alice, bob], epoch: epoch(), label: 'Note' });
console.log('message:', sealed.message.length, 'characters, without the key');

const opened = await openRecord(sealed.message, [alice, bob], epoch());
console.log('Bob reads:', opened.text);

const refused = await openRecord(sealed.message, [alice, carol], epoch()).then(() => null, (e) => e.message);
console.log('for other people:', refused);
wipeRecordKeys(sealed.contentKey, opened.contentKey);
process.exit(refused ? 0 : 1);
