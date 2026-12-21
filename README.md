# Cromchis · Tu sitio dulce y crujiente

Tienda online (mobile-first) de **Cromchis**, cookies y brownies horneados al momento en Valencia, Venezuela.
Sitio público: https://octavio669.github.io/cromchis-web/

Catálogo navideño 2026, carrito y pedido directo por WhatsApp (+58 412-3418039).

## Editar productos y precios
Todo el menú está en **`products.js`**: nombre, descripción, precio, foto, sabores y disponibilidad.
La moneda se cambia arriba, en `CURRENCY`.

## Estructura
```
index.html      página
styles.css      estilos
app.js          catálogo, carrito y mensaje de WhatsApp
products.js     catálogo (edita aquí)
assets/img/     logo, favicon y fotos (catalogo/)
assets/video/   video del hero (scene-03.mp4)
```

## Publicar con GitHub Pages
Settings → Pages → Source: *Deploy from a branch* → Branch: `main` / `/ (root)` → Save.
Es un sitio estático: no necesita compilar nada.
