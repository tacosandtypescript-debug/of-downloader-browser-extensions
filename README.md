# OF Downloader Browser Extensions

Extensiones de navegador para conectar OF Downloader con tu sesión de OnlyFans.

| Navegador | Versión | Cómo conecta |
|---|---|---|
| **Chrome / Chromium / Edge** | **1.2.0** | **Código QR cifrado y sin red** (app Android) o archivo `OFBackup-auth.json` |
| Firefox | 1.0.7 | Sin cambios: archivo `OFBackup-auth.json` o envío por red local (sistema antiguo) |

La extensión de **Chrome 1.2.0 ya no tiene envío por Wi-Fi**: no busca IPs, no usa puertos, no hace
peticiones de red y ya no pide el permiso `http://*/*`. La de Firefox todavía conserva el sistema antiguo.

App Android: [`tacosandtypescript-debug/of-downloader-android`](https://github.com/tacosandtypescript-debug/of-downloader-android) · [APK 0.4.0](https://github.com/tacosandtypescript-debug/of-downloader-android/releases/download/v0.4.0/of-downloader-android-v0.4.0.apk).

## Descarga (Chrome 1.2.0)

```text
https://github.com/tacosandtypescript-debug/of-downloader-browser-extensions/raw/main/artifacts/of_downloader_exporter-chrome-1.2.0.zip
```

Firefox 1.0.7:

```text
https://github.com/tacosandtypescript-debug/of-downloader-browser-extensions/raw/main/artifacts/of_downloader_exporter-firefox-1.0.7.zip
```

## Instalar en Chrome / Chromium

1. Descarga el ZIP de Chrome y descomprímelo.
2. Abre `chrome://extensions`.
3. Activa **Modo de desarrollador**.
4. Pulsa **Cargar descomprimida** y elige la carpeta que contiene `manifest.json`.
5. Comprueba que aparezca **OF Downloader Exporter 1.2.0**.

Si aparece «Falta el archivo de manifiesto», elegiste la carpeta equivocada: entra una más adentro hasta ver `manifest.json`.
Si tenías instalada una versión anterior (1.0.x), desactívala o quítala antes.

## Vincular la app Android con el QR (sin red)

1. Abre `onlyfans.com` con tu sesión iniciada y recarga la página.
2. Pulsa la extensión y luego **Generar QR para vincular OF Downloader**. Aparecen el QR y, aparte, un código de 12 caracteres.
3. En el teléfono: OF Downloader → Ajustes → Gestionar sesión → **Importar sesión mediante QR**. Escanea el QR (si son varios, déjalos pasar todos) y escribe el código.
4. La app descifra, valida y te pide confirmar antes de guardar la sesión cifrada.

Seguridad: AES-256-GCM, clave derivada del código con PBKDF2-HMAC-SHA256 (600 000 iteraciones); el código **nunca** va dentro del QR; el QR caduca a los 3 minutos, la app admite 5 intentos y cada QR se importa una sola vez.
No uses Wi-Fi, Bluetooth ni Internet: solo la cámara. No compartas capturas del QR junto con el código.

## Alternativa manual

**Guardar archivo (importación manual)** crea `OFBackup-auth.json` en Descargas, para importarlo en la app o con `of importar`. Bórralo después.

## Desarrollo

```bash
npm test
npm run lint:chrome
npm run build:chrome
```

También hay pruebas en navegador sin Node: sirve `chrome/` con `python3 -m http.server` y abre `chrome/tests/browser-tests.html` (16 pruebas de cifrado y QR).
