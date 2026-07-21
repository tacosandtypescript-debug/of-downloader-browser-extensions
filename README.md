# OF Downloader Browser Extensions

Extensiones para conectar OF Downloader desde Chrome/Chromium o Firefox.

La extensión puede:

- exportar `OFBackup-auth.json`;
- encontrar OF Downloader en la red local;
- enviar los datos de acceso a OF Downloader sin copiar cookies manualmente.

Repo principal de la app:

```text
https://github.com/tacosandtypescript-debug/of-downloader
```

## Descargas

Chrome / Chromium:

```text
https://github.com/tacosandtypescript-debug/of-downloader-browser-extensions/raw/main/artifacts/of_downloader_exporter-chrome-1.0.6.zip
```

Firefox:

```text
https://github.com/tacosandtypescript-debug/of-downloader-browser-extensions/raw/main/artifacts/of_downloader_exporter-firefox-1.0.7.zip
```

## Instalar en Chrome / Chromium

1. Descarga el ZIP de Chrome.
2. Descomprime el ZIP.
3. Abre `chrome://extensions`.
4. Activa **Modo de desarrollador**.
5. Pulsa **Cargar descomprimida**.
6. Selecciona la carpeta que contiene `manifest.json`.

Si aparece “Falta el archivo de manifiesto”, seleccionaste la carpeta incorrecta.
Entra una carpeta más adentro hasta ver `manifest.json`.

## Instalar en Firefox

Usa el ZIP de Firefox o el complemento firmado desde Mozilla Add-ons si ya está
aprobado en tu cuenta.

## Uso recomendado

1. En Termux, Linux o Windows abre OF Downloader:

```bash
of
```

2. Elige:

```text
[11] Recibir cookie desde extension
```

3. Abre OnlyFans en el navegador.
4. Abre la extensión.
5. Pulsa **Buscar OF Downloader en mi red**.
6. Si encuentra el receptor, pulsa **Enviar a OF Downloader**.
7. En OF Downloader ejecuta:

```bash
of probar
```

## Respaldo manual

Si la búsqueda automática no encuentra el receptor:

```bash
of recibir-cookie
of recibir-cookie --qr
```

OF Downloader mostrará:

- enlace rápido;
- URL local;
- código temporal;
- QR seguro, si `qrencode` está instalado.

Pega el enlace rápido en la extensión y pulsa **Enviar a OF Downloader**.

## Seguridad

- El QR/enlace no contiene la cookie.
- La cookie se envía aparte por red local.
- El receptor dura pocos minutos.
- El receptor es de un solo uso.
- OF Downloader guarda solo `sess`, `auth_id`, `x-bc` y `User-Agent`.
- La extensión no guarda la cookie.
- No hay telemetría, publicidad ni analítica.

## Estructura

```text
chrome/      Extensión Chrome/Chromium
firefox/     Extensión Firefox
artifacts/   ZIPs listos para descargar
```

## Desarrollo

```bash
npm test
npm run build
```

Validar por navegador:

```bash
npm run test:firefox
npm run test:chrome
npm run lint:firefox
npm run lint:chrome
```
