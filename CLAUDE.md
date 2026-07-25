# 02 · FB Publisher — Automatiza la publicación en Facebook

> Landing de una sola página para un SaaS ficticio que promete automatizar la publicación masiva en grupos de Facebook (programación, múltiples cuentas, estadísticas). Orientado a tiendas online, agencias, inmobiliarias, concesionarios, community managers y freelancers. Texto 100% en español (`lang="es"`).

Proyecto **#2** del portafolio de demos en `motionsites para demo/`. Ver [`../CLAUDE.md`](../CLAUDE.md) para el mapa general de todas las carpetas.

## Cómo correr el proyecto

```bash
cd "02-fb-publisher"
npm install       # node_modules ya está presente
npm run dev        # → http://localhost:5181  (puerto fijo, strictPort: true)
npm run build       # tsc -b && vite build → genera dist/
npm run preview      # sirve el build de dist/
```

## Stack técnico

- React 18.3.1 + React DOM 18.3.1
- TypeScript 5.6.3 (`strict`, `noUnusedLocals`, `noUnusedParameters`)
- Vite 6.0.3 + `@vitejs/plugin-react`
- Tailwind CSS 3.4.16 + PostCSS + Autoprefixer
- `motion` (Framer Motion v12) — parallax del hero, texto morphing, acordeón
- `clsx` + `tailwind-merge` → helper `cn()` en `src/lib/utils.ts`
- `lucide-react` (iconos)
- Alias `@` → `./src` (configurado en `tsconfig.json` y `vite.config.ts`)

## Estructura

```
02-fb-publisher/
├── index.html                 # Título "FB Publisher...", fuentes DM Sans + Inter
├── package.json                # ⚠ name: "terraelix" (leftover de plantilla, ver abajo)
├── vite.config.ts               # plugin react + alias @, server.port 5181, strictPort true
├── dist/                         # build de producción ya generado
└── src/
    ├── main.tsx                   # entry point
    ├── App.tsx                     # ~960 líneas — TODO el contenido de la landing en un solo archivo
    ├── index.css                    # Tailwind + variables CSS + keyframes propios
    ├── lib/
    │   └── utils.ts                  # cn() = clsx + tailwind-merge
    └── components/ui/
        ├── bg-pattern.tsx              # Fondos decorativos (dots/grid/diagonal-stripes) con máscaras de fade
        └── typewriter-loop.tsx          # Texto "morphing" animado (usado en el hero: "Llega a cientos/clientes/mercado/ventas.")
```

**No hay componentes de sección separados** (no `Hero.tsx`, `Pricing.tsx`, etc.) — todo el markup vive inline dentro de `App.tsx`. Para editar cualquier sección de la landing, se edita directamente ese archivo. Las constantes de datos (`FEATURES`, `STEPS`, `BENEFITS`, `MAIN_FEATURES`, `PAYMENT_METHODS`, etc.) están al principio del archivo (líneas ~35-173).

## Orden de secciones (dentro de `App.tsx`)

1. Navbar (sticky)
2. Hero — título animado palabra por palabra + typewriter morphing + mockup `PublisherDemo` (cola de publicaciones simulada)
3. Marquee "Ideal para" (scroll infinito de tipos de negocio)
4. Stats — 4 contadores animados (`CountUp`)
5. "Publica una vez" — imagen + beneficios
6. Funciones (`#funciones`) — grid de 8 tarjetas
7. Cómo funciona (`#como-funciona`) — 4 pasos
8. Escala + Interfaz — 11 funciones principales + analíticas
9. Seguridad/Control
10. Precios (`#precios`) — plan único **$20 USD/mes por cuenta de Facebook conectada**
11. CTA final (`#contacto`)
12. Footer

## Diseño

- **Colores**: fondo `#0a0f1e` (footer `#070b16` aún más oscuro), azul marca "Facebook" `#1877F2` (`FB_BLUE`) + acento claro `#5AA2FF`, tarjetas `bg-slate-900` con `ring-slate-800`, estados de éxito en `emerald`.
- **Tipografías** (Google Fonts): `font-dmsans` (DM Sans, títulos) + `font-inter` (Inter, body/UI).
- **Estética**: dark-mode tipo dashboard SaaS, bordes sutiles en vez de sombras duras, `tracking` negativo en títulos.
- **Animaciones**: mezcla de `@keyframes` CSS propios (`fadeUp`, `marquee`, `pulseRing`, etc.) + `motion` puntual para parallax/morphing/acordeón. Sistema de scroll-reveal propio con `IntersectionObserver` (componente `Reveal`, clases `.reveal`/`.reveal.in-view`).
- Imágenes: 3 URLs externas de **Pexels** (no hay `public/` ni assets locales).

## Cosas a tener en cuenta / deuda técnica menor

- **`package.json` tiene `"name": "terraelix"`** — no coincide con el producto real "FB Publisher". Es un nombre interno/leftover de la plantilla/proyecto base; no aparece en ningún otro lugar del código, solo en el metadato npm. Cambiarlo si se quiere formalizar el paquete.
- No hay `.gitignore` ni repo git inicializado — si se versiona, excluir `node_modules/`, `dist/` y `tsconfig.tsbuildinfo`.
- Las 3 imágenes dependen de URLs externas de Pexels.
- No hay favicon configurado.

## Lo que se revisó y está limpio

- Sin `TODO`/`FIXME`/`console.log` reales en el código (solo falsos positivos por la palabra "Todo" en textos en español).
- Sin imports de `lucide-react` sin usar, sin componentes huérfanos.
- Se limpiaron los `.DS_Store` sueltos de esta carpeta.
