# Security

**Please do not open a public issue for a vulnerability.** Use [Report a vulnerability](https://github.com/ledgerchatapp/ledgerchat-record/security/advisories/new), which only the maintainers can read.

Tell us what you did, what happened and what you expected. A failing test is the best report.

| Step | Target |
|---|---|
| Acknowledgement | 12 hours |
| Triage | 24 hours |
| Fix, critical | 5 business days |
| Fix, high | 7 business days |
| Fix, medium or low | 30 business days |

These are the targets of [Ledger Chat](https://github.com/ledgerchatapp/Ledger-Chat/blob/main/SECURITY.md). There is no paid bounty. If you wish, the advisory names you.

## What counts

- A record that opens for someone it was not sealed for, or that opens after its bytes, label, members or epoch were changed.
- A key that reaches a message, a preview or a log where [SPEC.md](SPEC.md) says it does not.

What is protected and what is not is written in [docs/THREATS.md](docs/THREATS.md).

No external audit of this repository has been performed.
