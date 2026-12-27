# Tasks

## 1. Absolute value helper

Blocked by: none

Delivers: a tested CommonJS absolute-value function for JavaScript numbers.

- [ ] 1.1 RED: Add public-interface tests for positive and negative integers and fractions, signed zeros, infinities and NaN; run `env -u GITHUB_TOKEN -u GH_TOKEN node --test abs.test.js` and observe failure before implementation.
- [ ] 1.2 Implement the exported function and run `env -u GITHUB_TOKEN -u GH_TOKEN node --test abs.test.js` to verify the new behaviour.
- [ ] 1.3 verify: `env -u GITHUB_TOKEN -u GH_TOKEN npm test`
