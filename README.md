# Isabel Villar García — Personal Portfolio

[![CI](https://github.com/QuantikIsa/QFolio/actions/workflows/ci.yml/badge.svg)](https://github.com/QuantikIsa/QFolio/actions/workflows/ci.yml)
[![Live Site](https://img.shields.io/badge/Live-quantikisa.vercel.app-105666?style=flat&logo=vercel&logoColor=F7F4D5)](https://quantikisa.vercel.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-839958.svg)](LICENSE)

[English](#english) · [Español](#español)

---

## English

Personal portfolio built with **Astro**, **Tailwind CSS v4**, and **TypeScript**, featuring a neobrutalist terminal-inspired aesthetic shared with [SimuLab](https://simulab-qisa.vercel.app/).

### Highlights

- **Static & lightweight:** zero-bloat Astro architecture with strict TypeScript data contracts (`src/types/` and `src/data/`) prepared for future EN/ES i18n.
- **Featured projects:** interactive project gallery with detail modals linking directly to live demos and GitHub repositories (**SimuLab** and **SLAYSAT**).
- **Accessible contact terminal:** direct links to LinkedIn and GitHub plus one-click clipboard copy for email (no `mailto:` friction).
- **Automated CI:** GitHub Actions verifies clean dependency installation (`npm ci`) and static builds (`npm run build`) on every push to `main`.

### Project Structure

```text
.
├── .github/workflows/ci.yml   # Automated Astro build verification
├── public/                    # Static assets (favicon, project covers, background)
└── src/
    ├── components/            # Modular UI components (Header, Terminal, Modals, Contact)
    ├── data/                  # Experiences, tools, contact links, and projects
    ├── icons/                 # Inline SVG icons
    ├── layouts/               # Base HTML layout, JetBrains Mono & Open Graph metadata
    ├── pages/                 # Entry route (index.astro)
    ├── styles/                # Tailwind v4 theme palette and utility classes
    └── types/                 # TypeScript interfaces
```

### Local Development

Requires **Node.js 22+**.

```bash
npm ci
npm run dev      # Start dev server at http://localhost:4321
npm run build    # Generate production static output in dist/
npm run preview  # Preview production build locally
```

---

## Español

Portfolio personal desarrollado con **Astro**, **Tailwind CSS v4** y **TypeScript**, con estética neobrutalista inspirada en terminal y coherente con [SimuLab](https://simulab-qisa.vercel.app/).

### Características principales

- **Estático y ligero:** arquitectura limpia en Astro con tipado estricto en TypeScript y capa de datos desacoplada (`src/types/` y `src/data/`), lista para futuras versiones bilingües EN/ES.
- **Galería de proyectos:** tarjetas interactivas con modales detallados, enlace directo a demos en producción y repositorios de GitHub (**SimuLab** y **SLAYSAT**).
- **Terminal de contacto:** accesos directos a LinkedIn y GitHub, además de copiado del correo al portapapeles en un clic.
- **Integración continua (CI):** GitHub Actions valida la instalación limpia (`npm ci`) y la compilación estática (`npm run build`) en cada push a `main`.

### Desarrollo local

Requiere **Node.js 22+**.

```bash
npm ci
npm run dev      # Inicia el servidor local en http://localhost:4321
npm run build    # Genera la build estática de producción en dist/
npm run preview  # Previsualiza la build de producción en local
```

---

## Author / Autoría

**Isabel Villar García** — Computational Physics Showcase: [simulab-qisa.vercel.app](https://simulab-qisa.vercel.app/)

## License / Licencia

MIT License — see [LICENSE](LICENSE).
