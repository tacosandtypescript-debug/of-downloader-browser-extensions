# OF Downloader Browser Extensions

Repositorio privado con las extensiones de OF Downloader Exporter:

- `firefox/`: Firefox de escritorio y Firefox Android.
- `chrome/`: Chrome o Chromium en PC.

Ambas generan `OFBackup-auth.json`, compatible con:

```bash
of importar
of probar
```

## Descargas

- Firefox: https://github.com/tacosandtypescript-debug/of-downloader-browser-extensions/releases/latest/download/of_downloader_exporter-firefox-1.0.3.zip
- Chrome: https://github.com/tacosandtypescript-debug/of-downloader-browser-extensions/releases/latest/download/of_downloader_exporter-chrome-1.0.3.zip

## Publicación en Firefox Add-ons

Para que aparezca en la tienda pública de Firefox, súbela como **listed** en AMO.
No uses **unlisted** si quieres que salga en búsqueda.

Los textos preparados para la ficha pública están en:

```text
AMO_LISTING.md
```

## Desarrollo

```bash
npm test
npm run build
```

Para validar una extensión concreta:

```bash
npm run test:firefox
npm run test:chrome
npm run lint:firefox
npm run lint:chrome
```

`lint:firefox` usa el validador de Mozilla. `lint:chrome` valida sintaxis local
porque Chrome se instala como extensión descomprimida.
