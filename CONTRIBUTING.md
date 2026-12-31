# Contributing to NotePad

## Branching & PR Policy

- All pull requests **must** target `dev` (never push directly to `main`).
- Keep PRs atomic and single-purpose (one fix, one test slice, one doc, or one feature slice).
- Use `--merge --delete-branch` when merging approved PRs.

## Local Verification

Run these checks directly before opening a PR:

```bash
npx tsc --noEmit
npx expo lint
node --test tests/unit/*.test.ts
```

Note: `node --test` is invoked directly in CI and locally rather than through a `package.json` `test` script.
