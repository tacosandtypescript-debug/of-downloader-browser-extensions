# OF Downloader Browser Extensions

Repositorio privado con las extensiones de OF Downloader Exporter:

- `firefox/`: Firefox de escritorio y Firefox Android.
- `chrome/`: Chrome o Chromium en PC.

Ambas generan `OFBackup-auth.json`, compatible con:

```bash
of importar
of probar
```

Tambien pueden enviar el acceso directo a OF Downloader en la misma red local:

```bash
of recibir-cookie
of recibir-cookie --qr
```

La app muestra enlace rapido, URL local y codigo temporal. En la extension usa
**Buscar OF Downloader en mi red**. Si no lo encuentra, pega el enlace rapido.

## Descargas

- Firefox: https://github.com/tacosandtypescript-debug/of-downloader-browser-extensions/raw/main/artifacts/of_downloader_exporter-firefox-1.0.7.zip
- Chrome: https://github.com/tacosandtypescript-debug/of-downloader-browser-extensions/raw/main/artifacts/of_downloader_exporter-chrome-1.0.6.zip

## Envio local seguro

1. En Termux, Linux o Windows ejecuta:

```bash
of recibir-cookie --qr
```

2. En la extension pulsa **Buscar OF Downloader en mi red**.
3. Si lo encuentra, pulsa **Enviar a OF Downloader**.
4. Si no lo encuentra, pega el enlace rapido o copia URL local y codigo.

Reglas de seguridad:

- Solo funciona si ambos equipos estan en la misma Wi-Fi o hotspot.
- El codigo dura 5 minutos.
- Es de un solo uso.
- El QR no contiene la cookie, solo enlace local y codigo temporal.
- La extension no guarda la cookie.
- OF Downloader no imprime secretos; solo guarda los 4 campos necesarios.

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
