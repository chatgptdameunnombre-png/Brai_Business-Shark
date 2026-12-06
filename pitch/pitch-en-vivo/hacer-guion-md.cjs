// Escribe GUION.md a partir de guion/guion.js, con la versión para 4 y la versión para 3.
// Uso, desde la raíz del repo: node pitch/pitch-en-vivo/hacer-guion-md.cjs
const fs = require('node:fs')
const path = require('node:path')
const G = require('./guion/guion.js')

const nombre = (k) => (k === 'T' ? 'Todos' : G.personas[k])
const version = (n) =>
  G.laminas
    .map((lam) => {
      const lineas = lam.lineas.map((l) => (l.acc ? `*${l.acc}*` : `**${nombre(l.q || lam.de[n])}:** ${l.t.replace(/\[clic\]/g, '`clic`')}`))
      return `### ${lam.n}. ${lam.nombre}\n\n${lineas.join('\n\n')}`
    })
    .join('\n\n')

const md = `# Guion del pitch en vivo (${G.minutos} minutos)

Este archivo se genera solo. Para cambiar el guion edita \`guion/guion.js\` y corre
\`node pitch/pitch-en-vivo/hacer-guion-md.cjs\`. Para estudiarlo es más cómodo abrir \`guion/index.html\`.

La marca \`clic\` dice cuándo apretar la flecha en \`presentacion.html\`. Lo que va en cursiva se hace, no se dice.
Es el texto literal de lo que dice cada quien. Si en vivo sale con otras palabras, está bien.

## Versión para 4

${version(4)}

## Versión para 3 (sin ${G.personas[G.falta]})

${version(3)}

## Si el jurado pregunta

${G.preguntas.map((x) => `**${x.p}**\n${x.r}`).join('\n\n')}

## Enlaces a la mano

${G.enlaces.map((x) => `- [${x.t}](${x.u}): ${x.n}`).join('\n')}

## Antes de entrar

${G.antes.map((x, i) => `${i + 1}. ${x}`).join('\n')}
`
fs.writeFileSync(path.join(__dirname, 'GUION.md'), md)
console.log('listo: pitch/pitch-en-vivo/GUION.md')
