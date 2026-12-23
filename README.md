# Pide en Guacarí

Vitrina digital de los negocios de Guacarí, Valle del Cauca.

- `index.html`: la página.
- `datos.js`: negocios, menús, promociones y fotos. Es lo que se edita para agregar o cambiar negocios.
- `img/`: fotos y logos.
- `admin.html`: panel de estadísticas (en /admin.html), protegido con la clave `ADMIN_CLAVE`.
- `api/`: funciones de Vercel que guardan pedidos y consultas de forma anónima (sin nombres, teléfonos ni direcciones).

Para que las estadísticas funcionen, en Vercel: Storage > crear una base Upstash Redis conectada al proyecto,
y en Settings > Environment Variables crear `ADMIN_CLAVE` con la clave del panel.
