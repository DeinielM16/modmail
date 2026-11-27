# Página de promotores MEducators 2027

`index.html` es una página estática (un solo archivo). Muestra el dossier completo
(condiciones del programa) y el formulario de registro. Cada envío cae como una fila
nueva (lead) en una hoja de Google Sheets.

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

- La casilla "Leí el dossier y acepto las condiciones" es obligatoria, y queda guardada con cada registro.
- El campo oculto `web` es un honeypot contra bots.
- Las respuestas solo las ve quien tenga acceso al Sheet. La página no puede leerlas.
