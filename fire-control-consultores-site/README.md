# Fire Control Consultores — Sitio web (Next.js + Tailwind)

Sitio one-page sobrio y profesional con estilo visual técnico (Chile).
Incluye logo (SVG), isotipo y favicon.

## Requisitos
- Node.js 18+
- PNPM, NPM o Yarn

## Instalación
```bash
npm install
npm run dev
```
Abre http://localhost:3000

## Build y Deploy
```bash
npm run build
npm start
```
o sube a GitHub y conéctalo a Vercel. No requiere variables de entorno.

## Formulario
El formulario usa Formspree. Reemplaza el `action` de `app/page.tsx` con tu endpoint:
```html
action="https://formspree.io/f/xxxxxxxx"
```

## Estructura
- `public/logo-full.svg` — Logo completo
- `public/logo-mark.svg` — Isotipo (escudo + llama)
- `public/favicon.svg` — Favicon
- `app/page.tsx` — Contenido principal
- `app/layout.tsx` — Metadatos y estilos globales

---
© Fire Control Consultores
