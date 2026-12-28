# Cromchis · Tu sitio dulce y crujiente

Tienda online (mobile-first) de **Cromchis**, galletas rellenas y brownies horneados al momento en Valencia, Venezuela.
Sitio público: https://octavio669.github.io/cromchis-web/

Arma tu caja (4, 6 o 12) con los sabores del carrusel, agrega productos del Catálogo Navideño 2026
y envía el pedido completo por WhatsApp (+58 412-3418039).

## Editar sabores, cajas, productos y precios
Todo está en **`index.html`**, al inicio del `<script>`, en el bloque **DATOS EDITABLES**:

- `WHATSAPP_NUMBER`: número que recibe los pedidos (solo dígitos, con código de país).
- `FLAVORS`: sabores del carrusel y de las cajas (nombre, foto en `assets/img/`, etiquetas, descripción). Las fotos son PNG sin fondo.
- `BOXES`: cajas de 4, 6 y 12. Escribe el precio como número (`12.5`) o deja `"Consultar"`.
- `PRODUCTS`: catálogo navideño (nombre, descripción, precio, foto, sabores, `available`).

Un precio `"Consultar"` no se suma: el total muestra "+ ítems por consultar".

## Estructura
```
index.html              página completa (HTML, CSS y JS)
personaje-1.png         personaje oficial de Cromchis
assets/img/             logo, sticker y fotos (catalogo/)
assets/video/           video del hero (scene-03.mp4)
```

## Publicar con GitHub Pages
Settings → Pages → Source: *Deploy from a branch* → Branch: `main` / `/ (root)` → Save.
Es un sitio estático: no necesita compilar nada.
