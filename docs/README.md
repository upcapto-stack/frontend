# Documentation index

## Single merged export

From the repo root, regenerate **everything** that feeds the monolithic file:

```bash
pnpm run docs:generated
pnpm run docs:repo-complete
```

Output: **`docs/REPO_DOCUMENTATION_COMPLETE.md`** — Part **A** (generated system doc: master + `PART_*.md`), Part **B** (every `docs/*.md` except that file, **A–Z**), Part **C** (`docs/generated/FLOW_LEVEL_SYSTEM_BEHAVIOR_CODE_TRUTH.md` when present).

CI drift check for generated manifests and the merge:

```bash
pnpm run docs:generated:check
```

## Layout

| Location | Role |
|----------|------|
| `docs/*.md` | Human-oriented guides + this index; all are concatenated into `REPO_DOCUMENTATION_COMPLETE.md` |
| `docs/generated/` | Manifests, `PART_*.md`, `FULL_SYSTEM_DOCUMENTATION_*`, flow-level code-truth doc — refresh with `pnpm run docs:manifests` or `docs:generated` |

## Missing `PART_*.md`?

If segment files were deleted but `FULL_SYSTEM_DOCUMENTATION_COMPLETE.md` still exists:

```bash
pnpm run docs:recover-segments
pnpm run docs:merge
```
