// Generates public/og-image.png (1200×630) for social sharing previews. Run: node scripts/make-og.mjs
import sharp from 'sharp';
import fs from 'node:fs';
const pattern = fs.readFileSync(new URL('../src/assets/patterns/khatam.svg', import.meta.url), 'utf8')
  .replace(/<svg[^>]*>|<\/svg>/g, '').replace('stroke="#000"', 'stroke="#B9A779"');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs><pattern id="p" width="120" height="120" patternUnits="userSpaceOnUse"><g transform="scale(1.25)">${pattern}</g></pattern>
  <linearGradient id="f" x1="1" x2="0"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#002623"/></linearGradient></defs>
  <rect width="1200" height="630" fill="#002623"/>
  <rect width="1200" height="630" fill="url(#p)" opacity="0.16"/>
  <rect width="1200" height="630" fill="url(#f)"/>
  <rect y="0" width="1200" height="8" fill="#B9A779"/>
  <rect x="1088" y="190" width="5" height="200" rx="2" fill="#B9A779"/>
  <rect x="1084" y="284" width="13" height="13" fill="#B9A779" transform="rotate(45 1090.5 290.5)"/>
  <text x="1050" y="275" text-anchor="start" direction="rtl" font-family="Segoe UI, Tahoma, Arial" font-weight="700" font-size="76" fill="#F2EFE6">مجلس مدينة كفرنبل</text>
  <text x="1050" y="345" text-anchor="end" font-family="Segoe UI, Arial" font-weight="600" font-size="30" letter-spacing="6" fill="#CBBD9B">KAFRANBEL CITY COUNCIL</text>
  <text x="1050" y="470" text-anchor="start" direction="rtl" font-family="Segoe UI, Tahoma, Arial" font-size="30" fill="#F2EFE6" opacity="0.8">نموذج أولي مقترح للبوابة الرقمية — بانتظار موافقة المجلس</text>
</svg>`;
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(new URL('../public/og-image.png', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
console.log('og-image.png written');
