# guia-html-de-caveman-y-rtk

Guía interactiva en español para instalar [Caveman](https://github.com/JuliusBrussee/caveman) y [RTK](https://github.com/rtk-ai/rtk), dos herramientas que reducen los tokens que gastan Claude Code, Codex, Cursor y Gemini CLI. Estilo Internet Jedi's, por ONE KNOB.

Revisada el 25 de diciembre de 2026 con Caveman 5.1.0 y RTK 1.4.0.

## Publicarla

Es una web estática: `index.html`, `og.jpg` y `assets/`. No necesita compilación.

**Vercel:** entra en [vercel.com/new](https://vercel.com/new), importa este repositorio, deja las opciones por defecto (Framework Preset: Other) y pulsa Deploy. Cada push a `main` la actualiza.

**Cloudflare, en una ruta de tu dominio:** crea un Worker con `cloudflare/worker.js` y asígnale la ruta `TU-DOMINIO/rtk-internet-jedis*`. Lee los archivos de `main`, así que cada push se ve en unos 5 minutos.

La imagen de la vista previa de WhatsApp se lee de este repositorio, así que funciona en cualquier dominio.

## Editarla

No edites `index.html` a mano: se genera desde `src/plantilla.html`.

```bash
cd src
npm install
npm run build
```

Opcional, si ya tienes un dominio definitivo (Mac o Linux):

```bash
SITE_URL=https://tu-dominio.com npm run build
```

En PowerShell:

```powershell
$env:SITE_URL='https://tu-dominio.com'; npm run build
```

| Archivo | Qué es |
|---|---|
| `src/plantilla.html` | Textos, estilos y comandos de la guía |
| `src/build.js` | Genera `index.html` y cuenta los tokens de los ejemplos |
| `src/muestras/` | Salidas reales con y sin RTK que usa el comparador |
| `src/og.html` | Diseño de `og.jpg`, la imagen para WhatsApp (1200 × 630) |
