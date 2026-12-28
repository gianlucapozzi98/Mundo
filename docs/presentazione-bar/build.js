// Genera il PDF: node build.js [cartella-anteprime]
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(__dirname, 'index.html'), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const fonts = await page.evaluate(() => [...document.fonts].filter(f => f.status === 'loaded').map(f => `${f.family} ${f.weight} ${f.style}`));
  console.log('Font caricati:', fonts.join(', ') || 'NESSUNO');
  await page.pdf({ path: path.join(__dirname, 'Un-giro-di-Mundo.pdf'), width: '794px', height: '1123px', printBackground: true });
  if (process.argv[2]) {
    const s = await page.$$('.p');
    for (let i = 0; i < s.length; i++) await s[i].screenshot({ path: `${process.argv[2]}/p${String(i + 1).padStart(2, '0')}.png` });
  }
  await browser.close();
})();
