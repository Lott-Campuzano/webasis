# weBasis — Documentación completa (Getting Started → Problemas y soluciones)

> Manual de autoservicio para usar el laboratorio interactivo **weBasis** (HTML, CSS y JavaScript para diseñadores), personalizar la apariencia y resolver cualquier fallo sin soporte externo.

- **Sitio web:** <https://webasis.vercel.app>
- **Página de ayuda interactiva:** <https://webasis.vercel.app/ayuda.html>
- **Repositorio:** <https://github.com/Lott-Campuzano/webasis>

---

## 1. Descripción y arquitectura

**weBasis** es un sitio estático sin build ni frameworks que enseña los fundamentos de **HTML, CSS y JavaScript** mediante laboratorios editables en vivo, una barra lateral tipo documentación moderna y un panel de personalización visual (tema, tipografía, radios y tamaño base).

```text
webasis/
├── index.html          # Laboratorio principal (HTML, CSS, JS, recursos)
├── ayuda.html          # Centro de ayuda interactivo (autoservicio)
├── styles.css          # Tokens claro/oscuro, Poppins (autoalojada) + Arial
├── app.js              # Laboratorios interactivos, tema y panel de ajustes
├── help.js             # Filtro de ayuda y cambio de tema en ayuda.html
├── icon.svg            # Icono keycap >_
├── assets/fonts/       # Poppins autoalojada (400/500/600)
└── docs/
    └── DOCUMENTACION.md# Este manual completo
```

---

## 2. Getting Started (Inicio rápido)

### Requisitos

- Cualquier navegador moderno (Chrome, Firefox, Safari, Edge).
- No requiere Node.js, npm ni pasos de compilación.

### Abrir localmente

```bash
# 1. Clonar el repositorio
git clone https://github.com/Lott-Campuzano/webasis.git
cd webasis

# 2. Servir con cualquier servidor estático (opcional, recomendado)
python3 -m http.server 4173
```

Abre `http://localhost:4173` (o directamente `index.html` en tu navegador).

---

## 3. Guía de uso rápido

1. **Laboratorio HTML:** edita las etiquetas del editor y observa el resultado en el visor aislado.
2. **Laboratorio CSS:** prueba propiedades visuales con controles instantáneos.
3. **Laboratorio JavaScript:** experimenta con lógica básica y eventos sin instalar herramientas.
4. **Personalizar (`// Personalizar`):** cambia tema (`AUTO` / `CLARO` / `OSCURO`), tipografía, radio de esquinas y tamaño de texto base.

---

## 4. Problemas comunes y soluciones (sin necesidad de soporte)

### 1. La vista previa en vivo no actualiza al editar
- **Causa:** Error de sintaxis en el snippet HTML/CSS/JS o un comentario sin cerrar.
- **Solución:**
  1. Revisa si dejaste una etiqueta sin cerrar (`<div>` sin `</div>`) o comillas sin pareja.
  2. Recarga la pestaña o restablece el ejemplo inicial.
- **Verificación:** Los cambios vuelven a renderizarse al instante.

### 2. Los ajustes de apariencia (`// Personalizar`) no se guardan
- **Causa:** Ventana privada o `localStorage` bloqueado para el dominio.
- **Solución:**
  1. Permite el almacenamiento local en tu navegador.
  2. Si algún ajuste quedó con un valor inesperado, pulsa **↺ Restablecer todo** dentro del panel.
- **Verificación:** Al recargar en pestaña normal, tu tema y tamaño base persisten.

### 3. La fuente Poppins no se carga en modo sin conexión
- **Causa:** El sitio intenta cargar `JetBrains Mono` desde Google Fonts en línea; `Poppins` ya está autoalojada en `assets/fonts/`.
- **Solución:** Si abres `index.html` directamente vía `file://`, usa `python3 -m http.server 4173` para que el navegador permita cargar los `.woff2` locales sin bloqueo CORS.
- **Verificación:** En DevTools → Network, los archivos `poppins-*.woff2` responden `200`.

### 4. El botón de tema `AUTO` no coincide con mi sistema
- **Causa:** La preferencia `prefers-color-scheme` del sistema operativo está distinta o tienes un tema guardado manualmente.
- **Solución:** Pulsa el botón de tema en la barra superior hasta ciclar a `CLARO`, `OSCURO` o `AUTO`.
- **Verificación:** El atributo `data-theme` en `<html>` cambia de inmediato.

### 5. Un bloque de código se desborda en móvil
- **Causa:** Líneas largas sin espacio dentro de `<pre>` o `<code>`.
- **Solución:** Desliza horizontalmente dentro de la caja de código; el resto de la página permanece fijo sin desbordamiento.

### 6. No puedo abrir los enlaces de recursos externos (Flexbox Froggy, MDN, etc.)
- **Causa:** Red sin internet o extensión bloqueadora.
- **Solución:** Los laboratorios propios de weBasis funcionan offline; los recursos de la sección "Aprender más" requieren conexión a internet.

### Checklist de autodiagnóstico (5 pasos)
1. ¿Abriste el sitio mediante `http://localhost:4173` o `https://webasis.vercel.app`?
2. ¿Revisaste que tu snippet no tenga etiquetas o comillas abiertas?
3. ¿Probaste el botón **↺ Restablecer todo** del panel de ajustes?
4. ¿Verificaste la consola del navegador (`F12`) por errores de JavaScript?
5. ¿Probaste en una ventana limpia sin extensiones bloqueadoras?

---

## 5. Contacto oficial (únicos medios)

| Canal | Enlace / Dirección | Qué incluir |
| --- | --- | --- |
| **GitHub Issue** | <https://github.com/Lott-Campuzano/webasis/issues/new> | Navegador, sistema operativo, pasos para reproducir y captura si aplica |
| **Correo electrónico** | [lott-campuzano@proton.me](mailto:lott-campuzano@proton.me) | Asunto `[webasis] ...` y descripción breve del fallo |

---

Hecho con <3 por [Lott Campuzano](https://lott-campuzano.vercel.app/)
