# Riff, la carta que suena

- `web/`: el sitio completo. Es lo que se sube al hosting.
- `marca/`: logo en PNG transparente y SVG (crema y negro), la cara y la carta original.
- `FOTOS.md`: lista de fotos que hay que pedir o sacar.

## Probarla en la compu
Abrí `web/` en VS Code y usá Live Server, o corré `npx serve web`.
Con doble clic en `index.html` también abre, pero sin el efecto scratch y Spotify puede fallar.

## Subirla a Vercel
Importá el repo y poné `web` como Root Directory. No lleva build.

## Cambiar cosas
Todo está en `web/datos.js`.

| Qué | Cómo |
|---|---|
| Precio | `precio: 4800` (mientras sea `null` se ve `$ –` y el total se confirma en la barra) |
| Variante con recargo | `ops: ['Chips', ['Velvet', 500]]` |
| Foto real | archivo en `web/fotos/` y `foto: 'espresso.jpg'` |
| Tu mp3 | archivo en `web/musica/` y `mp3: 'hey-jude.mp3'` |
| Arrancar en el estribillo | `inicio: 45` (segundos, solo con mp3) |
| Otro tema de Spotify | `spotify: 'CODIGO'`, lo que sigue a `/track/` en el link |
| Apagar Spotify | `const USAR_SPOTIFY = false` |

Orden de la música: primero tu mp3, si no hay va Spotify, y si Spotify no carga suena la demo.

Cada producto tiene su link: `tusitio.com/#jude`, `tusitio.com/#sinoca`. Sirve para un QR por producto.

## Colores
Negro `#000000`, crema `#F6EED9`, rojo `#EF4637` a `#8E1B26`, damero oscuro `#151413`, gris `#69655A`.

## Tipografías
Bebas Neue, Source Sans 3 y Anonymous Pro (Google Fonts). Son las más parecidas a las de su carta; confirmar con quien la diseñó.

## Temas a confirmar con Riff
Los que tienen `idea: true` los propusimos nosotros porque su carta no nombra una canción.
Miranda, Artaud, Ricotera, James Brown, John Lemon, Red Hot, Bombón Bowie, Matcha Green Day, Mochael, Katy y Carlitos Gardel nombran al artista o disco: el tema puntual también lo elegimos nosotros.
