# Design

## Implementation Decisions

- Put one sentence under the existing README title.
- Leave every other README line and every code file unchanged.
- This is documentation only: no spec deltas.

## Seams Under Test

None. Reading the README is the check; the line is static text.

## Testing Decisions

- Check: `grep -Fx "A small Node.js repository of simple JavaScript functions used to trial the change agent." README.md` prints the line.
- Also run `env -u GITHUB_TOKEN -u GH_TOKEN npm test` to confirm the existing tests still pass.

## ADRs

None.
