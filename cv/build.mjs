// Renders cv/cv.html to public/Hussein_Dheyaa_CV.pdf (A4, selectable text,
// clickable links). Run with `npm run cv`, then `npm run build`.
import { chromium } from 'playwright';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(pathToFileURL(join(here, 'cv.html')).href, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.pdf({
  path: join(here, '..', 'public', 'Hussein_Dheyaa_CV.pdf'),
  format: 'A4',
  printBackground: true,
  preferCSSPageSize: true,
  tagged: true,
  outline: true,
});
await browser.close();
console.log('cv: public/Hussein_Dheyaa_CV.pdf written');
