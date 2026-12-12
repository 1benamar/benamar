// Crea anchos que faltaban para fotos concretas (a partir de su versión más grande) y recomprime la portada.
//   node tools/variantes-img.mjs           → solo informa
//   node tools/variantes-img.mjs aplicar   → escribe
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const require = createRequire('C:/Users/Usuario/.claude/webs/hotel-prototipo/tools/package.json');
const sharp = require('sharp');
const IMG = path.join(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), 'assets', 'img');
const APLICAR = process.argv[2] === 'aplicar';
const info = async (f) => { const b = fs.readFileSync(path.join(IMG, f)); const m = await sharp(b).metadata(); return { b, w: m.width, h: m.height, kb: Math.round(b.length / 1024), bpp: (b.length * 8 / (m.width * m.height)).toFixed(2) }; };

// 1. Equipo: versión de 500 px para escritorio con pantalla normal (se ve a 400-520 px)
const src = await info('equipo-atlas-45-1400.webp');
const e500 = await sharp(src.b).resize({ width: 500 }).webp({ quality: 80, effort: 6, smartSubsample: true }).toBuffer();
console.log('equipo-atlas-45-500.webp nuevo', Math.round(e500.length / 1024) + 'KB');
if (APLICAR) fs.writeFileSync(path.join(IMG, 'equipo-atlas-45-500.webp'), e500);

// 2. Portada: informe de compresión a calidad 80 (a 74 se perdía la veta de la madera)
for (const f of ['portada-900.webp', 'portada-1200.webp', 'portada-1600.webp', 'portada-2400.webp']) {
  const i = await info(f);
  const n = await sharp(i.b).webp({ quality: 80, effort: 6, smartSubsample: true }).toBuffer();
  console.log(f, `${i.w}x${i.h} ${i.bpp}bpp ${i.kb}KB → ${Math.round(n.length / 1024)}KB`);
  if (APLICAR && n.length < i.b.length * 0.85) fs.writeFileSync(path.join(IMG, f), n);
}
