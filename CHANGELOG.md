# Changelog

## 2.2.0

This repository had 0.1.0 while Ledger Chat already used 2.1.0. They are the same again. The format does not change.

- The code of 2.1.0, as the app runs it.
- The package is compiled, with types. Before, it exported TypeScript that Node could not load.
- `@noble/hashes` is declared. Without it, the package did not start on its own.
- New: records of each kind, kept in `vectors/records.json`, that every later version has to open.
- The tests of version 1 of the protocol, which no longer matched the code, are replaced by the current ones.
- The specification and the threat notes say what Ledger Chat sends today: version 1 notes.

## 0.1.0

First public version.
