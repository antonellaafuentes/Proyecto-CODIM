# CODIM — sitio web

Proyecto de sitio web para CODIM. El código fuente completo se encuentra en `codim-source.tar.gz.b64` (archivo TAR.GZ codificado en Base64); el workflow lo extrae automáticamente para construir y publicar el frontend.

## Publicación
GitHub Actions construye el frontend Next.js como sitio estático y lo despliega en GitHub Pages al actualizar `main`.

URL esperada: https://antonellaafuentes.github.io/Proyecto-CODIM/

## Importante
GitHub Pages solo aloja archivos estáticos. Esta publicación permite visitar la web, pero no ejecuta FastAPI ni SQLite: el formulario no guarda solicitudes y el panel administrativo informa que no está disponible en Pages. Para habilitarlos hay que desplegar el backend en un servicio separado, configurar `NEXT_PUBLIC_API_URL` y reforzar autenticación, CORS y almacenamiento antes de recibir datos reales.

Para trabajar localmente, decodifica el archivo fuente, extrae el TAR.GZ y sigue las instrucciones de `README.md` dentro del proyecto.
