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
| `SMTP_USER` | info@ensobuilders.es (buzón DonDominio, dirección completa) |
| `SMTP_PASS` | contraseña de ese buzón |
| `SMTP_HOST` | smtp.dondominio.com (opcional, es el valor por defecto) |
| `SMTP_PORT` | 587 (opcional, por defecto) |
| `ENQUIRY_TO` | buzón que recibe las solicitudes (opcional, por defecto SMTP_USER) |

## Pendiente antes de publicar
- [ ] Aviso legal y privacidad: razón social, CIF, domicilio (revisión de abogado).
- [ ] Teléfono / WhatsApp en `site.ts`.
- [ ] Imágenes: renders propios etiquetados o fotografía de obra autorizada.
- [ ] Retrato de Simón en /how-we-work.
