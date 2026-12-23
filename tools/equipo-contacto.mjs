// Genera about.html (Quiénes somos) y contacto.html con las secciones de equipo, método y contacto de index.html.
// No tienen textos propios: si cambia la portada, cambian con ella. Los títulos traducidos están en js/lang.js.
// «about» y «contact» van en la dirección porque es lo que buscan los agentes de IA y sus escáneres (23-12-2026).
// Uso: node tools/equipo-contacto.mjs   (lo ejecuta publicar.mjs)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://benamar.es/';
const src = fs.readFileSync(path.join(RAIZ, 'index.html'), 'utf8').replace(/\r\n/g, '\n');
const head = src.slice(0, src.indexOf('<main id="main">'));
const foot = src.slice(src.indexOf('  </main>')).replace(/<p class="ftr__credits">.*<\/p>\n?/, '');
const seccion = (id) => {
  const m = src.match(new RegExp(`    <section class="[^"]*" id="${id}"[\\s\\S]*?\\n    </section>\\n`));
  if (!m) throw new Error('No encuentro la sección #' + id + ' en index.html');
  return m[0];
};
// El título de la primera sección pasa a ser el h1 de la página
const conH1 = (html) => html.replace(/<h2( id="[^"]*" class="t-hand")>([\s\S]*?)<\/h2>/, '<h1$1>$2</h1>');

const PAGINAS = [
  { file: 'about.html', key: 'about', tipo: 'AboutPage', ids: ['equipo', 'metodo'],
    title: 'Quiénes somos: Mario y Sami · BENAMAR',
    desc: 'BENAMAR es la agencia de marketing digital de Mario y Sami, dos socios con base en Barcelona. Conozca al equipo y cómo trabajamos.' },
  { file: 'contacto.html', key: 'contacto', tipo: 'ContactPage', ids: ['contacto'],
    title: 'Contacto y propuestas · BENAMAR',
    desc: 'Contacte con BENAMAR por WhatsApp, teléfono, email o formulario. Le respondemos en menos de 24 horas con una propuesta concreta.' },
];

for (const p of PAGINAS) {
  const url = SITE + p.file;
  // Las secciones que están en la propia página se quedan como ancla; las demás llevan a la portada
  const enlaces = (s) => s.replace(/href="#(top|servicios|mundos|metodo|equipo|opiniones|contacto)"/g, (m, id) => {
    if (p.ids.includes(id)) return m;
    if (id === 'top') return 'href="./"';
    return id === 'contacto' ? 'href="contacto.html"' : `href="./#${id}"`;
  });
  const ld = { '@context': 'https://schema.org', '@type': p.tipo, name: p.title, url, about: { '@id': SITE + '#organization' } };
  const h = head
    .replace('<html lang="es">', `<html lang="es" data-title-key="tl_${p.key}" data-desc-key="dl_${p.key}">`)
    .replace(/<title>[^<]*<\/title>/, `<title>${p.title}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${p.desc}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${p.title}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${p.desc}`)
    .replace(/  <link rel="preload" as="image"[^\n]*\n/g, '')
    .replace(/  <script type="application\/ld\+json">[\s\S]*?<\/script>\n/, `  <script type="application/ld+json">\n  ${JSON.stringify(ld)}\n  </script>\n`)
    .replace(/<!--\n  BENAMAR · rebranding[\s\S]*?-->\n/, `<!-- Generada con tools/equipo-contacto.mjs a partir de index.html. No editar a mano. -->\n`);
  const cuerpo = p.ids.map((id, i) => (i ? seccion(id) : conH1(seccion(id)).replace(/ loading="lazy"/g, ''))).join('\n');
  const html = enlaces(h + `<main id="main" class="pagina-sola">\n\n${cuerpo}\n` + foot);
  fs.writeFileSync(path.join(RAIZ, p.file), html.replace(/\n/g, '\r\n'));
  console.log('Escrita', p.file);
}
