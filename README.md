# Talk with Flavour

Standalone marketing site for [Talk with Flavour](https://talkwithflavour.com) — cinematic video for restaurants and hospitality.

Rebuilt from the borai monorepo app, merged with design/code references in `References/`.

## Quick start

```bash
pnpm install
pnpm dev
```

Open http://localhost:3001

## Versioning

Current release: **0.7.0** (`package.json`). See [CHANGELOG.md](./CHANGELOG.md) for subsystem history.

Git tags `v0.1.0` … `v0.7.0` mark each atomic subsystem commit.

## Checkpoints

See [CHECKPOINTS.md](./CHECKPOINTS.md) for the phased rebuild plan and approval flow.

## References (local only)

- `References/Portfolio website design/` — Figma export (Minimap, section layout, Motion)
- `References/scrollcontrols-and-lens-refraction/` — pmndrs scroll + lens refraction demo

These are not imported at runtime; patterns are ported into `src/`.
