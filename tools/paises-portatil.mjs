// Añadidos de las páginas de país hechos desde el portátil directamente en la web publicada (diciembre 2026):
// rótulo «Marketing digital en …» sobre el nombre del país, sección de información del país, título de pestaña
// y datos estructurados Service + BreadcrumbList. Los textos viven en tools/paises-portatil.json.
//   node tools/paises-portatil.mjs extraer <carpeta-publicada>   → vuelve a leer los bloques de una copia de la web
//   aplicar(carpeta)                                             → los mete en las páginas generadas (lo llama publicar.mjs)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATOS = path.join(RAIZ, 'tools', 'paises-portatil.json');
const PAISES = ['espana.html', 'marruecos.html', 'rumania.html'];
const IDIOMAS = { es: '', ca: 'ca/', en: 'en/', fr: 'fr/', ro: 'ro/' };

function extraer(dir) {
  const out = {};
  for (const [l, pre] of Object.entries(IDIOMAS)) {
    for (const f of PAISES) {
      const t = fs.readFileSync(path.join(dir, pre + f), 'utf8').replace(/\r\n/g, '\n');
      out[l + '/' + f] = {
        title: t.match(/<title>([^<]*)<\/title>/)[1],
        ld: t.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1],
        kicker: t.match(/<span class="pais-kicker"[^>]*>([^<]*)<\/span>/)[1],
        about: t.match(/ *<section class="srv-sec srv-about pais-about"[\s\S]*?<\/section>\n/)[0],
      };
    }
  }
  fs.writeFileSync(DATOS, JSON.stringify(out, null, 2) + '\n');
  console.log('Guardados', Object.keys(out).length, 'bloques en', DATOS);
}

const KICKER = 'style="display:block;font-size:.3em;line-height:1.2;letter-spacing:-0.01em;margin-bottom:.3em"';

export function aplicar(dir, soloEs = false) {
  const datos = JSON.parse(fs.readFileSync(DATOS, 'utf8'));
  for (const [l, pre] of Object.entries(IDIOMAS)) {
    if (soloEs && l !== 'es') continue;
    for (const f of PAISES) {
      const file = path.join(dir, pre + f);
      if (!fs.existsSync(file)) continue;
      const d = datos[l + '/' + f];
      let t = fs.readFileSync(file, 'utf8');
      const nl = t.includes('\r\n') ? '\r\n' : '\n';
      t = t.replace(/\r\n/g, '\n');
      if (t.includes('pais-about')) continue;
      t = t
        .replace(/<title>[^<]*<\/title>/, () => `<title>${d.title}</title>`)
        .replace(/<meta property="og:title" content="[^"]*">/, () => `<meta property="og:title" content="${d.title}">`)
        .replace(/(  <script>document\.documentElement\.classList\.add\('js'\)<\/script>\n)/, (m) => m + `  <script type="application/ld+json">${d.ld}</script>\n`)
        .replace(/(<h1 id="pais-title"[^>]*>\s*)/, (m) => m + `<span class="pais-kicker" ${KICKER}>${d.kicker}</span>`)
        .replace(/( *)<section class="svc-strip"/, (m, sp) => d.about.replace(/^ */, sp) + '\n' + m);
      fs.writeFileSync(file, t.replace(/\n/g, nl));
    }
  }
}

if (process.argv[2] === 'extraer') extraer(process.argv[3]);
