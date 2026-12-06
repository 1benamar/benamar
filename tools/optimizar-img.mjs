// Recomprime las fotos .webp demasiado pesadas para su tamaño y crea los anchos intermedios que faltan.
//   node tools/optimizar-img.mjs          → solo informa
//   node tools/optimizar-img.mjs aplicar  → reescribe las que bajan al menos un 20 % (calidad 78, sin tocar el tamaño)
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire('C:/Users/Usuario/.claude/webs/hotel-prototipo/tools/package.json');
const sharp = require('sharp');
const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const IMG = path.join(RAIZ, 'assets', 'img');
const APLICAR = process.argv[2] === 'aplicar';
const CALIDAD = 78;
const UMBRAL_BPP = 1.4; // bits por píxel por encima de los cuales merece la pena recomprimir una foto

// Anchos intermedios para que los móviles de pantalla densa no se lleven la foto de 1600.
const INTERMEDIOS = [['art-', 1600, 1200]];

let antes = 0, despues = 0, n = 0;
for (const f of fs.readdirSync(IMG).filter((x) => x.endsWith('.webp'))) {
  const p = path.join(IMG, f);
  const buf = fs.readFileSync(p);
  const { width, height } = await sharp(buf).metadata();
  const bpp = (buf.length * 8) / (width * height);
  if (bpp < UMBRAL_BPP) continue;
  const nuevo = await sharp(buf).webp({ quality: CALIDAD, effort: 6, smartSubsample: true }).toBuffer();
  if (nuevo.length > buf.length * 0.8) continue;
  n++; antes += buf.length; despues += nuevo.length;
  console.log(`${f.padEnd(34)} ${width}x${height} ${bpp.toFixed(2)}bpp ${(buf.length / 1024).toFixed(0)}KB → ${(nuevo.length / 1024).toFixed(0)}KB`);
  if (APLICAR) fs.writeFileSync(p, nuevo);
}
console.log(`\n${n} fotos: ${(antes / 1024).toFixed(0)}KB → ${(despues / 1024).toFixed(0)}KB`);

for (const [pre, desde, ancho] of INTERMEDIOS) {
  for (const f of fs.readdirSync(IMG).filter((x) => x.startsWith(pre) && x.endsWith(`-${desde}.webp`))) {
    const dest = path.join(IMG, f.replace(`-${desde}.webp`, `-${ancho}.webp`));
    if (fs.existsSync(dest)) continue;
    const out = await sharp(path.join(IMG, f)).resize({ width: ancho }).webp({ quality: CALIDAD, effort: 6, smartSubsample: true }).toBuffer();
    console.log('nuevo', path.basename(dest), (out.length / 1024).toFixed(0) + 'KB');
    if (APLICAR) fs.writeFileSync(dest, out);
  }
}
