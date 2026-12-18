# Valerin Sofia · XV Años — Invitación digital

Invitación web para los XV años de Valerin Sofia Villamil Samboni.
HTML, CSS y JavaScript sin dependencias. Lista para publicar como sitio estático.

## Estructura del proyecto

```
.
├── index.html                  Página de la invitación
├── assets/
│   ├── audio/vals-azul.mp3     Vals del Danubio Azul (J. Strauss II, 96 kbps, recortado desde el tema principal)
│   ├── css/styles.css          Estilos, paleta y animaciones
│   ├── img/intro-poster.jpg    Portada del video de apertura
│   ├── js/main.js              Apertura, música, cuenta regresiva y animaciones
│   └── video/intro-eliana.mp4  Video de apertura (10 s, con sonido)
├── source/                     Archivos originales sin comprimir (no se publica)
└── README.md
```

La carpeta `source/` guarda los originales. No hace falta subirla al hosting.

## Cómo verla

- Abre `index.html` en el navegador, o
- Usa un servidor local:

```bash
npx --yes serve .
```

## Experiencia

1. **Apertura:** portada con la ilustración y la píldora «Toca para activar el sonido».
   - En escritorio, el video va centrado en un marco dorado fino, con el monograma y «XV Años» a la izquierda y «Valerin Sofia», la fecha y la hora a la derecha.
   - En celular no hay costados: el video ocupa la pantalla.
   - Al tocar, el video suena a pantalla completa. Al terminar entran ondas, un flash suave y 16 destellos; un velo de papel cubre la pantalla y el hero entra en cascada.
   - Sin video, queda el sello con monograma como respaldo.
2. **Música:** al abrir la invitación empieza el Vals del Danubio Azul, en bucle y a volumen suave. El botón «Música» de la barra superior lo pausa o lo reanuda.
3. **Hero editorial:** XV, nombre, fecha, hora y lugar.
4. **Dedicatoria:** cita + padres y padrinos.
5. **Cuenta regresiva:** día, hora, minuto y segundo en vivo.
6. **Programa de la noche:** línea de tiempo de 4 momentos.
7. **Lugar:** mapa ilustrado, dirección y botón «Cómo llegar».
8. **Vestuario:** código de vestimenta + nota del rosado reservado.
9. **Confirmación:** formulario corto (nombre, teléfono, asistencia y número de personas) que abre la app de correo del invitado con el mensaje listo (mailto), más un botón para escribir directo por correo.
10. **Galería y mesa de regalos:** tarjetas discretas.
11. **Pie:** marca Paola sambonil y regreso al sobre.

## Lenguaje visual

Una sola paleta morado/vino en toda la invitación: fondos ciruela, texto crema, oro y un acento orquídea de la misma familia.

| Uso | Valor |
|---|---|
| Fondo | Noche `#241019`, papel `#2b1221`, profundo `#1a0a13` |
| Noche | Vino `#2c1322`, vino luz `#43203a`, ciruela `#4a2038` |
| Texto | Crema `#f6ead8`, malva claro `#d8bec9`, malva tenue `#a9869a` |
| Acento | Oro `#cfae72`, oro luz `#e7cc98`, champagne `#f3e2c0` |
| Orquídea | Orquídea `#c98da9`, orquídea luz `#e2adc3` |
| Display | Cormorant Garamond 300–500 (itálica en rosa antiguo para énfasis) |
| Texto y etiquetas | Jost 300–400 |
| Líneas | Dorado a 38 % de opacidad, 1 px |
| Curva de movimiento | `cubic-bezier(.22,.8,.24,1)` |

## Animaciones

| Momento | Efecto | Duración |
|---|---|---|
| Monograma | Halo dorado que respira + órbita con punto de luz | 5,5 s / 18 s |
| Botón del sello | Brillante que recorre el botón | 4,4 s |
| Toque en la portada | Reproduce el video de Valerin Sofia con sonido | 10,1 s |
| Fin del video | Ondas, flash suave (55 %) y 16 destellos | 1,15 s |
| Salida de portada | Velo de papel con escala suave | 1,35 s |
| Entrada del hero | Subida de 18 px en cascada, 7 elementos | 1,2 s + 0,1 s por paso |
| Fondo del hero | Aura cálida que respira | 7 s |
| «XV» | Brillo dorado que cruza la cifra | 7,5 s |
| Ambiente | 14 pétalos que caen, 12 estrellas que titilan, 2 mariposas que cruzan | 14–36 s |
| Scroll | Cada bloque sube 26 px y se enfoca desde un desenfoque suave | 1,1 s |
| Toque en pantalla | 5 destellos dorados desde el punto tocado | 0,95 s |
| Cuenta regresiva | Pulso suave de la cifra de segundos | 0,55 s |
| Ornamento de sección | Estrella que gira y respira | 6 s |
| Música | Ecualizador de 4 barras (solo si se activa) | 1,1 s |

Todo el movimiento se oculta con `prefers-reduced-motion`.

## Datos que se pueden cambiar

- **Fecha del evento:** `EVENT_DATE` en `assets/js/main.js` (hoy: 30 de enero de 2027, 6:00 p. m., hora de Colombia). Ajusta el año al real.
- **Textos, fecha visible y lugar:** en `index.html`.
- **Correo:** dirección `sistemasakaunta@gmail.com` en los enlaces `mailto:` de `index.html` y en `RSVP_EMAIL` dentro de `assets/js/main.js`.
- **Búsqueda de mesa:** la tarjeta «05 · Tu mesa» (sección de extras) tiene un buscador por número de mesa. La lista de invitados y mesas está en `TABLE_ASSIGNMENTS` dentro de `assets/js/main.js` (formato: `{ name: "Nombre Apellido", table: "3" }`). El invitado escribe el número y ve los nombres asignados a esa mesa.
- **Fotos de invitados:** el código QR `assets/img/qr-fotos.jpg` y el enlace «Abrir álbum» apuntan a la carpeta de Google Drive `https://drive.google.com/drive/folders/1OltlCxZFOWYM71ie9417vUXH4PW68m_w?usp=sharing`.
- **Video de apertura:** reemplaza `assets/video/intro-eliana.mp4` y `assets/img/intro-poster.jpg` (vertical 3:4 o similar, MP4 H.264, ideal menos de 4 MB).
- **Música:** reemplaza `assets/audio/vals-azul.mp3` (o cambia la ruta en el elemento `<audio id="bgMusic">`). Volumen en `MUSIC_VOLUME` dentro de `assets/js/main.js`.

## Créditos y licencias

- **Video de apertura:** generado con MiniMax (H3 Max) a partir del prompt de la invitación.
- **Música:** *An der schönen blauen Donau, Waltz, Op. 314* — Johann Strauss II. Interpretación de la Berliner Philharmoniker. La composición es de dominio público, pero esta grabación tiene derechos. Antes de publicar, confirma que tienes licencia para usarla o reemplázala por una versión libre de derechos.
- **Fuentes:** Cormorant Garamond y Jost (Google Fonts, licencia SIL Open Font License).

## Pendientes antes de publicar

- Ajustar el año del evento y la fecha límite de confirmación.
- Reemplazar los textos de ejemplo por los definitivos (padrinos, código de vestimenta, regalos).
- Publicar en un hosting estático (Netlify, Vercel, Cloudflare Pages o similar).
