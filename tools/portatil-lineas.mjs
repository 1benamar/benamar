// Cambios de una sola línea hechos desde el portátil en la web publicada (títulos, H1 de servicios con la ciudad,
// párrafo del contador en la política de privacidad, fecha de actualización…). Se guardan como pares
// «línea generada → línea publicada» en tools/portatil-lineas.json y publicar.mjs los vuelve a aplicar.
//   node tools/portatil-lineas.mjs extraer <carpeta-publicada>   (con dist/ recién generado y sin estos cambios)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(RAIZ, 'dist');
const DATOS = path.join(RAIZ, 'tools', 'portatil-lineas.json');
const IGNORA = /style\.css\?v=|main\.js\?v=|lang\.js\?v=/;
const lineas = (f) => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n').split('\n');

function extraer(vivo) {
  const out = {};
  const recorre = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? recorre(path.join(d, e.name)) : [path.join(d, e.name)]);
  for (const f of recorre(DIST).filter((x) => x.endsWith('.html') && !/[\\/](articulos|articles)[\\/]/.test(x))) {
    const rel = path.relative(DIST, f).replace(/\\/g, '/');
    const v = path.join(vivo, rel);
    if (!fs.existsSync(v)) continue;
    const a = lineas(f), b = lineas(v);
    if (a.length !== b.length) { console.log('Distinto número de líneas, se salta:', rel); continue; }
    const pares = [];
    a.forEach((l, i) => { if (l !== b[i] && !IGNORA.test(l)) pares.push([l.trim(), b[i].trim()]); });
    if (pares.length) out[rel] = pares;
  }
  fs.writeFileSync(DATOS, JSON.stringify(out, null, 2) + '\n');
  console.log('Páginas con cambios:', Object.keys(out).length);
}

export function aplicar(dir, soloEs = false) {
  if (!fs.existsSync(DATOS)) return;
  const datos = JSON.parse(fs.readFileSync(DATOS, 'utf8'));
  for (const [rel, pares] of Object.entries(datos)) {
    if (soloEs && rel.includes('/')) continue;
    const f = path.join(dir, rel);
    if (!fs.existsSync(f)) continue;
    let t = fs.readFileSync(f, 'utf8');
    for (const [de, a] of pares) {
      if (t.includes(a)) continue;
      if (t.includes(de)) t = t.split(de).join(a);
      else if (dir === DIST) console.log('Aviso: no encuentro la línea a cambiar en', rel, '→', de.slice(0, 80));
    }
    fs.writeFileSync(f, t);
  }
}

if (process.argv[2] === 'extraer') extraer(process.argv[3]);
