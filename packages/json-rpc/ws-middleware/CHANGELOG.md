# Changelog

## Unreleased

## 0.4.4 - 2026-12-14

### Fixed

- `withNumericIds` no longer mutates the caller's request, so a request that is resent after a reconnection gets its reply with its original id. [#1473](https://github.com/polkadot-api/polkadot-api/issues/1473)

## 0.4.1 to 0.4.3 - 2026-12-08

### Fixed

- Update dependencies

## 0.4.0 - 2026-08-18

### Fixed

- Update to PAPI v3

## 0.3.6 - 2026-07-20

### Fixed

- Update dependencies

## 0.3.5 - 2026-06-05

### Fixed

- Fix receiving duplicate legacy notifications from upstream

## 0.3.3 to 0.3.4 - 2026-05-19

### Fixed

- Update dependencies

## 0.3.2 - 2026-04-16

### Fixed

- Support legacy chains without state_getStorageHash

## 0.3.1 - 2026-04-13

### Fixed

- Fix receiving duplicate notifications from upstream

## 0.3.0 - 2026-04-07

### Changed

- Use granular legacy/modern based on groups of functions
- Drop support for CommonJS

## 0.2.3 - 2026-03-13

### Fixed

- Update dependencies

## 0.2.2 - 2026-03-04

### Fixed

- Prevent non-archive RPCs to go through the legacy-middleware.

## 0.2.1 - 2026-02-19

### Fixed

- Update dependencies

## 0.2.0 - 2026-02-12

### Changed

Initial release
