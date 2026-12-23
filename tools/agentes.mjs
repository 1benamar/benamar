// Archivos para agentes de IA (04-12-2026), a partir del aviso de Hostinger:
// robots.txt con Content-Signal, llms.txt con las páginas clave e index.md (portada en Markdown).
// Solo textos que ya están en la web. Lo llama publicar.mjs y escribe en dist/.
import fs from 'node:fs';
import path from 'node:path';

export function agentes(DIST) {
  const S = 'https://benamar.es';
  fs.writeFileSync(path.join(DIST, 'robots.txt'), `# Uso del contenido: buscadores y respuestas de IA sí; entrenar modelos de IA, no.
User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /
Disallow: /tools/

Sitemap: ${S}/sitemap.xml
`);

  const servicios = [
    ['Diseño web', '/diseno-web-barcelona.html', 'Su web corporativa, diseñada y programada desde cero: rápida en el móvil y a su nombre. Publicada en 1–2 semanas.'],
    ['Landing pages', '/landing-pages-barcelona.html', 'Una sola página con un objetivo: que el visitante pida, reserve o compre. Publicada en un plazo de un día a una semana.'],
    ['Gestión de redes sociales', '/gestion-redes-sociales-barcelona.html', 'Estrategia, contenido, publicación y comunidad, con un calendario que usted aprueba. Mes a mes, sin permanencia.'],
    ['Posicionamiento en Google (SEO)', '/posicionamiento-seo-barcelona.html', 'SEO técnico, de contenido y local para aparecer cuando le buscan, sin pagar por clic. 1–3 meses para búsquedas con competencia.'],
  ];
  const articulos = [
    ['Cuánto tarda en posicionarse una web en Google', '/articulos/cuanto-tarda-el-seo-en-dar-resultados.html'],
    ['Landing page o web corporativa: cuál necesita su negocio', '/articulos/landing-page-o-web-corporativa.html'],
    ['Por qué las redes de su negocio se quedan paradas', '/articulos/por-que-las-redes-de-su-negocio-se-quedan-paradas.html'],
    ['Qué debe tener la web de una empresa para traer clientes', '/articulos/que-debe-tener-la-web-de-una-empresa.html'],
  ];
  const l = (t, u, d) => `- [${t}](${S}${u})${d ? ': ' + d : ''}`;
  fs.writeFileSync(path.join(DIST, 'llms.txt'), `# BENAMAR

> Agencia de marketing digital con base en Barcelona: diseño web, landing pages, redes sociales y posicionamiento en Google para negocios de España, Marruecos y Rumanía. Precio cerrado antes de empezar, sin permanencia y siempre la misma persona al otro lado.

Equipo: Mario y Sami, los dos socios. Idiomas de trabajo: español, catalán, inglés, francés, árabe y rumano.
Contacto: contact@benamar.es · WhatsApp y teléfono +34 613 44 12 39 · todos los días de 8:00 a 21:00 (hora de España). Respuesta en menos de 24 horas.

## Servicios
${servicios.map(([t, u, d]) => l(t, u, d)).join('\n')}

## Países
${l('España', '/espana.html', 'base en Barcelona y reuniones en persona')}
${l('Marruecos', '/marruecos.html', 'webs en francés, árabe, español e inglés')}
${l('Rumanía', '/rumania.html', 'atención en rumano')}

## Artículos
${articulos.map(([t, u]) => l(t, u)).join('\n')}

## Contacto y legal
${l('Contacto (formulario)', '/contacto.html')}
${l('Quiénes somos', '/about.html')}
${l('Aviso legal', '/aviso-legal.html')}
${l('Política de privacidad', '/privacidad.html')}

## Otros idiomas
${l('Català', '/ca/')}
${l('English', '/en/')}
${l('Français', '/fr/')}
${l('Română', '/ro/')}

## Optional
${l('Portada en Markdown', '/index.md')}
${l('Sitemap', '/sitemap.xml')}
`);

  fs.writeFileSync(path.join(DIST, 'index.md'), `# BENAMAR · Agencia de marketing digital en Barcelona

De la estrategia al resultado. Diseño web, landing pages, redes sociales y posicionamiento en Google para negocios que quieren crecer. Usted trata siempre con quien lleva su proyecto.

Trabajamos para negocios de España, Marruecos y Rumanía. Precio cerrado antes de empezar y sin permanencia.

## Servicios
${servicios.map(([t, u, d]) => `### [${t}](${S}${u})\n${d}`).join('\n\n')}

## Cómo trabajamos
1. **Conversación inicial.** Entendemos el negocio, a quién se dirige y qué tiene que conseguir. Sin cuestionarios automáticos.
2. **Propuesta cerrada.** Presupuesto y plazo por escrito antes de empezar, con el alcance detallado.
3. **Diseño y desarrollo.** Revisa el avance en cada fase y pide cambios antes de que sigamos.
4. **Publicación y seguimiento.** Publicamos con el dominio y el correo configurados, y medimos qué hacen las visitas.

## Quién lleva su proyecto
Detrás de BENAMAR hay una historia, una idea y dos personas: Mario y Sami, socios que llevan todos los servicios. Idiomas: español, catalán, inglés, francés, árabe y rumano.

## Países
- [España](${S}/espana.html): base en Barcelona y reuniones en persona en Barcelona y alrededores.
- [Marruecos](${S}/marruecos.html): webs en francés, árabe, español e inglés.
- [Rumanía](${S}/rumania.html): atención en rumano.

## Contacto
- Email: contact@benamar.es
- WhatsApp y teléfono: +34 613 44 12 39
- Horario: todos los días, de 8:00 a 21:00 (hora de España). Respondemos en menos de 24 horas.
- Formulario: ${S}/contacto.html

[Aviso legal](${S}/aviso-legal.html) · [Privacidad](${S}/privacidad.html)
`);
}
