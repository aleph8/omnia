# Gracias, Omnia.

Homenaje estático en Astro. La edición en español (`/`) se edita en `src/content/cartas/manifiesto.md` y la edición en inglés (`/en/`) en `src/content/cartas/manifiesto-en.md`.

## Vista local

Desde este directorio, con Node.js 22.23.4 o posterior:

```sh
npm ci
npm run dev
```

`npm run build` genera el sitio en `dist/`.

## GitHub Pages

En el repositorio de destino, selecciona **GitHub Actions** en **Settings → Pages → Source**. Con `.github/workflows/tributo-pages.yml` en la rama predeterminada, ejecuta **Publicar el tributo en GitHub Pages** desde la pestaña **Actions**. El flujo obtiene la URL y el subdirectorio de Pages, compila el sitio desde la raíz y publica `dist/`.

El clon de referencia en `omnia-frontend/` es local y está excluido por `.gitignore`.

Las capturas, las fotos del Senado y los enlaces de hemeroteca se mantienen en `src/archive.ts`. Las imágenes se guardan en `src/assets/archivo/`.
Logotipo e isotipo procedentes del UIKit del frontend de Omnia.
