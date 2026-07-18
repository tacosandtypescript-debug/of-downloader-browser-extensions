# OF Downloader Browser Extensions

Repositorio privado con las dos extensiones de OF Downloader Exporter:

- `firefox/`: Firefox Android y escritorio.
- `chrome/`: Chrome o Chromium en PC.

Ambas generan `OFBackup-auth.json`, compatible con `of importar`.

## Descargas

- Firefox: https://github.com/tacosandtypescript-debug/of-downloader-browser-extensions/releases/latest/download/of_downloader_exporter-firefox-1.0.1.zip
- Chrome: https://github.com/tacosandtypescript-debug/of-downloader-browser-extensions/releases/latest/download/of_downloader_exporter-chrome-1.0.2.zip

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
