# Ficha pública para Firefox Add-ons

Usar estos textos al enviar la extensión como **listed** en Mozilla Add-ons.

Nota técnica: la versión pública usa un `gecko.id` distinto al paquete unlisted
anterior para evitar el error de identificación duplicada en AMO.

## Nombre

OF Downloader Exporter

## Resumen corto

Exporta localmente un archivo de acceso para conectar OF Downloader con tu sesión.

## Descripción

OF Downloader Exporter crea un archivo `OFBackup-auth.json` para importar tu
sesión en OF Downloader desde Termux o Linux.

La extensión funciona localmente en tu navegador. Cuando estás en OnlyFans y
pulsas el botón de exportación, lee los datos mínimos necesarios de la sesión
activa y genera un archivo JSON en tu carpeta de descargas.

Datos incluidos en el archivo:

- `sess`
- `auth_id`
- `x-bc`
- `User-Agent`

No envía esos datos a ningún servidor, no usa telemetría, no copia información al
portapapeles y no guarda credenciales dentro del almacenamiento de la extensión.

Después de importar el archivo en OF Downloader, elimínalo de Descargas.

## Categoría sugerida

Download Management

## Sitio web / soporte

https://github.com/tacosandtypescript-debug/of-downloader-browser-extensions

## Política de privacidad

OF Downloader Exporter procesa localmente cuatro datos de la sesión activa:
`sess`, `auth_id`, `x-bc` y `User-Agent`.

La extensión no transmite datos a servidores propios ni de terceros, no incluye
telemetría, publicidad ni analítica, no copia credenciales al portapapeles y no
conserva credenciales en el almacenamiento de la extensión.

Solo crea `OFBackup-auth.json` en la carpeta de descargas cuando el usuario pulsa
expresamente el botón de exportación.

## Notas para revisión de Mozilla

Esta extensión necesita permisos de cookies y acceso a `onlyfans.com` para crear
un archivo de importación compatible con OF Downloader. El permiso `downloads`
se usa únicamente para guardar `OFBackup-auth.json` en el equipo del usuario.

La extensión declara `data_collection_permissions.required = ["none"]` porque no
recoge ni transmite datos. Todo el procesamiento ocurre localmente.
