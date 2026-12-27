<p align="center"><img src="icon.svg" width="96" height="96" alt="weBasis" /></p>

# weBasis · `>_`

[English](#english) · [Español](#español) · [Live Demo](https://webasis.vercel.app)

---

<a id="english"></a>

## English

A minimalist, highly customizable web lab for **designers** getting their hands dirty with **HTML, CSS, and JavaScript**.

**Live demo:** <https://webasis.vercel.app>

### How to open it

No install, no build step, no server: double-click `index.html` in any browser and you're in (or open the [live demo](https://webasis.vercel.app)).

### What's inside

| Section | What it does |
| --- | --- |
| **01 · HTML** | Live-preview editor with 5 mini-lessons. |
| **02 · CSS** | Visual controls that write CSS code in real time. |
| **03 · JavaScript** | Editor with console, DOM sandbox, and ⌘/Ctrl + Enter execution. |
| **04 · Learn** | Curated reading list: MDN, javascript.info, Flexbox Froggy… |

Everything invites you to tinker: edit, drag, run. A playground, not a lecture.

### Design

**Teenage Engineering** aesthetic — cousin of [OC-1 STUDIO](https://github.com/Lott-Campuzano/oc1-studio) — while keeping an editorial magazine feel:

- **Typography:** JetBrains Mono for headings, labels, and highlights; Helvetica for everything else.
- **OP-1 accents:** orange `#ff5300`, blue `#00a8ff`, yellow `#ffd400` for JavaScript, and white `#f0f0f0`, over off-white and graphite ink. Color dots act as section markers.
- **AUTO → DARK → LIGHT themes:** in `AUTO` mode the page tracks `prefers-color-scheme` and reacts live when you switch your OS appearance (corner toggle, persisted).
- **Scroll reveals** via `IntersectionObserver`, respecting `prefers-reduced-motion`.
- **Customization:** theme, accent, typography, corner radius, and base size—all saved in `localStorage`.
- Zero dependencies, zero build: open it and it works.

The editors and playground styling auto-save too.

### Structure

```text
index.html   → page structure
styles.css   → styles (CSS variables)
app.js       → playgrounds, lessons, and customization
```

No dependencies or frameworks. Headline fonts load from Google Fonts (with a monospace fallback when offline).

Made with love by **Lott Campuzano** and **OpenCode** ♥

---

<a id="español"></a>

### Documentation & Help

- **Full manual (Getting Started → Troubleshooting):** [`docs/DOCUMENTACION.md`](docs/DOCUMENTACION.md)
- **Interactive Help page:** <https://webasis.vercel.app/ayuda.html>
- **Contact (only official channels):**
  - Open a GitHub Issue: <https://github.com/Lott-Campuzano/webasis/issues/new>
  - Email: <mailto:lott-campuzano@proton.me> (`lott-campuzano@proton.me`)

## Español

Un laboratorio web minimalista y altamente personalizable para que **diseñadores** se introduzcan al desarrollo web experimentando con **HTML, CSS y JavaScript**.

**Demo en vivo:** <https://webasis.vercel.app>

### Cómo abrirlo

No necesita instalación ni servidor: abre `index.html` en cualquier navegador (doble clic) y listo (o ábrelo en <https://webasis.vercel.app>).

### Qué incluye

| Sección | Qué hace |
|---|---|
| **01 · HTML** | Editor con vista previa en vivo y 5 mini-lecciones. |
| **02 · CSS** | Controles visuales que generan el código CSS en tiempo real. |
| **03 · JavaScript** | Editor con consola, zona de pruebas DOM y ⌘/Ctrl + Enter. |
| **04 · Aprender** | Lista curada de documentación: MDN, javascript.info, Flexbox Froggy… |

Todo invita a tocar: edita, mueve, ejecuta. Una zona de juegos, no una clase.

### Diseño

Estética **Teenage Engineering** — primo hermano de [OC-1 STUDIO](https://github.com/Lott-Campuzano/oc1-studio) — manteniendo el espíritu editorial de revista:

- **Tipografía**: JetBrains Mono para titulares, etiquetas y texto resaltado; Helvetica para el resto.
- **Los acentos del OP-1**: naranja `#ff5300`, azul `#00a8ff`, amarillo `#ffd400` para JavaScript y blanco `#f0f0f0`, sobre blanco hueso y tinta grafito. Puntos de color como marcadores de sección.
- **Temas AUTO → DARK → LIGHT**: en `AUTO` la página sigue `prefers-color-scheme` y reacciona en vivo cuando cambias la apariencia de tu sistema (botón en la esquina, persistente).
- **Aparición al hacer scroll** con `IntersectionObserver`; respeta `prefers-reduced-motion`.
- **Personalización**: tema, acento, tipografía, esquinas y tamaño base; todo se guarda en `localStorage`.
- Cero dependencias, cero build: ábrelo y funciona.

Los editores y el estilo del playground también se autoguardan.

### Estructura

```text
index.html   → estructura de la página
styles.css   → estilos (variables CSS)
app.js       → playgrounds, lecciones y personalización
```

Sin dependencias ni frameworks. Las fuentes de titulares cargan desde Google Fonts (con fallback monoespaciada si no hay red).

Hecho con amor por **Lott Campuzano** y **OpenCode** ♥

### Documentación y Ayuda

- **Manual completo (Getting Started → Problemas y soluciones):** [`docs/DOCUMENTACION.md`](docs/DOCUMENTACION.md)
- **Página de ayuda interactiva:** <https://webasis.vercel.app/ayuda.html>
- **Contacto (únicos medios oficiales):**
  - Abrir un Issue en GitHub: <https://github.com/Lott-Campuzano/webasis/issues/new>
  - Correo electrónico: <mailto:lott-campuzano@proton.me> (`lott-campuzano@proton.me`)
