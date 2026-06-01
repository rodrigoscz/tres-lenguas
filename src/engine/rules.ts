import type { AuditFinding, Lens } from './types';

// VERSIONED RULESET. The editorial criteria live here, in code, reviewed by a
// human. Each rule maps one audit finding type to its impact in three
// languages. Same fact, three lenses.
//
// Adding a type: give it a label and one phrase per lens. Keep CFO in money and
// risk, CMO in brand, traffic and conversion, Tecnico in cause and fix.
export const RULESET_VERSION = '2026.05.0';

type LensPhrases = Record<Lens, string>;

interface Rule {
  label: string;
  phrases: LensPhrases;
  // Aliases let messy real-world tipos match the same rule.
  aliases?: string[];
}

// Normalize a tipo to a lookup key: lowercase, collapse separators.
export function normalizeTipo(tipo: string): string {
  return tipo
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-');
}

export const RULES: Record<string, Rule> = {
  'render-blocking-js': {
    label: 'JavaScript que bloquea el render',
    aliases: ['render-blocking', 'blocking-js', 'js-bloqueante'],
    phrases: {
      tecnico:
        'Hay scripts que se ejecutan antes de pintar la página. El navegador frena el render hasta resolverlos. Difiere o cargá async lo no crítico y movelo fuera del head.',
      cmo: 'La página tarda en aparecer. En ese hueco la gente rebota antes de ver tu marca. Cada décima de segundo de más te cuesta visitas que ya tenías ganadas.',
      cfo: 'Más tiempo de carga es menos conversión sobre el mismo tráfico pago y orgánico. Es ingreso que ya pagaste para atraer y se pierde en la puerta.',
    },
  },
  'slow-lcp': {
    label: 'LCP lento (carga visible)',
    aliases: ['lcp', 'largest-contentful-paint', 'core-web-vitals', 'cwv', 'slow-load'],
    phrases: {
      tecnico:
        'El elemento principal tarda en pintarse por encima del umbral de Core Web Vitals. Optimizá la imagen hero, priorizá el recurso crítico y revisá el servidor.',
      cmo: 'La primera impresión llega tarde. El usuario ya formó opinión (mala) antes de que cargue tu propuesta. La marca arranca el partido perdiendo.',
      cfo: 'Google penaliza la experiencia y baja tu alcance orgánico. Menos visibilidad gratis significa que para vender lo mismo tenés que pagar más en ads.',
    },
  },
  'missing-meta-description': {
    label: 'Falta meta description',
    aliases: ['meta-description', 'no-meta-description', 'missing-description'],
    phrases: {
      tecnico:
        'La página no declara meta description. El buscador arma el snippet solo, sin control editorial. Definí una description única por URL.',
      cmo: 'En el resultado de Google sale un texto armado por la máquina, no tu mensaje. Perdés el cartel mejor ubicado para convencer al que todavía no entró.',
      cfo: 'Un snippet flojo baja el porcentaje de clicks sobre posiciones que ya ganaste. Es tráfico calificado dejado sobre la mesa sin costo de recuperarlo.',
    },
  },
  'missing-alt-text': {
    label: 'Imagenes sin texto alternativo',
    aliases: ['alt-text', 'missing-alt', 'no-alt', 'image-alt'],
    phrases: {
      tecnico:
        'Hay imágenes sin atributo alt. Rompe accesibilidad y le quita contexto al indexador. Agregá alt descriptivo y vacío en las decorativas.',
      cmo: 'Quien usa lector de pantalla no entiende tus imágenes y Google Imágenes no las muestra. Cerrás la puerta a una audiencia y a un canal de descubrimiento.',
      cfo: 'Accesibilidad incompleta es riesgo legal en varios mercados y mercado perdido. Resolverlo es barato hoy y caro cuando llega como reclamo.',
    },
  },
  'broken-links': {
    label: 'Enlaces rotos (404)',
    aliases: ['404', 'broken-link', 'dead-links', 'not-found'],
    phrases: {
      tecnico:
        'Hay enlaces que devuelven 404. Desperdician presupuesto de rastreo y cortan la navegación. Corregí el destino o poné un redirect 301.',
      cmo: 'El usuario hace click esperando algo y choca contra una pared. Esa frustración se la lleva puesta tu marca, no el enlace roto.',
      cfo: 'Cada link roto en un camino de compra es una venta abortada a mitad de embudo. Es el costo de adquisición ya gastado tirado a la basura.',
    },
  },
  'no-https': {
    label: 'Sin HTTPS o contenido mixto',
    aliases: ['mixed-content', 'http', 'insecure', 'no-ssl', 'ssl'],
    phrases: {
      tecnico:
        'La página sirve recursos por HTTP o no fuerza HTTPS. El navegador marca inseguro y bloquea contenido mixto. Migrá todo a HTTPS y arreglá referencias.',
      cmo: 'El cartelito de "no seguro" aparece justo cuando pedís confianza. Nadie deja su mail ni su tarjeta en un sitio que el navegador desaconseja.',
      cfo: 'Sin HTTPS no hay checkout confiable ni cumplimiento de pasarelas de pago. Es facturación bloqueada por una configuración que se arregla una vez.',
    },
  },
  'duplicate-content': {
    label: 'Contenido duplicado',
    aliases: ['duplicate', 'duplicated-content', 'thin-duplicate'],
    phrases: {
      tecnico:
        'Varias URLs sirven el mismo contenido sin canonical. El buscador reparte autoridad entre copias. Definí canonical y consolidá versiones.',
      cmo: 'Tu propio contenido compite contra sí mismo. Ninguna versión gana fuerza, así que tu mejor página nunca llega a donde debería estar.',
      cfo: 'Autoridad diluida es ranking más bajo sobre keywords que mueven plata. Trabajás el doble para capturar la mitad del tráfico que merecías.',
    },
  },
  'missing-structured-data': {
    label: 'Falta datos estructurados (schema)',
    aliases: ['structured-data', 'schema', 'no-schema', 'rich-results', 'json-ld'],
    phrases: {
      tecnico:
        'La página no expone schema.org. Pierde elegibilidad para resultados enriquecidos. Agregá JSON-LD según el tipo de contenido y validá.',
      cmo: 'Tu competencia sale con estrellas, precios y FAQ en el buscador. Vos salís en gris. En la misma pantalla, el ojo va al que se ve mejor.',
      cfo: 'Resultados enriquecidos suben el click sin subir el gasto en medios. Es más tráfico cualificado por el mismo presupuesto ya invertido en contenido.',
    },
  },
  'unoptimized-images': {
    label: 'Imagenes pesadas sin optimizar',
    aliases: ['large-images', 'heavy-images', 'image-weight', 'unoptimized'],
    phrases: {
      tecnico:
        'Las imágenes pesan de más y no usan formatos modernos. Inflan la carga en móvil. Convertí a WebP/AVIF, redimensioná y usá lazy load.',
      cmo: 'En el celular y con datos móviles, la página se arrastra. La mayoría de tu audiencia está ahí, y ahí es donde más rápido te abandonan.',
      cfo: 'Más megas por visita es más costo de servidor y CDN, y menos conversión móvil. Optimizar baja gasto de infra y sube ingreso a la vez.',
    },
  },
  'no-sitemap': {
    label: 'Falta sitemap.xml',
    aliases: ['sitemap', 'missing-sitemap'],
    phrases: {
      tecnico:
        'No hay sitemap declarado en robots ni en Search Console. El rastreo queda librado a los enlaces internos. Generá sitemap.xml y envialo.',
      cmo: 'Hay páginas tuyas que el buscador todavía no encontró. Contenido que produjiste y nadie ve, porque el mapa para llegar no existe.',
      cfo: 'Indexación lenta es retorno tardío sobre el contenido ya pagado. La inversión en producir páginas tarda meses de más en empezar a rendir.',
    },
  },
  'thin-content': {
    label: 'Contenido pobre o escaso',
    aliases: ['thin', 'low-content', 'poor-content'],
    phrases: {
      tecnico:
        'La página tiene poco contenido útil para la intención de búsqueda. Compite floja. Ampliá con información relevante y entidades del tema.',
      cmo: 'Llega gente con una pregunta y no encuentra la respuesta. Se va a la competencia que sí la dio, y de paso aprende a confiar en ella.',
      cfo: 'Tráfico que entra y se va sin convertir es presupuesto de captación sin retorno. Llenar el vacío de contenido recupera ventas que ya tocaban la puerta.',
    },
  },
  'missing-canonical': {
    label: 'Falta etiqueta canonical',
    aliases: ['canonical', 'no-canonical'],
    phrases: {
      tecnico:
        'Páginas con parámetros o variantes no declaran canonical. El índice se ensucia. Apuntá cada variante a su URL preferida.',
      cmo: 'El buscador no sabe cuál es tu página oficial, así que muestra cualquiera. Perdés el control de qué cara de tu marca aparece primero.',
      cfo: 'Señales repartidas son posiciones más débiles en términos que venden. Es cuota de mercado regalada por una etiqueta que cuesta minutos.',
    },
  },
  'crawl-blocked': {
    label: 'Rastreo bloqueado (robots)',
    aliases: ['robots', 'noindex', 'blocked', 'crawl-block', 'disallow'],
    phrases: {
      tecnico:
        'Robots.txt o un meta noindex bloquea páginas que deberían indexarse. Revisá las reglas y quitá los bloqueos sobre contenido público.',
      cmo: 'Le dijiste a Google que no muestre tu propia página. Existe, está lista, y nadie la ve porque la escondiste sin querer.',
      cfo: 'Una página bloqueada es un canal de ventas apagado. El producto está, la demanda está, y la facturación no entra por un archivo de texto.',
    },
  },
  'mobile-unfriendly': {
    label: 'No adaptada a movil',
    aliases: ['mobile', 'not-mobile-friendly', 'responsive', 'mobile-usability'],
    phrases: {
      tecnico:
        'El layout no responde bien en pantallas chicas: viewport, tap targets o desbordes. Aplicá diseño responsive y testeá en dispositivos reales.',
      cmo: 'La mayoría entra desde el celular y se encuentra con una página incómoda. La primera impresión de tu marca es "esto no fue hecho para mí".',
      cfo: 'Google indexa con criterio mobile-first: si fallás ahí, caés en todo. Y el grueso de las ventas online pasa por el teléfono que estás dejando afuera.',
    },
  },
};

