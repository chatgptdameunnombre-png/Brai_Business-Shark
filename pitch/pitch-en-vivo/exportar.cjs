// Saca de presentacion.html el PDF (una lámina por página, ya con todos sus clics)
// y las miniaturas que usa la página del guion (guion/laminas/01.jpg ...).
// Uso, desde la raíz del repo: node pitch/pitch-en-vivo/exportar.cjs
// Necesita Playwright con Chromium.
const { chromium } = require('playwright')
const path = require('node:path')
const fs = require('node:fs')
const A = (f) => path.join(__dirname, f)

;(async () => {
  const b = await chromium.launch()
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } })
  await p.goto('file://' + A('presentacion.html'))
  await p.evaluate(() => document.fonts.ready)
  await p.addStyleTag({ content: '.ui{display:none!important}' })
  const total = await p.evaluate(() => window.brai.total)
  const fotos = []
  for (let n = 0; n < total; n++) {
    await p.evaluate((k) => window.brai.ir(k, true), n)
    await p.waitForTimeout(4600)
    fotos.push((await p.screenshot({ type: 'jpeg', quality: 86 })).toString('base64'))
  }
  const hoja = await b.newPage({ viewport: { width: 1920, height: 1080 } })
  await hoja.setContent(
    '<style>@page{size:1920px 1080px;margin:0}body{margin:0}img{display:block;width:1920px;height:1080px;break-after:page}</style>' +
      fotos.map((f) => `<img src="data:image/jpeg;base64,${f}">`).join(''),
  )
  await hoja.pdf({ path: A('presentacion.pdf'), width: '1920px', height: '1080px', printBackground: true, preferCSSPageSize: true })

  fs.mkdirSync(A('guion/laminas'), { recursive: true })
  const chica = await b.newPage({ viewport: { width: 640, height: 360 } })
  for (let n = 0; n < total; n++) {
    await chica.setContent(`<style>body{margin:0}img{display:block;width:640px;height:360px}</style><img src="data:image/jpeg;base64,${fotos[n]}">`)
    await chica.screenshot({ path: A(`guion/laminas/${String(n + 1).padStart(2, '0')}.jpg`), type: 'jpeg', quality: 78 })
  }
  await b.close()
  console.log('listo: presentacion.pdf y guion/laminas,', total, 'láminas')
})()
