# ensobuilders.es

Web corporativa de ENSŌ Builders. Astro 7 + Tailwind 4, desplegada en Vercel.
Referencia de marca y copy: **00_ENSO_BRAND_CORE**.

## Estructura
- `src/content/site.ts` — TODO el texto de la web (inglés británico). Se edita aquí.
- `src/pages/` — una página por archivo. `api/enquiry.ts` = formulario → email.
- `src/components/Frame.astro` — huecos de imagen. Para poner una foto real:
  1. guardar la imagen en `src/assets/` (JPG/PNG grande, Astro la optimiza a WebP/AVIF),
  2. `import foto from '../assets/foto.jpg'` y `<Frame src={foto} alt="…" />`.
- `public/brand/` — logo vectorizado desde los PNG definitivos (28-11-2026). Sustituir por los SVG originales cuando estén.

## Desarrollo local
```
npm install
npm run dev      # http://localhost:4321
npm run build
```

## Variables de entorno (Vercel → Settings → Environment Variables)
| Variable | Valor |
| --- | --- |
| `RESEND_API_KEY` | clave de resend.com |
| `ENQUIRY_TO` | info@ensobuilders.es |
| `ENQUIRY_FROM` | `ENSŌ website <web@ensobuilders.es>` |
| `SITE_URL` | https://ensobuilders.es (opcional) |

## Pendiente antes de publicar
- [ ] Aviso legal y privacidad: razón social, CIF, domicilio (revisión de abogado).
- [ ] Teléfono / WhatsApp en `site.ts`.
- [ ] Imágenes: renders propios etiquetados o fotografía de obra autorizada.
- [ ] Retrato de Simón en /how-we-work.
