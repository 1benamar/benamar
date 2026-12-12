// Minifica style.css de forma conservadora para la copia publicada (no toca el original del proyecto).
//   node tools/minificar-css.mjs <origen.css> <destino.css>
// Quita comentarios, sangrías, saltos de línea y espacios junto a { } ; , y >. El texto entre comillas se copia
// tal cual y los dos puntos no se tocan (en selectores «a :hover» y «a:hover» no son lo mismo).
import fs from 'node:fs';

const compacta = (s) => s
  .replace(/\/\*[\s\S]*?\*\//g, ' ')
  .replace(/\s+/g, ' ')
  .replace(/ ?([{};,>]) ?/g, '$1')
  .replace(/;}/g, '}');

export function minificar(css) {
  // Se separa en trozos: cadenas entre comillas (intactas) y el resto (compactado).
  const partes = [];
  let resto = '';
  for (let i = 0; i < css.length; i++) {
    const c = css[i];
    if (c === '/' && css[i + 1] === '*') { const fin = css.indexOf('*/', i + 2); const j = fin < 0 ? css.length : fin + 2; resto += ' '; i = j - 1; continue; }
    if (c === '"' || c === "'") {
      let j = i + 1;
      while (j < css.length && css[j] !== c) { if (css[j] === '\\') j++; j++; }
      partes.push(compacta(resto), css.slice(i, j + 1)); resto = ''; i = j; continue;
    }
    resto += c;
  }
  partes.push(compacta(resto));
  return partes.join('').trim() + '\n';
}

if (process.argv[2]) {
  const src = fs.readFileSync(process.argv[2], 'utf8');
  const min = minificar(src);
  fs.writeFileSync(process.argv[3] || process.argv[2], min);
  console.log(`style.css ${(src.length / 1024).toFixed(0)}KB → ${(min.length / 1024).toFixed(0)}KB`);
}