// Build a flat alias index once at module load.
const ALIAS_INDEX: Record<string, string> = (() => {
  const idx: Record<string, string> = {};
  for (const [key, rule] of Object.entries(RULES)) {
    idx[key] = key;
    for (const alias of rule.aliases ?? []) {
      idx[normalizeTipo(alias)] = key;
    }
  }
  return idx;
})();

export function resolveRuleKey(tipo: string): string | null {
  return ALIAS_INDEX[normalizeTipo(tipo)] ?? null;
}

// Generic fallback when a tipo has no rule. Still says something useful per lens.
function genericPhrase(lens: Lens, f: AuditFinding): string {
  const what = f.hallazgo || f.tipo;
  switch (lens) {
    case 'tecnico':
      return `${what}. Revisá la causa técnica y planificá la corrección según prioridad.`;
    case 'cmo':
      return `${what}. Impacta cómo te ve y te encuentra tu audiencia: revisá el efecto en tráfico y percepción de marca.`;
    case 'cfo':
      return `${what}. Todo lo que degrada el sitio toca el retorno: estimá el costo de no resolverlo frente al de hacerlo.`;
  }
}

// Translate one finding into one lens. Returns the phrase and whether a rule matched.
export function translateFinding(
  f: AuditFinding,
  lens: Lens
): { text: string; ruleLabel: string; matched: boolean } {
  const key = resolveRuleKey(f.tipo);
  if (key) {
    const rule = RULES[key]!;
    return { text: rule.phrases[lens], ruleLabel: rule.label, matched: true };
  }
  return { text: genericPhrase(lens, f), ruleLabel: f.tipo, matched: false };
}
