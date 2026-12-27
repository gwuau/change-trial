# Proposal

## Why

Consumers need a simple way to get a number's absolute value alongside the existing arithmetic helpers.

## What Changes

- Add an `abs` function for JavaScript numbers with the same numeric results as `Math.abs`.
- Test positive and negative numbers, fractions, signed zero, infinities and NaN through its exported interface.

## Capabilities

### New Capabilities

- `absolute-value`: return the absolute value of a number.

### Modified Capabilities

None.

## Impact

One standalone CommonJS helper and Node standard-library tests. No new dependencies, services or CI changes.

## Out of Scope

Guarantees for non-number inputs, other numeric types and changes to existing functions.

## Assumptions

- Use a standalone CommonJS export and Node's built-in test runner, following the existing arithmetic helpers and project guidance.
- Use the existing full-suite command `npm test`, as specified in project guidance.
