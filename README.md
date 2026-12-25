# ledgerchat-record

Seal a note, a file or a handoff for the members of a conversation.

A record is ciphertext that opens only for the people it names. The chat message carries a pointer; opening it checks the members, the version and every byte before it decrypts anything.

| | |
|---|---|
| Version | 2.2.0 |
| Used by | [Ledger Chat](https://github.com/ledgerchatapp/Ledger-Chat), for sealed notes and files |
| In the app today | Notes of version 1. Version 2 needs a key that the messaging SDK does not give yet |
| External audit | None |

## Quick start

It needs Node 22.12 or later, or a browser with Web Crypto.

```bash
git clone https://github.com/ledgerchatapp/ledgerchat-record.git
cd ledgerchat-record
npm ci --ignore-scripts
npm run example
```

```text
message: 888 characters, without the key
Bob reads: The deed is in the drawer.
for other people: This record was sealed for a different set of people
```

## Use it

```js
import { openRecord, sealNote } from 'ledgerchat-record';

const sealed = await sealNote({ text, members: [alice, bob], epoch, label: 'Note' });
send(sealed.message);

const opened = await openRecord(message, [alice, bob], epoch);
console.log(opened.text);
```

`epoch` holds the 32 bytes that MLS exports for this conversation. Without them, version 2 does not seal: it fails instead of putting the key somewhere else.

| Kind | What it carries |
|---|---|
| Note | Text, up to 8 KiB |
| File | Up to 20 MiB, in chunks of 64 KiB. The message holds the path and the digest |
| Handoff | "Open a payment" or "open an agreement", and an address. Never an amount or a secret |

## The two versions

| | Version 1 | Version 2 |
|---|---|---|
| Where the key is | Inside the encrypted chat message | Wrapped with the MLS epoch secret |
| Someone reads that message later | They can open the record | They also need the epoch secret or a stored key |
| Sent by Ledger Chat today | Yes | No |

Both keep opening. [`vectors/records.json`](vectors/records.json) has records of each kind, and a test opens them on every change.

## Limits

- A member can copy what they opened, or seal something false. The library stops outsiders, not the people in the conversation.
- It adds no post-quantum protection of its own.
- It does not send, store or pay. It seals and opens bytes.

The format is in [SPEC.md](SPEC.md), and each risk in [docs/THREATS.md](docs/THREATS.md).

## Development

```bash
npm test
npm run typecheck
```

Report a vulnerability in [private](SECURITY.md).

## License

[MIT](LICENSE-MIT) or [Apache-2.0](LICENSE-APACHE), at your option.
