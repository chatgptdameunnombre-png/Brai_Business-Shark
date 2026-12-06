# Pitch en vivo (5 minutos)

La presentación para hablar frente al jurado, casi sin texto, y su guion para 4 y para 3 personas.
La de `pitch/jurado-26nov/` se queda como estaba: de ella salen los videos.

| Archivo | Qué es |
|---|---|
| `presentacion.html` | Las 14 láminas. Se abre en el navegador |
| `presentacion.pdf` | Lo mismo en PDF, una lámina por página, por si no hay navegador |
| `GUION.md` | El guion completo: versión para 4, versión para 3, preguntas del jurado y lista de antes de entrar |
| `guion/index.html` | El guion para estudiar: eliges si son 4 o 3, ves solo tus líneas, modo ensayo, cronómetro y los enlaces a la web |
| `guion/guion.js` | La única fuente del guion. De aquí salen la página y `GUION.md` |
| `qr-obra.svg` | QR a `braiart.vercel.app/o/7KQ2X`, la obra de ejemplo (láminas 5 y 8) |

En línea, animada: `tuagentedeia.com/brai/pitch/`. El guion: `tuagentedeia.com/brai/guion/`.
| `../../listo-para-abrir/Brai-pitch.html` | La presentación en un solo archivo, sin internet |

## Cómo se usa la presentación

- Flecha derecha, espacio o clic: avanza. Flecha izquierda o clic en la orilla izquierda: regresa.
- Varias láminas se arman por partes. Los puntos de abajo dicen cuántos clics le faltan a la lámina.
- `F` pone pantalla completa.
- Para saltar a una lámina: `presentacion.html#9`.
- Los enlaces de las láminas 5, 12 y 14 abren la web de Brai en otra pestaña. No se lleva obra ni sello: se presenta la idea y se enseña la web.

## Cómo se cambia

1. Lo que se ve: edita `presentacion.html`. Lo que tiene `data-paso="2"` aparece con el segundo clic de esa lámina.
2. Lo que se dice: edita `guion/guion.js`. `[clic]` marca cuándo apretar la flecha.
3. Regenera lo derivado, desde la raíz del repo:

```
node pitch/pitch-en-vivo/hacer-guion-md.cjs
node pitch/pitch-en-vivo/exportar.cjs
node pitch/pitch-en-vivo/empaquetar.mjs
```

`exportar.cjs` necesita Playwright con Chromium. Escribe el PDF y las fotos de `guion/laminas/`.

## Un solo número

El pitch da un único número: el sello NFC, que es compra real (100 por 252.97 MXN, 2.53 cada uno, `docs/COSTOS.md`).
Los demás costos, el precio y el mercado no se dicen hasta tener números reales (`TODO.md`). Si el jurado pregunta,
la respuesta está en la sección de preguntas del guion.
