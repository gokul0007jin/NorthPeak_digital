# NorthPeak Digital — Agency Website

A production-quality, one-page agency landing page for **NorthPeak Digital**, built as a Digital Heroes training task.

---

## 🗂 Folder Structure

```
northpeak-digital/
├── index.html        ← Page structure & markup (semantic HTML5)
├── styles.css        ← Design system + all component styles
├── main.js           ← Interaction layer (vanilla JS, zero dependencies)
└── README.md         ← This file
```

---

## 🚀 Getting Started

This is a pure static site — no build tools required.

### Option 1: Open Directly (Quickest)

```bash
# Just open index.html in any modern browser
# Right-click → Open With → Your Browser
```

### Option 2: Local Dev Server (Recommended — avoids browser CORS quirks)

If you have Node.js installed:

```bash
cd northpeak-digital
npx serve .
```

Or with Python:

```bash
python -m http.server 8080
# Then visit http://localhost:8080
```

Or with VS Code's **Live Server** extension — click "Go Live" in the status bar.

---

## 📦 Deployment

### Netlify (drag-and-drop, 30 seconds)
1. Go to [netlify.com](https://netlify.com) and sign in
2. Drag the entire `northpeak-digital/` folder into the Netlify dashboard
3. Done — you'll get a live URL instantly

### Vercel
```bash
npx vercel ./northpeak-digital --prod
```

### GitHub Pages
1. Push the folder contents to a GitHub repository
2. Go to **Settings → Pages → Source → main branch / root**
3. Site goes live at `https://yourusername.github.io/repo-name`

---

## ✅ Features Checklist

| Feature | Status |
|---|---|
| Hero with headline, subtext, 2 CTAs | ✅ |
| 6 service cards with icons | ✅ |
| Results: 4 metrics + 3 testimonials + 4 case studies | ✅ |
| 3 pricing tiers, middle highlighted | ✅ |
| Contact form with client-side validation | ✅ |
| Form success & error states | ✅ |
| Footer credit linked to digitalheroesco.com | ✅ |
| Responsive: 360px / 768px / 1440px | ✅ |
| Semantic HTML5 | ✅ |
| Keyboard navigation | ✅ |
| `aria-*` attributes throughout | ✅ |
| Scroll animations (IntersectionObserver) | ✅ |
| Mobile menu with hamburger | ✅ |
| Smooth scroll | ✅ |
| Zero external JS dependencies | ✅ |
| Google Fonts (optimised with `display=swap`) | ✅ |

---

## 🎨 Design System

| Token | Value |
|---|---|
| Primary colour | `#6366f1` (indigo) |
| Accent colour | `#a855f7` (violet) |
| Background | `#070b16` (near black) |
| Display font | Syne (700, 800) |
| Body font | Inter (300–700) |
| Border radius (cards) | `1rem` / `1.5rem` |
| Gradient | `135deg, #6366f1 → #a855f7` |

---

## 🔍 Accessibility Notes

- Full keyboard navigation (Tab, Enter, Escape for mobile menu)
- `role` and `aria-*` attributes on all interactive elements
- `aria-live` regions for form errors and success states
- `aria-required` on required form fields
- Color contrast ratios meet WCAG AA on all body text
- `prefers-reduced-motion` respected — animations disabled when requested
- Semantic `<main>`, `<header>`, `<footer>`, `<nav>`, `<section>`, `<article>`, `<blockquote>` elements used throughout

---

## ⚡ Performance Notes

- No JavaScript frameworks — vanilla only
- Fonts loaded with `display=swap` (prevents FOIT)
- `preconnect` hints for Google Fonts
- `defer` attribute on script tag (non-blocking)
- Images: none used — all visuals are CSS/SVG (zero image weight)
- IntersectionObserver for scroll effects (GPU-composited, no scroll event listeners)
- `passive: true` on scroll listeners
- CSS `will-change: transform` only on animated elements

---

## 📝 Credits

Built for [Digital Heroes Training Task](https://digitalheroesco.com)
