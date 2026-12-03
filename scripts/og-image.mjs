// Renders public/og.png (1200x630) from an inline SVG. Run with `npm run og`
// after changing the headline or the colours; the PNG is committed.
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0f2a22"/>
  <circle cx="1040" cy="110" r="260" fill="#17a673" opacity="0.18"/>
  <circle cx="1130" cy="560" r="180" fill="#f4c95d" opacity="0.14"/>
  <g font-family="Helvetica, Arial, sans-serif" fill="#ffffff">
    <text x="80" y="130" font-size="38" font-weight="700" fill="#7be0b6">Versalo</text>
    <text x="80" y="300" font-size="84" font-weight="700">Sell in 30 languages</text>
    <text x="80" y="400" font-size="84" font-weight="700">by Friday</text>
    <text x="80" y="500" font-size="34" fill="#cfe5dc">One-click translation for Shopify stores · from $19/month</text>
  </g>
</svg>`;

const out = fileURLToPath(new URL('../public/og.png', import.meta.url));
await sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: true }).toFile(out);
console.log('written', out);
