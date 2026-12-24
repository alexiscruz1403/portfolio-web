// Regenerates the project screenshots (WebP) and the social images. Run with `pnpm images`.
import { mkdir } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import sharp from 'sharp';

await mkdir('public/projects', { recursive: true });

for (const id of ['ruta', 'tano', 'mesa']) {
  for (const theme of ['light', 'dark']) {
    for (const width of [480, 800, 1280]) {
      await sharp(`design/shared/shots/${id}-${theme}.png`)
        .resize({ width: 1280, height: 800, fit: 'cover', position: 'left top' })
        .resize({ width })
        .webp({ quality: 84 })
        .toFile(`public/projects/${id}-${theme}-${width}.webp`);
    }
  }
}

const social = {
  es: ['Hola, soy Alexis Cruz', 'Problemas reales, decisiones claras y tres sistemas en línea.'],
  en: ["Hi, I'm Alexis Cruz", 'Real problems, clear decisions and three live systems.'],
};
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [locale, [greeting, text]] of Object.entries(social)) {
  await page.setContent(
    `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@400&family=Space+Grotesk:wght@500;600&display=block">
    <body style="margin:0;height:630px;box-sizing:border-box;padding:72px;display:flex;flex-direction:column;background:#fafafa;color:#09090b;font:400 32px Archivo;border-bottom:16px solid #2563eb">
    <div style="font:500 36px 'Space Grotesk';color:#475569">${greeting}</div>
    <div style="font:600 124px/1 'Space Grotesk';letter-spacing:-.04em;margin-top:24px">Full Stack<br>Web Developer</div>
    <div style="margin-top:auto;display:flex;justify-content:space-between;color:#475569"><span>${text}</span></div></body>`,
    { waitUntil: 'networkidle' },
  );
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `public/og-${locale}.png` });
}
await browser.close();
