<div align="center">

# weBasis · `>_`

**A minimalist, Teenage Engineering-inspired interactive web playground for designers learning HTML, CSS, and JavaScript.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://webasis.vercel.app)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-ff5300?style=flat-square)](#)
[![Vanilla JS](https://img.shields.io/badge/Vanilla-HTML%20%7C%20CSS%20%7C%20JS-ffd400?style=flat-square&logo=javascript&logoColor=black)](#)
[![License](https://img.shields.io/badge/License-MIT-22c55e?style=flat-square)](LICENSE)

**English** · [Español](docs/README.es.md)

</div>

---

## Quick Start

**Live playground:** [webasis.vercel.app](https://webasis.vercel.app)

No build step, no server, and zero dependencies — double-click `index.html` in any browser and start experimenting:

```bash
git clone https://github.com/Lott-Campuzano/webasis.git
cd webasis
# Open index.html directly in your browser
```

## What's Inside

| Section | What it does |
| --- | --- |
| **01 · HTML** | Live preview editor with 5 hands-on mini-lessons. |
| **02 · CSS** | Visual controls that generate live CSS code in real time. |
| **03 · JavaScript** | Code editor with built-in console, DOM sandbox, and `⌘/Ctrl + Enter` execution. |
| **04 · Learn** | Curated documentation directory: MDN, javascript.info, Flexbox Froggy, and more. |

Everything invites direct play: edit, tweak, run. A playground, not a lecture.

## Design Philosophy

Built with a **Teenage Engineering** editorial aesthetic — sibling project to [OC-1 STUDIO](https://github.com/Lott-Campuzano/oc1-studio):

- **Typography:** JetBrains Mono for headings, labels, and highlights; Helvetica for body copy (with system monospace fallback offline).
- **OP-1 Accent System:** Orange `#ff5300`, Blue `#00a8ff`, Yellow `#ffd400` (JavaScript), and White `#f0f0f0` over bone white and graphite ink, with color dots as section markers.
- **AUTO → DARK → LIGHT Themes:** Follows `prefers-color-scheme` live in `AUTO` mode, persisted locally via a corner toggle.
- **Scroll Reveals:** Powered by `IntersectionObserver` while respecting `prefers-reduced-motion`.
- **Full Persistence:** Theme, accent, typography, border radius, base size, and editor buffers auto-save in `localStorage`.

## Structure

```text
webasis/
├── index.html   # Page structure & interactive sections
├── styles.css   # Design tokens & responsive styling
└── app.js       # Playgrounds, lessons & theme customization
```

## License

MIT © 2026 [Lott Campuzano](https://github.com/Lott-Campuzano) — Made with love by **Lott Campuzano** and **OpenCode**.
