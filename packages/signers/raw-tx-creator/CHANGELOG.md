# Changelog

## Unreleased

## 0.5.1 to 0.5.2 - 2026-12-14

### Fixed

- Update dependencies

## 0.5.0 - 2026-09-28

### Added

- `signatureExtensionTxCreator` and `getVerifyMultiSignatureTxCreator` to sign V5 VerifySignature transactions.

## 0.4.1 - 2026-09-01

### Fixed

- Update dependencies

## 0.4.0 - 2026-08-18

### Changed

- Renamed package to `@polkadot-api/raw-tx-creator`
- BREAKING: Replace `getPolkadotSigner` with `getTxCreator`.

### Added

- Type `CommonSignerTxCreator`
- `getFakeTxCreator`

### Removed

- `PolkadotSigner` reexport

## 0.3.1 to 0.3.3 - 2026-05-19

### Fixed

- Update dependencies

## 0.3.0 - 2026-04-07

### Changed

- Drop support for CommonJS

## 0.2.14 to 0.2.15 - 2026-02-19

### Fixed

- Update dependencies

## 0.2.13 - 2026-01-22

### Fixed

- Use right signed extensions for transaction building

## 0.2.1 to 0.2.12 - 2026-01-05

### Fixed

- Update dependencies

## 0.2.0 - 2025-05-15

### Added

- `withMetadataHash` enhancer

## 0.1.10 to 0.1.16 - 2025-04-24

### Fixed

- Update dependencies

## 0.1.9 - 2024-10-24

### Fixed

- Handle "exotic" extrinsics

## 0.1.8 - 2024-10-11

### Fixed

- Update dependencies

## 0.1.7 - 2024-10-05

### Fixed

- Target ES2022 when bundling

## 0.1.6 - 2024-10-03

### Fixed

- Update dependencies

## 0.1.5 - 2024-09-24

### Fixed

- Use `decAnyMetadata` and accept metadata v14 as well

## 0.1.2 to 0.1.4 - 2024-08-28

### Fixed

- Update dependencies

## 0.1.1 - 2024-07-18

### Fixed

- Changed build to show individual files on source map explorers [#567](https://github.com/polkadot-api/polkadot-api/pull/567)

## 0.1.0 - 2024-07-11

### Changed

- Add API to sign arbitrary bytes and rename `sign` to `signTx`

## 0.0.2 - 2024-07-03

- Update dependencies

## 0.0.1 - 2024-04-03

### Changed

Initial release
