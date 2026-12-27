# Design

## Implementation Decisions

Add a standalone CommonJS function exported as `abs`, using the native `Math.abs` operation to match JavaScript Number semantics. A hand-written sign check risks getting negative zero wrong. Non-number behaviour is not guaranteed.

## Seams Under Test

- The exported function: catches numeric results and special-value behaviour; does not test internal implementation or non-number inputs.

## Testing Decisions

Use `node:test` and `node:assert` through the exported interface, following the existing clamp and power tests. Cover positive and negative integers and fractions, both signed zeros (with `Object.is`), both infinities and NaN. Run the complete `npm test` suite without GitHub credentials.

## ADRs

None: this is a small, reversible addition using existing conventions.
