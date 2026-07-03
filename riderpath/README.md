<div align="center">

<img src="public/images/logos/icono1024x1024.png" alt="Riderpath" width="240" />

<br />
<br />

# Riderpath® - Sitio Web Oficial

[![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=black)](https://greensock.com/gsap)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com)

🌐 **Producción:** [riderpath.com](https://riderpath.com)

</div>

---

## 📋 Descripción

Sitio web oficial e informativo de **Riderpath®** - plataforma de presentación, marketing y captación de la comunidad biker mexicana. Construido con Next.js 16 App Router, diseño dark-first y animaciones GSAP.

---

## ⚙️ Stack tecnológico

| Categoría | Tecnología | Versión |
|-----------|-----------|---------|
| Framework | Next.js (App Router) | 16.2.6 |
| UI Library | React | 19 |
| Lenguaje | TypeScript (strict) | - |
| Estilos | Tailwind CSS (solo layout) | v4 |
| Animaciones | GSAP + ScrollTrigger | - |
| Iconos | Lucide React | - |
| Deployment | Vercel | - |
| Control de versiones | GitHub | - |

---

## 🚀 Inicio rápido

### Requisitos previos

- Node.js 18+
- npm o yarn

### Instalación

```bash
# Clonar el repositorio
git clone https://github.com/jucampoc/riderpath.git

# Entrar al proyecto
cd riderpath/riderpath

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Scripts disponibles

```bash
npm run dev      # Servidor de desarrollo con Turbopack
npm run build    # Build de producción
npm run start    # Servidor de producción
npm run lint     # Verificación ESLint
```

---

## 📁 Estructura del proyecto

    riderpath/
    ├── app/
    │   ├── page.tsx                  # Homepage (moda)
    │   ├── layout.tsx                # Layout raíz con Navbar y Footer
    │   ├── globals.css               # Design system - fuente única de tokens
    │   ├── what-is/page.tsx          # Qué es Riderpath
    │   ├── benefits/page.tsx         # Beneficios
    │   ├── community/page.tsx        # Comunidad
    │   ├── comunidad-rodadas/        # Página de rodadas (futuro app)
    │   ├── privacidad/page.tsx       # Aviso de privacidad
    │   └── terminos/page.tsx         # Términos y condiciones
    ├── components/
    │   ├── layout/                   # Navbar, Footer
    │   ├── sections/                 # Secciones por página
    │   ├── ui/                       # Componentes reutilizables
    │   └── legal/                    # Componentes legales
    ├── lib/
    │   └── getRodadasImages.ts       # Scanner de imágenes en build time
    ├── public/
    │   ├── fonts/                    # Amazing Kids (self-hosted)
    │   ├── images/
    │   │   ├── logos/                # Logos en diferentes formatos
    │   │   ├── covers/               # Fotos de portada
    │   │   ├── moda/                 # Fotos de jerseys
    │   │   └── rodadas/              # Fotos de rodadas (auto-detectadas)
    │   └── videos/                   # Videos de la comunidad
    └── CLAUDE.md                     # Guía para Claude Code

---

## 🎨 Design System

Todos los tokens de diseño viven en `app/globals.css` - fuente única de verdad.

### Paleta de colores principal

| Token | Valor | Uso |
|-------|-------|-----|
| `--rp-red` | `#D02127` | Color de marca principal |
| `--rp-asphalt-900` | `#0E0E10` | Fondo base |
| `--rp-amber` | `#E8A33B` | Acento secundario |
| `--surface-base` | `--rp-asphalt-900` | Superficie principal |
| `--text-strong` | `#F6F5F2` | Texto principal |

### Tipografía

| Token | Fuente | Uso |
|-------|--------|-----|
| `--font-wordmark` | Amazing Kids | Solo el nombre "Riderpath" |
| `--font-display` | Barlow Condensed | Headings (uppercase) |
| `--font-sans` | Barlow | Cuerpo y UI |
| `--font-mono` | JetBrains Mono | Datos, estadísticas |

### Reglas de uso

- **Tailwind:** solo para layout (`flex`, `grid`, `gap`, `hidden`, `md:flex`)
- **Colores, tipografía y espaciado:** siempre via CSS custom properties
- **Sin valores hardcodeados** en componentes

---

## 🌐 Páginas

| Ruta | Descripción |
|------|-------------|
| `/` | Homepage - moda y marca |
| `/what-is` | Qué es Riderpath |
| `/benefits` | Beneficios de la plataforma |
| `/community` | Comunidad, galería y redes sociales |
| `/comunidad-rodadas` | Rodadas y funcionalidades del futuro app |
| `/privacidad` | Aviso de privacidad |
| `/terminos` | Términos y condiciones |

---

## 🖼️ Galería de rodadas

Las imágenes de la galería se detectan automáticamente en build time desde `public/images/rodadas/`.

**Para agregar nuevas fotos:**
1. Copia la imagen a `public/images/rodadas/`
2. Nombra el archivo con el nombre del lugar (ej. `OAXACA, MEXICO.jpg`)
3. Haz `git push` - Vercel reconstruye automáticamente

No se requiere ningún cambio en el código.

---

## 🚀 Deploy

El sitio se despliega automáticamente en **Vercel** con cada push a `main`.

### Ramas

| Rama | Descripción |
|------|-------------|
| `main` | Producción - despliega a riderpath.com |
| `development` | Desarrollo - para nuevas features |

### Variables de entorno

Actualmente el sitio no requiere variables de entorno para funcionar. Las integraciones futuras (Instagram API, Payload CMS) requerirán variables adicionales en el panel de Vercel.

---

## 🗺️ Roadmap

- [x] Sitio informativo con design system completo
- [x] Animaciones GSAP con ScrollTrigger
- [x] Galería de rodadas con auto-detección de imágenes
- [x] Catálogo de jerseys con toggle frente/espalda
- [ ] Blog con Payload CMS + PostgreSQL
- [ ] Integración Instagram API (feed automático)
- [ ] Sistema de usuarios y roles
- [ ] Tienda virtual con Stripe
- [ ] App móvil para rodadas

---

## 👨‍💻 Desarrollador

<div align="center">

**Julian Campo**

[![GitHub](https://img.shields.io/badge/jucampoc-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/jucampoc)
[![LinkedIn](https://img.shields.io/badge/jucampoc-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/jucampoc/)

</div>

---

<div align="center">

© 2026 Riderpath® · Biitzu S.A.S. de C.V. · Hecho en México 🇲🇽

</div>