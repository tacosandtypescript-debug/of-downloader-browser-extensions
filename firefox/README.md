# OF Downloader Exporter para Firefox

Extensión para Firefox de escritorio y Firefox Android. Genera localmente
`OFBackup-auth.json`, compatible con `of importar`.

## Uso

1. Inicia sesión en OnlyFans desde Firefox.
2. Abre `https://onlyfans.com`.
3. Pulsa el icono de `OF Downloader Exporter`.
4. Pulsa `Exportar para OF Downloader`.
5. Firefox guardará `OFBackup-auth.json` en Descargas.

## Privacidad

La extensión no usa servidores, telemetría, portapapeles ni almacenamiento
persistente. El archivo exportado contiene credenciales de sesión y no debe
compartirse.

## Desarrollo

1. Instala Node.js.
2. Desde el repositorio ejecuta `npm run test:firefox`.
3. Valida con `npm run lint:firefox`.
4. Empaqueta con `npm run build:firefox`.

## Distribución pública

Para aparecer en Firefox Add-ons, sube el ZIP como **listed**. Los textos para la
ficha pública están en `../AMO_LISTING.md`.

## Atribución

La técnica para leer `bcTokenSha` está basada en
M-rcus/OnlyFans-Cookie-Helper, distribuido bajo licencia MIT. Consulta
`NOTICE.md` y `LICENSE.md`.
