# Talk with Flavour — rebuild checkpoints

Standalone repo at `~/deploy/talk-with-flavour`. References stay in `References/` (not shipped).

## Merge strategy

| Source | What we keep |
|--------|----------------|
| **borai app** (`~/code/borai/apps/talk-with-flavour`) | Brand tokens (forest / cream / lime), copy & section IDs, theme toggle, Instrument Serif + Cabinet Grotesk, CTA patterns |
| **Portfolio website design** (Figma reference) | Right-rail **Minimap** nav, mono `SectionLabel`, editorial spacing, Motion entrance (`whileInView`), split hero/about grids |
| **scrollcontrols-and-lens-refraction** (pmndrs) | Scroll-linked **lens refraction** gallery for Selected Work (same demo image set), with static fallback |

Palette wins: **Talk with Flavour brand** (green/lime), not the Figma reference’s warm orange theme.

---

## Checkpoints

### ✅ Checkpoint 1 — Foundation

- Standalone Next.js 15 + React 19 + Tailwind 3
- Merged design tokens + theme (dark default, light toggle)
- Root layout, fonts, metadata
- Design smoke page (`/`) to verify tokens and typography
- `public/scroll-minimap-demo/` assets copied from borai app
- Dev on port **3001**

**You test:** `pnpm install && pnpm dev` → open http://localhost:3001

---

### ✅ Checkpoint 2 — Layout shell

- Fixed header pill (borai) + right-rail **Minimap** (reference), shared scroll-spy via `ActiveSectionProvider`
- Footer (borai copy)
- Mobile nav (portaled overlay) + scroll progress bar on header pill
- Stub sections with correct `id`s for scroll testing

**You test:** scroll the page — minimap dots/labels, header underline, and mobile menu should track the active section. Toggle theme. Resize below/above `lg` for minimap vs hamburger.

---

### ✅ Checkpoint 3 — Static marketing sections

- Hero, BrandMarquee, Behind the Counter, Logistics, What You Get, Pricing, Booking (borai copy)
- `LinkButton` + `rise-in` motion
- **Work** section: intro copy only; dashed placeholder for gallery (Checkpoint 4)

**You test:** full page scroll, CTAs (mailto), marquee animation, section labels, layout shell still in sync.

---

### ✅ Checkpoint 4 — Work section (static)

- Six case study tiles (`data/tiles.ts`) with demo images from `public/scroll-minimap-demo/`
- 2-column **static grid** (section navigation via site minimap only)
- No WebGL / lens scene yet (Checkpoint 5)

**You test:** scroll through Selected Work — six cards, lazy-loaded images.

---

### ✅ Checkpoint 5 — Work section (3D) (current)

- **Lens refraction** scroll gallery (pmndrs reference) + case study images & HTML copy (borai)
- `CaseStudiesGallery` orchestrator: static grid fallback when `prefers-reduced-motion`, save-data, or slow network
- Full-viewport canvas; no per-tile dot rail (site minimap only)
- Assets: `public/work-gallery/lens-transformed.glb`

**You test:** scroll Selected Work — lens follows cursor, images scroll with copy overlay. Toggle reduced motion in OS → static grid instead.

---

### Checkpoint 6 — Polish & tests

- Vitest (fallback, scroll-spy, tiles)
- Playwright smoke (optional)
- README deploy notes

---

Approve each checkpoint before the next begins.
