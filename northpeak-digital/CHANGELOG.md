# NorthPeak Digital — Changelog

All notable decisions and changes for the initial release.

---

## [1.0.0] — 2025 (Initial Release)

### Architecture Decisions

**Pure HTML/CSS/JS — No Framework**
Chose vanilla stack deliberately: no build pipeline, no dependencies, instant deployment anywhere. The brief called for a landing page — not a web app — so a framework would add complexity with zero benefit for this use case. Lighthouse scores benefit from the absence of framework overhead.

**Design System via CSS Custom Properties**
All design tokens (colours, spacing, type scale, shadows, radii) are defined as CSS variables at `:root`. This makes the system easy to retheme and keeps all styles consistent. Tokens are named semantically (`--clr-text-muted` not `--gray-500`) so intent is always clear.

**Syne + Inter Font Pairing**
Syne (a geometric display typeface used by agencies like Pentagram) provides an authoritative, modern feel on headings. Inter is the industry standard for UI body text — high legibility, extensive weight range. Both are Google Fonts loaded with `display=swap` and `preconnect` to minimise render-blocking.

### Colour Palette — Indigo + Violet

Chose an indigo-to-violet gradient (`#6366f1 → #a855f7`) as the brand palette because:
- It reads as "premium tech" without being generic blue
- High contrast against near-black backgrounds
- Works beautifully as gradient text (the hero headline "Dominate")
- Cohesive with the dark UI aesthetic

Background layers: `#070b16` → `#0d1222` → `#111827` — three dark tones provide visual depth across sections without being monotone.

### Hero Section

**Dashboard Mockup (CSS/SVG only)**
Used a pure CSS dashboard illustration instead of a photographic hero image. Benefits:
- Zero image weight (massive performance win)
- Looks intentional and brand-relevant (analytics dashboard is perfect for a growth agency)
- Floats with CSS animation — adds life without heavy JS
- Responsive: hidden on mobile (<768px) to prioritise content

**Animated orbs in background**
Two radial gradient blobs animate with a slow float cycle. Provides visual interest at the top of the page without distracting from the headline. Disabled for `prefers-reduced-motion` users.

### Scroll Animation Strategy

Used `IntersectionObserver` (not `scroll` events) for reveals:
- Fires only when element enters viewport — GPU composited, no layout thrash
- `.reveal-stagger` pattern on grid parents staggers children with CSS `transition-delay`
- Observes each element once then unobserves (no memory leak)
- Graceful fallback: if IntersectionObserver unavailable, all elements shown immediately

### Form Validation

Three validation rules implemented:
- `required` — field must not be empty
- `email` — RFC-compliant regex
- `minLength:n` — value must be ≥ n characters (name ≥ 2, message ≥ 20)

Validation runs:
- On **blur** (first time) — gives user a chance to fill the field
- On **input** with 250ms debounce (subsequent times) — live correction as they type
- On **submit** — validates all fields, focuses first invalid field for accessibility

Submit simulates a 1.2s async call before showing a success state. The form hides and the success message is revealed with a slide-in animation. `aria-live="polite"` ensures screen readers announce the success state.

### Pricing — Middle Tier Elevation

The featured "Scale" card is elevated `translateY(-12px)` on desktop to create visual hierarchy — a standard pattern in modern pricing grids. On mobile it resets to `translateY(0)` to prevent layout issues. A gradient ribbon at the top reinforces "Most Popular" without being cluttered.

### Responsive Strategy

Three breakpoints used:
- **1024px** (large tablet) — collapse 3-col grids to 2-col
- **900px** — hero switches to single-column, hide dashboard visual
- **768px** — activate mobile menu, stack pricing, collapse split form row
- **480px** — smallest phones: reduce font scales further, single-col everything

All breakpoints were tested to ensure no element overlaps or squeezes. The nav uses a full-screen overlay mobile menu with Escape key support.

### Accessibility

Every interactive element has:
- Explicit `<label>` (not `placeholder` as label)
- `aria-required`, `aria-invalid`, `aria-describedby` on form fields
- `aria-live="polite"` on error and success regions
- `role` on list-like components (metrics, stats, services)
- Focus trap for mobile menu (Escape closes it, last focused element restored)
- Active nav link indicator via IntersectionObserver on `<section>` elements

### No Images Used

The design is 100% CSS + inline SVG. This means:
- Zero image HTTP requests
- No broken images possible
- The dashboard illustration, service icons, and contact icons are all inline SVGs — crisp at any resolution
- Avatars are CSS initial-based circles (accessible, deterministic)

---

*Built for [Digital Heroes Training Task](https://digitalheroesco.com)*
