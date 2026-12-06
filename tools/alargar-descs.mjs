// Alarga descripciones meta cortas (páginas legales y de servicio) para que queden entre 120 y 160 caracteres.
// Cada cambio es «texto original → texto nuevo»; si el original no aparece, avisa y no toca nada.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CAMBIOS = {
  'tools/legal.mjs': [
    ["desc: 'Aviso legal de BENAMAR, agencia de marketing digital con base en Barcelona.'", "desc: 'Aviso legal de BENAMAR, agencia de marketing digital con base en Barcelona: datos del titular, condiciones de uso de la web y responsabilidades.'"],
    ["desc: 'Avís legal de BENAMAR, agència de màrqueting digital amb base a Barcelona.'", "desc: 'Avís legal de BENAMAR, agència de màrqueting digital amb base a Barcelona: dades del titular, condicions d’ús del web i responsabilitats.'"],
    ["desc: 'Legal notice of BENAMAR, a digital marketing agency based in Barcelona.'", "desc: 'Legal notice of BENAMAR, a digital marketing agency based in Barcelona: owner details, terms of use of this website and responsibilities.'"],
    ["desc: 'Mentions légales de BENAMAR, agence de marketing digital basée à Barcelone.'", "desc: 'Mentions légales de BENAMAR, agence de marketing digital basée à Barcelone : informations sur le titulaire, conditions d’utilisation du site et responsabilités.'"],
    ["desc: 'Mențiunile legale ale BENAMAR, agenție de marketing digital cu sediul în Barcelona.'", "desc: 'Mențiunile legale ale BENAMAR, agenție de marketing digital cu sediul în Barcelona: datele titularului, condițiile de utilizare a site-ului și responsabilitățile.'"],
    ["desc: 'Comment BENAMAR traite les données que vous nous transmettez via son site.'", "desc: 'Comment BENAMAR traite les données que vous nous transmettez via son site : ce que nous collectons, pour quoi faire, combien de temps nous les gardons et comment exercer vos droits.'"],
    ["desc: 'Cum tratează BENAMAR datele transmise prin site: ce colectăm, în ce scop, cât timp le păstrăm și cum vă exercitați drepturile.'", "desc: 'Cum tratează BENAMAR datele transmise prin site: ce colectăm, în ce scop, cât timp le păstrăm și cum vă puteți exercita drepturile asupra lor.'"],
    ["desc: 'Com tracta BENAMAR les dades que ens facilita al seu web: què recollim, per a què, quant temps les guardem i com exercir els seus drets.'", "desc: 'Com tracta BENAMAR les dades que ens facilita al seu web: què recollim, per a què, quant temps les guardem i com exercir els seus drets sobre elles.'"],
    ["desc: 'How BENAMAR handles the data you share on its website: what we collect, why, how long we keep it and how to exercise your rights.'", "desc: 'How BENAMAR handles the data you share on its website: what we collect, why, how long we keep it and how to exercise your rights over it.'"],
  ],
  'tools/servicios-texto.json': [
    ['"desc": "Custom corporate website design and development in Barcelona. Fast, clear websites built to turn visits into customers."', '"desc": "Custom corporate website design and development in Barcelona: fast, clear sites built to turn visits into customers, with the domain and code in your name."'],
    ['"desc": "Landing page design in Barcelona for Google Ads and social media campaigns. One page, one goal and measured results."', '"desc": "Landing page design in Barcelona for Google Ads and social media campaigns. One page, one clear goal, and results you can measure and improve."'],
    ['"desc": "Social media management for companies in Barcelona: strategy, content, editorial calendar and clear monthly reporting."', '"desc": "Social media management for companies in Barcelona: strategy, content, an editorial calendar you approve and clear monthly reporting. No lock-in."'],
    ['"desc": "SEO in Barcelona: technical audit, content, local search and monthly reporting with qualified traffic targets."', '"desc": "SEO in Barcelona: technical audit, content, local search and monthly reporting with qualified traffic targets. No minimum contract."'],
  ],
  'tools/servicios-texto-ca-ro.json': [
    ['"desc": "Poziționare SEO în Barcelona: audit tehnic, conținut, SEO local și rapoarte lunare cu obiective de trafic calificat."', '"desc": "Poziționare SEO în Barcelona: audit tehnic, conținut, SEO local și rapoarte lunare cu obiective de trafic calificat, fără perioadă minimă de contract."'],
  ],
};

CAMBIOS['js/lang.js'] = CAMBIOS['tools/legal.mjs'];
for (const [rel, pares] of Object.entries(CAMBIOS)) {
  const f = path.join(RAIZ, rel);
  let t = fs.readFileSync(f, 'utf8');
  let n = 0;
  for (const [de, a] of pares) {
    if (t.includes(de)) { t = t.split(de).join(a); n++; }
    else console.log('No encontrado en', rel, '→', de.slice(0, 70));
  }
  fs.writeFileSync(f, t);
  console.log(rel, n, 'de', pares.length);
}
