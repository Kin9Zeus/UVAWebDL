<div align="center">

<img src="docs/readme/hero.jpg" alt="Portada de uvarq.com: «UVA — Unidad Vectorial de Arquitectura» en cajas de marcador sobre una casa contemporánea, con las cifras +50 proyectos, +10K estudiantes y +13 años" width="100%" />

# UVA Web 2.0

**El sitio de UVA — Unidad Vectorial de Arquitectura: academia, estudio y comunidad en una sola web que vende cursos, muestra proyectos y atiende con un asistente de IA a cualquier hora.**

<br/>

[![Sitio en vivo](https://img.shields.io/badge/Sitio_en_vivo-uvarq.com-6E5BB8?style=for-the-badge&labelColor=0d0d12)](https://www.uvarq.com/)
[![CI](https://github.com/Kin9Zeus/UVAWebDL/actions/workflows/ci.yml/badge.svg)](https://github.com/Kin9Zeus/UVAWebDL/actions/workflows/ci.yml)

![Next.js](https://img.shields.io/badge/Next.js_16-0d0d12?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-0d0d12?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-0d0d12?style=flat-square&logo=typescript&logoColor=3178C6)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0d0d12?style=flat-square&logo=tailwindcss&logoColor=38BDF8)
![MongoDB](https://img.shields.io/badge/MongoDB_·_Mongoose-0d0d12?style=flat-square&logo=mongodb&logoColor=47A248)
![Zod](https://img.shields.io/badge/Zod-0d0d12?style=flat-square&logo=zod&logoColor=3E67B1)
![Gemini](https://img.shields.io/badge/Gemini-0d0d12?style=flat-square&logo=googlegemini&logoColor=8E75B2)
![GTM](https://img.shields.io/badge/GTM_·_GA4_·_Meta_CAPI-0d0d12?style=flat-square&logo=googletagmanager&logoColor=246FDB)

[El sitio](#el-sitio) · [Destacados](#destacados) · [Capturas](#capturas) · [Arquitectura](#arquitectura) · [Arrancar](#arrancar)

</div>

---

## El sitio

UVA es la marca del arquitecto **Sebastián Arias Duque**: un estudio de arquitectura, una academia con diplomados y libros, un podcast y una comunidad. Antes cada cosa vivía en un lugar distinto; esta web las reúne con un solo objetivo comercial: que un arquitecto, diseñador o estudiante encuentre el curso o servicio que necesita y llegue a comprarlo o a hablar con el equipo en pocos clics.

| Sección | Qué hace |
|---|---|
| **Inicio** | Portada sobre la foto de un proyecto, cifras de la marca y un feed de seis carteles con accesos a Academia, Proyectos, Servicios, Podcast, YouTube y Comunidad; después el estudio y su fundador. |
| **Academia** | Catálogo de 15 programas (11 diplomados, 2 libros, 1 asesoría y la comunidad) y **14 landings de venta** dedicadas — Render con IA, Revit, SketchUp, D5 Render, Claude IA, gerencia de proyectos, vivienda, odontología, redes con IA, libros y más — cada una con temario, precio y llamado a WhatsApp. |
| **Proyectos · Servicios** | Portafolio del estudio con visor de fotos, y servicios de arquitectura, interiorismo y construcción con el formulario de solicitud. |
| **Podcast · YouTube** | Últimos episodios y videos del canal, leídos de la API de YouTube con caché de 60 s. |
| **Comunidad · Contacto** | Membresía de la comunidad y página de contacto con WhatsApp, Instagram y mapa. Los leads del formulario de Servicios se guardan en MongoDB. |

## Destacados

| | |
|---|---|
| 🎨 **Estilo de cartel en todo el sitio** | Todas las páginas comparten un sistema visual de carteles: titulares en cajas de marcador planas con trazo rojo, solapadas y escalonadas; campos de color plano (cobalto, tomate, verde, crema); trazos rojos hechos a mano que se dibujan al entrar en pantalla; fotos con el texto encima y recortes tipo pegatina. Tipografía **Inter Tight**. Al compartir el enlace sale una vista previa de 1200×630 con el mismo estilo y el favicon es la «U» del logo sobre un degradado morado. |
| 🤖 **Asistente de ventas con IA** | Un chat entrenado con el catálogo real responde dudas y lleva al curso correcto. Reglas estrictas de alcance (solo UVA y arquitectura), prohibido inventar precios o enlaces, respuestas cortas que siempre cierran con una acción. Corre en el servidor con **Gemini**, con límite de **20 mensajes por minuto por IP** y respuestas acotadas a 350 tokens. |
| 🎯 **Medición sin perder datos** | Google Tag Manager, GA4 y Meta Pixel en el cliente, más **Meta Conversions API** desde el servidor para leads y compras. Cada evento lleva un `eventID` compartido para deduplicar, y los datos personales se envían con **hash SHA-256**. **Consent Mode v2** arranca en *denegado* hasta que la persona acepta en el banner de cookies. |
| 🧾 **Leads validados** | El formulario valida con **Zod** en el servidor antes de escribir en MongoDB vía Mongoose. |
| 🔎 **SEO estructurado** | JSON-LD de `EducationalOrganization`, `Person`, `WebSite` con `SearchAction` e `ItemList` del catálogo; `sitemap.xml`, `robots.txt` y `llms.txt` para motores de IA. |
| 📚 **Catálogo como datos** | Cursos y proyectos viven en `src/lib/data/`, de donde salen las páginas, el JSON-LD y el conocimiento del asistente. |

## Capturas

<div align="center">
  <img src="docs/readme/screens.jpg" alt="Cuatro pantallas de escritorio: el feed de carteles del inicio, servicios con el formulario, un proyecto con su galería y el catálogo de diplomados" width="100%" />
  <br/><sub><b>Escritorio</b> — feed de carteles del inicio, servicios, proyectos y catálogo de diplomados.</sub>
  <br/><br/>
  <img src="docs/readme/mobile.jpg" alt="Dos pantallas móviles: la portada con sus cifras y el menú de carteles apilados" width="60%" />
  <br/><sub><b>Móvil</b> — portada y menú.</sub>
</div>

## Arquitectura

```
src/
├── app/
│   ├── page.tsx                inicio
│   ├── cursos/                 catálogo + 14 landings de venta
│   ├── proyectos · servicios · podcast · youtube · comunidad · contacto
│   ├── privacidad · terminos · not-found.tsx
│   ├── opengraph-image.jpg · twitter-image.jpg · icon.png · favicon.ico
│   ├── api/chat/route.ts       asistente (Gemini, límite por IP)
│   ├── api/leads/route.ts      leads (Zod → MongoDB)
│   └── sitemap.ts · robots.ts
├── components/
│   ├── academy/                    sistema visual y de movimiento (kit, motor, CSS) + landings
│   ├── site/                       marco de página: shell, barra, pie, carteles de feed, trazo a mano
│   ├── analytics/                  GTM, GA4, Pixel, banner de consentimiento
│   └── chat-widget.tsx · project-card.tsx · json-ld.tsx
├── lib/
│   ├── data/                   courses.ts · projects.ts
│   ├── analytics/              gtm · meta-pixel · meta-capi
│   ├── db.ts · seo.ts · youtube.ts
└── models/Lead.ts
```

La guía completa de medición está en [`docs/TRACKING_SETUP.md`](docs/TRACKING_SETUP.md) y el historial de cambios de contenido en [`CHANGELOG.md`](CHANGELOG.md).

## Arrancar

```bash
npm install
npm run dev          # http://localhost:3000
```

Crea `.env.local` con las variables que uses:

| Variable | Para qué |
|---|---|
| `MONGODB_URI` | Base de datos de leads |
| `GEMINI_API_KEY` | Asistente de IA (solo servidor) |
| `NEXT_PUBLIC_BASE_URL` | Enlaces absolutos del asistente |
| `NEXT_PUBLIC_GTM_ID` · `NEXT_PUBLIC_GA_ID` · `NEXT_PUBLIC_FACEBOOK_PIXEL_ID` · `FACEBOOK_ACCESS_TOKEN` | Medición (ver `docs/TRACKING_SETUP.md`) |
| `NEXT_PUBLIC_WHATSAPP_URL` · `NEXT_PUBLIC_INSTAGRAM_URL` · `NEXT_PUBLIC_YOUTUBE_URL` · `NEXT_PUBLIC_SPOTIFY_URL` | Enlaces de contacto y redes |
| `YOUTUBE_API_KEY` | Últimos videos del canal |

Producción: `npm run build && npm start`.

## Navegadores y movimiento

**Piso soportado** (fijado en `browserslist` de `package.json`): Chrome y Edge 111+, Firefox 111+, Safari y iOS Safari 16.4+, Samsung Internet 22+, en cualquier sistema (Windows, macOS, Linux, Android, iOS) y desde 280 px hasta 4K y ultraancho. Las funciones nuevas (`::details-content`, `text-wrap`, `svh`…) son mejora progresiva con respaldo o son prescindibles; sin JavaScript todo el contenido se ve.

El estilo de cartel vive en `src/components/academy/` (`academy.css` y la capa `post.css`, el kit de componentes y el motor de movimiento) y en `src/components/site/` (marco de cada página: barra, pie y piezas del feed). Cada página monta su propio `SiteShell`. Las animaciones están activas en todos los dispositivos; si el sistema pide menos movimiento se pasa a un modo "suave" (se quitan parallax e inclinación 3D) y un botón en la barra de cada página permite elegir animaciones completas, suaves o pausadas.

**Cómo se probó:** producción en Edge, Firefox y WebKit (Playwright) de 280 a 3840 px y en apaisado, sin desborde horizontal; auditoría de accesibilidad con axe-core (WCAG 2.2 AA) sin violaciones, y contenido legible sin JavaScript. Pendiente: Safari real e iOS (el WebKit de Windows no compone 3D).

## Licencia

© 2026 Devleck (Aleck Martinez). **Todos los derechos reservados.** El código se publica como caso de estudio de portafolio: puedes leerlo y ejecutarlo en local para evaluarlo, pero no copiarlo, redistribuirlo ni usarlo en otro producto sin permiso escrito. Las marcas, logotipos, fotografías y textos pertenecen a sus respectivos dueños. Ver [LICENSE](LICENSE) · Permisos: contact@devleck.com

---

<div align="center">
<sub>Diseñado y desarrollado por <a href="https://www.devleck.com">Devleck</a> — Aleck Martinez.</sub>
</div>
