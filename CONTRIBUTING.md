# Contributing

Thanks for considering a contribution.

## Getting started

```sh
npm install
npm test
```

## Guidelines

- **Stay an engineering aid.** Every rule must map to a real, citeable control and
  be **objectively checkable** against the manifest — no "are they being fair?"
  judgement calls. Keep the "not legal advice / SME review" framing intact in the
  README, rule headers and CLI output.
- **Add tests for every rule.** A manifest fixture that should pass and one that
  should violate. Use synthetic/example data only.
- New regulators or obligations go in their own pack under `src/packs/`, with the
  control reference and severity on each rule.
- Keep the dependency surface small (`yaml` is the only runtime dep). API stays
  small and tree-shakeable.
- Run `npm run typecheck` and `npm test` before opening a PR. CI runs on Node 24.

## A note on scope

Be conservative about claims. It is better to ship fewer, defensible checks than to
imply coverage we can't stand behind. If a proposed rule needs interpretation,
flag it for SME review rather than encoding a guess.

## Reporting issues

Describe the manifest (synthetic data only), the findings you got and what you
expected. For security issues see [SECURITY.md](./SECURITY.md).
