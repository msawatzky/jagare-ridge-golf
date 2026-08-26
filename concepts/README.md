# Design Concepts

Two visual directions for the Jagare Ridge site. Use the floating chip at the bottom-right of any page to switch between them.

| Concept | Live URL | Character |
|---------|----------|-----------|
| **A · Valley Editorial** | `/` (active site) | Asymmetric layouts, left rail nav, bento grid, editorial typography |
| **B · Classic** | `/concepts/classic` | Card grids, sticky bar nav, centered hero — similar to Edmonton Springs |

Both share the same data layer (`src/data/`). Classic is also preserved as a file snapshot in `concepts/classic/` for restore/reference.

Navigation stays inside the active concept: Classic links use `/concepts/classic/...`, and the concept chip maps the current page across concepts (e.g. `/about` ↔ `/concepts/classic/about`).

## Adding another concept

1. Add an entry to `src/data/concepts.ts`
2. Mount its pages under `src/pages/concepts/<id>/`
3. Reuse `ConceptSwitcher` (already in both layouts)
