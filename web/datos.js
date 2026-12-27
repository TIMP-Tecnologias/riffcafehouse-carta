/* ============================================================
   LA CARTA DE RIFF. Todo lo que se cambia seguido esta en este archivo.

   precio   null = todavia sin precio. Poner el numero solo: precio: 4800
   ops      variantes: ['Chips', 'Velvet']. Con recargo: ['Chips', ['Velvet', 500]]
   foto     null = usa la ilustracion 3D. Con foto real: foto: 'espresso.jpg' (archivo en /fotos)

   MUSICA. Para cada producto se usa lo primero que haya, en este orden:
   1. mp3      tu archivo en /musica. Ej: mp3: 'hey-jude.mp3'
   2. spotify  el codigo del tema: open.spotify.com/track/ESTE_CODIGO
   Si Spotify no carga (bloqueador, sin senal), el boton de play abre el tema en Spotify.
   inicio: 45  (opcional, solo mp3) segundo desde donde arranca
   idea: true  marca los temas que propusimos nosotros: su carta no los nombra
   ============================================================ */
const USAR_SPOTIFY = true;

const CARTA = [
  /* ---------------- SIDE A ---------------- */
  { id: 'espresso', sec: 'coffee', nombre: 'Espresso', texto: 'Café corto, intenso y concentrado', precio: null, foto: null, tema: 'Espresso', artista: 'Sabrina Carpenter', spotify: '2qSkIjg1o9h3YT9RAgYN75', idea: true, vuela: ['grano', 'grano', 'grano'] },
  { id: 'lungo', sec: 'coffee', nombre: 'Lungo', sub: 'Café chico', texto: 'Espresso de extracción prolongada', precio: null, foto: null, tema: 'Black Coffee', artista: 'Ella Fitzgerald', spotify: '5hQ6kl1tI07bbphG2Jr8ic', idea: true, vuela: ['grano', 'grano', 'grano'] },
  { id: 'cortado', sec: 'coffee', nombre: 'Cortado chico', texto: 'Espresso con leche vaporizada', precio: null, foto: null, tema: 'Ojalá que llueva café', artista: 'Juan Luis Guerra', spotify: '2HQqhVP8NOaoIhPTQ8I5bm', idea: true, vuela: ['grano', 'grano', 'canela'] },
  { id: 'flat', sec: 'coffee', nombre: 'Flat white', sub: 'Cortado doble', texto: 'Doble espresso con leche y espuma', precio: null, foto: null, tema: 'Crazy', artista: 'Gnarls Barkley', spotify: '1vxw6aYJls2oq3gW0DujAo', idea: true, vuela: ['grano', 'grano', 'grano', 'grano'] },
  { id: 'capuccino', sec: 'coffee', nombre: 'Capuccino', sub: 'Café con leche', texto: 'Espresso con leche y espuma', precio: null, foto: null, tema: 'Coffee & TV', artista: 'Blur', spotify: '5eSllZgRWCIJsDTAqFRwQw', idea: true, vuela: ['choco', 'grano', 'grano'] },
  { id: 'americano', sec: 'coffee', nombre: 'Americano', sub: 'Café doble', texto: 'Doble espresso suave', precio: null, foto: null, tema: 'We No Speak Americano', artista: 'Yolanda Be Cool', spotify: '0CJ1quCQhVX9Ax2jYwwovA', idea: true, vuela: ['grano', 'grano', 'grano'] },
  { id: 'mocha', sec: 'coffee', nombre: 'Mocha tradicional', sub: 'Tazón', texto: 'Doble espresso, leche y chocolate', precio: null, foto: null, tema: 'One More Cup of Coffee', artista: 'Bob Dylan', spotify: '4WOruM7TiQSETsWYy8bDSX', idea: true, vuela: ['choco', 'grano', 'choco'] },
  { id: 'latte', sec: 'coffee', nombre: 'Latte', sub: 'Tazón', texto: 'Espresso, leche, espuma de leche', precio: null, foto: null, tema: "Ain't No Mountain High Enough", artista: 'Marvin Gaye y Tammi Terrell', spotify: '7tqhbajSfrz2F7E1Z75ASX', idea: true, vuela: ['grano', 'grano', 'grano'] },

  { id: 'te', sec: 'te', nombre: 'Té para tres', texto: 'Variedad de hierbas a elección, con tetera', precio: null, foto: null, tema: 'Té para tres', artista: 'Soda Stereo', spotify: '6ZmZn3i4Lz8Cm2OM24FK3h', vuela: ['limon', 'canela', 'hoja'] },

  { id: 'jude', sec: 'originals', nombre: 'Capuccino Jude', texto: 'Espresso, canela, leche, cacao y crema', ops: ['Caliente', 'Frío'], precio: null, foto: null, tema: 'Hey Jude', artista: 'The Beatles', spotify: '0aym2LBJBk9DAYuHHutrIl', vuela: ['canela', 'grano', 'canela'] },
  { id: 'mochael', sec: 'originals', nombre: 'Mochael Jackson', texto: 'Doble espresso, leche, cacao, chocolate y crema', ops: ['Caliente', 'Frío'], precio: null, foto: null, tema: 'Billie Jean', artista: 'Michael Jackson', spotify: '7J1uxwnxfQLu4APicE5Rnj', vuela: ['choco', 'grano', 'choco', 'grano'] },
  { id: 'bohemian', sec: 'originals', nombre: 'Bohemian latte', texto: 'Espresso de vainilla, leche, caramelo', ops: ['Caliente', 'Frío'], precio: null, foto: null, tema: 'Bohemian Rhapsody', artista: 'Queen', spotify: '2JiDi0qAXsPwhPqA2qaKGt', vuela: ['caramelo', 'grano', 'caramelo'] },
  { id: 'katy', sec: 'originals', nombre: 'Katy cream', texto: 'Espresso, leche rosa, crema, choco blanco', ops: ['Caliente', 'Frío'], precio: null, foto: null, tema: 'Teenage Dream', artista: 'Katy Perry', spotify: '235LXPXfi0SmOaS9TaCh3c', vuela: ['frutilla', 'grano', 'frutilla'] },
  { id: 'bowie', sec: 'originals', nombre: 'Bombón Bowie', texto: 'Doble espresso, leche condensada y chocolate', ops: ['Caliente', 'Frío'], precio: null, foto: null, tema: 'Starman', artista: 'David Bowie', spotify: '0pQskrTITgmCMyr85tb9qq', vuela: ['choco', 'choco', 'grano'] },
  { id: 'matcha', sec: 'originals', nombre: 'Matcha Green Day', texto: 'Opcional con doble shot de espresso', ops: ['Caliente', 'Frío', 'Caliente con shot', 'Frío con shot'], precio: null, foto: null, tema: 'Basket Case', artista: 'Green Day', spotify: '6L89mwZXSOwYl76YXfX13s', vuela: ['hoja', 'hoja', 'hoja'] },
  { id: 'suey', sec: 'originals', nombre: 'Choco Suey', texto: 'Leche, chocolate y crema', ops: ['Caliente', 'Frío'], precio: null, foto: null, tema: 'Chop Suey!', artista: 'System of a Down', spotify: '2DlHlPMa4M17kufBvI2lEN', vuela: ['choco', 'choco', 'choco'] },

  { id: 'licuado', sec: 'refresh', nombre: 'Licuado fruta de estación', texto: 'Con la fruta que haya hoy', precio: null, foto: null, tema: 'Tutti Frutti', artista: 'Little Richard', spotify: '2iXcvnD3d1gfLBum0cE5Eg', idea: true, vuela: ['frutilla', 'hielo', 'frutilla'] },
  { id: 'exprimido', sec: 'refresh', nombre: 'Exprimido de naranja', texto: 'Naranja exprimida', precio: null, foto: null, tema: 'Orange Crush', artista: 'R.E.M.', spotify: '7sNhXWrg9eW3qRqeuePaIC', idea: true, vuela: ['naranja', 'naranja', 'hielo'] },
  { id: 'limjarra', sec: 'refresh', nombre: 'Limonada jarra', texto: 'Para compartir', precio: null, foto: null, tema: 'Lemon Tree', artista: 'Fools Garden', spotify: '2epbL7s3RFV81K5UhTgZje', idea: true, vuela: ['limon', 'hoja', 'limon', 'hielo'] },
  { id: 'limonada', sec: 'refresh', nombre: 'Limonada', texto: 'El vaso, para uno', precio: null, foto: null, tema: 'Lemon', artista: 'U2', spotify: '3GtaFJ4Zx7TEBU8yUXtdOx', idea: true, vuela: ['limon', 'hielo', 'hoja'] },
  { id: 'gaseosa', sec: 'refresh', nombre: 'Gaseosa', texto: 'Bien fría', precio: null, foto: null, tema: 'De música ligera', artista: 'Soda Stereo', spotify: '2lpIh6Gr6HYjg1CFBaucS5', idea: true, vuela: ['hielo', 'hielo', 'limon'] },

  /* ---------------- SIDE B ---------------- */
  { id: 'seminare', sec: 'salty', nombre: 'Seminare', sub: 'Sandwich', texto: 'Tomate, mozzarella, pesto, albahaca', precio: null, foto: null, tema: 'Seminare', artista: 'Serú Girán', spotify: '7yPsoib9EoQVmK3loJgptI', vuela: ['tomate', 'hoja', 'tomate'] },
  { id: 'nueve', sec: 'salty', nombre: 'A las nueve', sub: 'Sandwich', texto: 'Jamón crudo, queso, albahaca', precio: null, foto: null, tema: 'A las nueve', artista: 'No Te Va Gustar', spotify: '0CgpCtEPvyDizcg2p47VrU', vuela: ['hoja', 'hoja', 'hoja'] },
  { id: 'bestia', sec: 'salty', nombre: 'Bestia pop', sub: 'Sandwich', texto: 'Salame, queso, rúcula, tomate, oliva', precio: null, foto: null, tema: 'La bestia pop', artista: 'Patricio Rey y sus Redonditos de Ricota', spotify: '6BHlafXY1L2eetDCwict05', vuela: ['tomate', 'hoja', 'tomate'] },
  { id: 'gardel', sec: 'salty', nombre: 'Carlitos Gardel', sub: 'Tostado', texto: 'Jamón cocido y queso', precio: null, foto: null, tema: 'Por una cabeza', artista: 'Carlos Gardel', spotify: '2FpW9e5wQuq7TkbS3Z4lwv', vuela: [] },
  { id: 'sinoca', sec: 'salty', nombre: 'Sinoca', sub: 'Tostón', texto: 'Palta, queso crema, huevo, semillas', precio: null, foto: null, tema: 'Sinoca', artista: 'El Kuelgue', spotify: '4MTjgfF22CG7GaTlvn4YTf', vuela: ['hoja', 'hoja'] },
  { id: 'alcorta', sec: 'salty', nombre: 'Alcorta', sub: 'Tostón', texto: 'Hummus, tomate cherry, aceitunas, semillas', precio: null, foto: null, tema: 'Av. Alcorta', artista: 'Gustavo Cerati', spotify: '45tNlKr80Ol54hLeCiirO5', vuela: ['tomate', 'tomate', 'hoja'] },
  { id: 'miranda', sec: 'salty', nombre: 'Miranda', sub: 'Tostón', texto: 'Queso crema, queso azul, jamón cocido, rúcula', precio: null, foto: null, tema: 'Don', artista: 'Miranda!', spotify: '0WajUW5XINeraP2w0F3F8E', vuela: ['hoja', 'hoja', 'hoja'] },
  { id: 'artaud', sec: 'salty', nombre: 'Artaud', sub: 'Tostón', texto: 'Tostones con dos untables', precio: null, foto: null, tema: 'Todas las hojas son del viento', artista: 'Pescado Rabioso', spotify: '689lBKIELtWGHfsPWpR6rv', vuela: ['hoja', 'hoja', 'hoja', 'hoja'] },

  { id: 'cookies', sec: 'sweet', nombre: 'Cookies classic', texto: 'Elegí la tuya', ops: ['Chips', 'Velvet', 'Triple choco', 'Oreo'], precio: null, foto: null, tema: 'Sugar, Sugar', artista: 'The Archies', spotify: '3iSws76HjaU7k49EqJVTfF', idea: true, vuela: ['choco', 'choco', 'choco'] },
  { id: 'kinder', sec: 'sweet', nombre: 'Cookie Kinder', texto: 'La cookie, con Kinder', precio: null, foto: null, tema: 'Kids', artista: 'MGMT', spotify: '1jJci4qxiYcOHhQR247rEU', idea: true, vuela: ['choco', 'choco'] },
  { id: 'brownie', sec: 'sweet', nombre: 'Brownie classic', texto: 'El de siempre', precio: null, foto: null, tema: 'Brown Eyed Girl', artista: 'Van Morrison', spotify: '4CNL4GBNTdVIU5Nk6hB4LC', idea: true, vuela: ['choco', 'choco', 'choco'] },
  { id: 'sugar', sec: 'sweet', nombre: 'Brownie Sugar', texto: 'Con nuez o con Oreo', ops: ['Nuez', 'Oreo'], precio: null, foto: null, tema: 'Brown Sugar', artista: 'The Rolling Stones', spotify: '61UuPxxYUvacEH6SHIK3sU', vuela: ['choco', 'choco', 'choco'] },
  { id: 'budin', sec: 'sweet', nombre: 'Porción de budín', texto: 'Dos gustos para elegir', ops: ['Banana y choco', 'Limón glaseado'], precio: null, foto: null, tema: 'Banana Pancakes', artista: 'Jack Johnson', spotify: '0BgbobvykXxEvxo2HhCuvM', idea: true, vuela: ['limon', 'choco', 'limon'] },
  { id: 'medialunas', sec: 'sweet', nombre: 'Medialunas', texto: 'Dulces o saladas', ops: ['Dulce', 'Salada'], precio: null, foto: null, tema: 'Luna de miel en la mano', artista: 'Virus', spotify: '1qWLCuCnNcQVVzJm4pu7Zv', idea: true, vuela: ['grano', 'grano', 'grano'] },

  { id: 'ricotera', sec: 'cake', nombre: 'Ricotera', texto: 'Torta de ricota', precio: null, foto: null, tema: 'Ji ji ji', artista: 'Patricio Rey y sus Redonditos de Ricota', spotify: '0VWBsKl936U9OO0zypvRCZ', vuela: [] },
  { id: 'james', sec: 'cake', nombre: 'James Brown', texto: 'Base de brownie, crema y dulce de leche', precio: null, foto: null, tema: 'I Got You (I Feel Good)', artista: 'James Brown', spotify: '5haXbSJqjjM0TCJ5XkfEaC', vuela: ['choco', 'caramelo', 'choco'] },
  { id: 'john', sec: 'cake', nombre: 'John Lemon', texto: 'Base de galletas, curd de limón, merengue', precio: null, foto: null, tema: 'Imagine', artista: 'John Lennon', spotify: '7pKfPomDEeI4TPT6EOYjn9', vuela: ['limon', 'limon', 'limon'] },
  { id: 'redhot', sec: 'cake', nombre: 'Red Hot', texto: 'Base de galletas, frutilla y crema', precio: null, foto: null, tema: 'Californication', artista: 'Red Hot Chili Peppers', spotify: '48UPSzbZjgc449aqz8bxox', vuela: ['frutilla', 'frutilla', 'frutilla'] },

  /* ---------------- WAFFLE CLUB ---------------- */
  { id: 'romance', sec: 'waffle', nombre: 'Bad Romance', texto: 'Chocolate blanco, crema, frutos rojos, mermelada de frutilla casera y salsa de frutos rojos', precio: null, foto: null, tema: 'Bad Romance', artista: 'Lady Gaga', spotify: '0SiywuOBRcynK0uKGWdCnn', vuela: ['frutilla', 'frutilla', 'frutilla'] },
  { id: 'survivor', sec: 'waffle', nombre: 'Survivor', texto: 'Banana, frutilla, miel, pasta de maní y granola', precio: null, foto: null, tema: 'Survivor', artista: "Destiny's Child", spotify: '2Mpj1Ul5OFPyyP4wB62Rvi', vuela: ['frutilla', 'caramelo', 'frutilla'] },
  { id: 'rockstar', sec: 'waffle', nombre: 'Rockstar', texto: 'Habanitos bañados en chocolate, dulce de leche, chocolate 70%, crema y salsa de chocolate', precio: null, foto: null, tema: 'rockstar', artista: 'Post Malone y 21 Savage', spotify: '0e7ipj03S05BNilyu5bRzt', vuela: ['choco', 'choco', 'choco', 'choco'] },
  { id: 'candy', sec: 'waffle', nombre: 'Candy Shop', texto: 'Pasta de maní, dulce de leche, crema, bombón, confites de chocolate y salsa de caramelo', precio: null, foto: null, tema: 'Candy Shop', artista: '50 Cent', spotify: '5D2mYZuzcgjpchVY1pmTPh', vuela: ['caramelo', 'choco', 'caramelo'] }
];

const SECCIONES = {
  coffee: { titulo: 'Specialty coffee', lado: 'A' }, te: { titulo: 'Té para tres', lado: 'A' },
  originals: { titulo: 'Riff originals', lado: 'A', nota: 'Opción caliente y frío' }, refresh: { titulo: 'Riff refresh', lado: 'A' },
  salty: { titulo: 'Salty records', lado: 'B' }, sweet: { titulo: 'Sweet records', lado: 'B' }, cake: { titulo: 'Cake setlist', lado: 'B' },
  waffle: { titulo: 'Waffle club', lado: 'W' }
};

/* "¿Cómo venís hoy?": [estado de animo, id del producto] */
const HUMORES = [['De mal humor', 'james'], ['Con sueño', 'espresso'], ['Con ganas de nada', 'budin'], ['Enamorado', 'romance'], ['Nostálgico', 'seminare'], ['Muerto de hambre', 'bestia'], ['Muerto de calor', 'limjarra'], ['Para romper todo', 'suey'], ['De festejo', 'candy']];
