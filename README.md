<div align="center">

# weBasis · `>_`

**A minimalist HTML/CSS/JS sandbox for designers who want to poke at code without installing 400 MB of build tools first.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://webasis.vercel.app)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-ff5300?style=flat-square)](#)
[![Vanilla JS](https://img.shields.io/badge/Vanilla-HTML%20%7C%20CSS%20%7C%20JS-ffd400?style=flat-square&logo=javascript&logoColor=black)](#)
[![License](https://img.shields.io/badge/License-MIT-22c55e?style=flat-square)](LICENSE)

**English** · [Español](docs/README.es.md)

</div>

---

## Open it

**Live sandbox:** [webasis.vercel.app](https://webasis.vercel.app)

No npm, no bundler, no server. Clone it and double-click `index.html`:

```bash
git clone https://github.com/Lott-Campuzano/webasis.git
cd webasis
```

## What's inside

| Section | What you can poke at |
| --- | --- |
| **01 · HTML** | Live preview editor with 5 short hands-on mini-lessons |
| **02 · CSS** | Visual sliders and controls that spit out live CSS |
| **03 · JavaScript** | Editor, built-in console, DOM sandbox, and `⌘/Ctrl + Enter` to run |
| **04 · Learn** | Good links worth bookmarking (MDN, javascript.info, Flexbox Froggy...) |

Everything is meant to be broken, tweaked, and re-run.

## Design notes

Shares its **Teenage Engineering** DNA with [OC-1 STUDIO](https://github.com/Lott-Campuzano/oc1-studio), mixed with an editorial magazine vibe:

- **Type:** JetBrains Mono for headings and labels, Helvetica for body copy (falls back to system monospace offline).
- **OP-1 accents:** Orange `#ff5300`, Blue `#00a8ff`, Yellow `#ffd400` (for JS), and White `#f0f0f0` over bone white and graphite ink.
- **AUTO → DARK → LIGHT:** Follows `prefers-color-scheme` live when set to `AUTO`.
- **Scroll reveals:** Uses `IntersectionObserver` and respects `prefers-reduced-motion`.
- **Auto-saves everything:** Your theme, accent, corner radius, font size, and editor code stay saved in `localStorage`.

## Files

```text
webasis/
├── index.html   # Page markup & sandbox sections
├── styles.css   # CSS custom properties & layout
└── app.js       # Editors, lessons & theme settings
```

## License

MIT © 2026 [Lott Campuzano](https://github.com/Lott-Campuzano). Made with love by Lott Campuzano and OpenCode.
