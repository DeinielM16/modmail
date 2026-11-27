# Página de promotores MEDucators 2027

`index.html` es una página estática que va directo al registro de promotores. El dossier
(PDF) se abre en una ventana emergente desde la casilla "He leído los términos y
condiciones para ser promotor", que se habilita solo después de abrirlo. Cada envío cae
como una fila nueva (lead) en una hoja de Google Sheets.

Archivos que deben subirse juntos: `index.html`, `dossier-promotores-caces-2027.pdf` y la
carpeta `dossier/` (las 8 páginas del PDF como imágenes, que se ven en cualquier celular).
Si cambias el PDF, vuelve a generar las imágenes:
`pdftoppm -jpeg -jpegopt quality=82 -r 110 dossier-promotores-caces-2027.pdf dossier/p`

## Conectar con Google Sheets (5 minutos)

1. Crea un Google Sheet nuevo, por ejemplo "Base de datos de Promotores".
2. Menú **Extensiones → Apps Script**. Borra lo que haya y pega el contenido de `Code.gs`.
3. **Implementar → Nueva implementación → Tipo: Aplicación web**.
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier persona**
4. Autoriza los permisos y copia la URL que termina en `/exec`.
5. Abre `index.html`, busca `const ENDPOINT = "";` y pega ahí la URL.
6. Sube la carpeta a un hosting estático (GitHub Pages, Netlify, Cloudflare Pages, o el
   hosting de meducators.pro) y comparte el enlace.

La hoja "Promotores" se crea sola con estas columnas: Fecha, Nombre y Apellido, Celular,
Correo, Ciudad, Universidad, Código de promotor, Tipo de promotor, Aceptó condiciones,
Estado, Notas. Si alguien repite un código, la columna Estado dice "CÓDIGO REPETIDO".

## Notas

- La casilla de términos y condiciones es obligatoria, y queda guardada con cada registro.
- El campo oculto `web` es un honeypot contra bots.
- Las respuestas solo las ve quien tenga acceso al Sheet. La página no puede leerlas.
