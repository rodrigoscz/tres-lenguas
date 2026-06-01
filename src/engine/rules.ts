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
        'Hay scripts que se ejecutan antes de pintar la pagina. El navegador frena el render hasta resolverlos. Difiere o carga async lo no critico y movelo fuera del head.',
      cmo: 'La pagina tarda en aparecer. En ese hueco la gente rebota antes de ver tu marca. Cada decima de segundo de mas te cuesta visitas que ya tenias ganadas.',
      cfo: 'Mas tiempo de carga es menos conversion sobre el mismo trafico pago y organico. Es ingreso que ya pagaste para atraer y se pierde en la puerta.',
    },
  },
  'slow-lcp': {
    label: 'LCP lento (carga visible)',
    aliases: ['lcp', 'largest-contentful-paint', 'core-web-vitals', 'cwv', 'slow-load'],
    phrases: {
      tecnico:
        'El elemento principal tarda en pintarse por encima del umbral de Core Web Vitals. Optimiza imagen hero, prioriza el recurso critico y revisa el servidor.',
      cmo: 'La primera impresion llega tarde. El usuario ya formo opinion (mala) antes de que cargue tu propuesta. La marca arranca el partido perdiendo.',
      cfo: 'Google penaliza la experiencia y baja tu alcance organico. Menos visibilidad gratis significa que para vender lo mismo tenes que pagar mas en ads.',
    },
  },
  'missing-meta-description': {
    label: 'Falta meta description',
    aliases: ['meta-description', 'no-meta-description', 'missing-description'],
    phrases: {
      tecnico:
        'La pagina no declara meta description. El buscador arma el snippet solo, sin control editorial. Defini una description unica por URL.',
      cmo: 'En el resultado de Google sale un texto armado por la maquina, no tu mensaje. Perdes el cartel mejor ubicado para convencer al que todavia no entro.',
      cfo: 'Un snippet flojo baja el porcentaje de clicks sobre posiciones que ya ganaste. Es trafico calificado dejado sobre la mesa sin costo de recuperarlo.',
    },
  },
  'missing-alt-text': {
    label: 'Imagenes sin texto alternativo',
    aliases: ['alt-text', 'missing-alt', 'no-alt', 'image-alt'],
    phrases: {
      tecnico:
        'Hay imagenes sin atributo alt. Rompe accesibilidad y le quita contexto al indexador. Agrega alt descriptivo y vacio en las decorativas.',
      cmo: 'Quien usa lector de pantalla no entiende tus imagenes y Google Imagenes no las muestra. Cerras la puerta a una audiencia y a un canal de descubrimiento.',
      cfo: 'Accesibilidad incompleta es riesgo legal en varios mercados y mercado perdido. Resolverlo es barato hoy y caro cuando llega como reclamo.',
    },
  },
  'broken-links': {
    label: 'Enlaces rotos (404)',
    aliases: ['404', 'broken-link', 'dead-links', 'not-found'],
    phrases: {
      tecnico:
        'Hay enlaces que devuelven 404. Desperdician presupuesto de rastreo y cortan la navegacion. Corrige el destino o pon un redirect 301.',
      cmo: 'El usuario hace click esperando algo y choca contra una pared. Esa frustracion se la lleva puesta tu marca, no el enlace roto.',
      cfo: 'Cada link roto en un camino de compra es una venta abortada a mitad de embudo. Es el costo de adquisicion ya gastado tirado a la basura.',
    },
  },
  'no-https': {
    label: 'Sin HTTPS o contenido mixto',
    aliases: ['mixed-content', 'http', 'insecure', 'no-ssl', 'ssl'],
    phrases: {
      tecnico:
        'La pagina sirve recursos por HTTP o no fuerza HTTPS. El navegador marca inseguro y bloquea contenido mixto. Migra todo a HTTPS y arregla referencias.',
      cmo: 'El cartelito de "no seguro" aparece justo cuando pedis confianza. Nadie deja su mail ni su tarjeta en un sitio que el navegador desaconseja.',
      cfo: 'Sin HTTPS no hay checkout confiable ni cumplimiento de pasarelas de pago. Es facturacion bloqueada por una configuracion que se arregla una vez.',
    },
  },
  'duplicate-content': {
    label: 'Contenido duplicado',
    aliases: ['duplicate', 'duplicated-content', 'thin-duplicate'],
    phrases: {
      tecnico:
        'Varias URLs sirven el mismo contenido sin canonical. El buscador reparte autoridad entre copias. Define canonical y consolida versiones.',
      cmo: 'Tu propio contenido compite contra si mismo. Ninguna version gana fuerza, asi que tu mejor pagina nunca llega a donde deberia estar.',
      cfo: 'Autoridad diluida es ranking mas bajo sobre keywords que mueven plata. Trabajas el doble para capturar la mitad del trafico que merecias.',
    },
  },
  'missing-structured-data': {
    label: 'Falta datos estructurados (schema)',
    aliases: ['structured-data', 'schema', 'no-schema', 'rich-results', 'json-ld'],
    phrases: {
      tecnico:
        'La pagina no expone schema.org. Pierde elegibilidad para resultados enriquecidos. Agrega JSON-LD segun el tipo de contenido y valida.',
      cmo: 'Tu competencia sale con estrellas, precios y FAQ en el buscador. Vos sales en gris. En la misma pantalla, el ojo va al que se ve mejor.',
      cfo: 'Resultados enriquecidos suben el click sin subir el gasto en medios. Es mas trafico cualificado por el mismo presupuesto ya invertido en contenido.',
    },
  },
  'unoptimized-images': {
    label: 'Imagenes pesadas sin optimizar',
    aliases: ['large-images', 'heavy-images', 'image-weight', 'unoptimized'],
    phrases: {
      tecnico:
        'Las imagenes pesan de mas y no usan formatos modernos. Inflan la carga en movil. Convierte a WebP/AVIF, redimensiona y usa lazy load.',
      cmo: 'En el celular y con datos moviles, la pagina se arrastra. La mayoria de tu audiencia esta ahi, y ahi es donde mas rapido te abandonan.',
      cfo: 'Mas megas por visita es mas costo de servidor y CDN, y menos conversion movil. Optimizar baja gasto de infra y sube ingreso a la vez.',
    },
  },
  'no-sitemap': {
    label: 'Falta sitemap.xml',
    aliases: ['sitemap', 'missing-sitemap'],
    phrases: {
      tecnico:
        'No hay sitemap declarado en robots ni en Search Console. El rastreo queda librado a los enlaces internos. Genera sitemap.xml y enviarlo.',
      cmo: 'Hay paginas tuyas que el buscador todavia no encontro. Contenido que produjiste y nadie ve, porque el mapa para llegar no existe.',
      cfo: 'Indexacion lenta es retorno tardio sobre el contenido ya pagado. La inversion en producir paginas tarda meses de mas en empezar a rendir.',
    },
  },
  'thin-content': {
    label: 'Contenido pobre o escaso',
    aliases: ['thin', 'low-content', 'poor-content'],
    phrases: {
      tecnico:
        'La pagina tiene poco contenido util para la intencion de busqueda. Compite floja. Amplia con informacion relevante y entidades del tema.',
      cmo: 'Llega gente con una pregunta y no encuentra la respuesta. Se va a la competencia que si la dio, y de paso aprende a confiar en ella.',
      cfo: 'Trafico que entra y se va sin convertir es presupuesto de captacion sin retorno. Llenar el vacio de contenido recupera ventas que ya tocaban la puerta.',
    },
  },
  'missing-canonical': {
    label: 'Falta etiqueta canonical',
    aliases: ['canonical', 'no-canonical'],
    phrases: {
      tecnico:
        'Paginas con parametros o variantes no declaran canonical. El indice se ensucia. Apunta cada variante a su URL preferida.',
      cmo: 'El buscador no sabe cual es tu pagina oficial, asi que muestra cualquiera. Pierdes el control de que cara de tu marca aparece primero.',
      cfo: 'Senales repartidas son posiciones mas debiles en terminos que venden. Es cuota de mercado regalada por una etiqueta que cuesta minutos.',
    },
  },
  'crawl-blocked': {
    label: 'Rastreo bloqueado (robots)',
    aliases: ['robots', 'noindex', 'blocked', 'crawl-block', 'disallow'],
    phrases: {
      tecnico:
        'Robots.txt o un meta noindex bloquea paginas que deberian indexarse. Revisa reglas y quita los bloqueos sobre contenido publico.',
      cmo: 'Le dijiste a Google que no muestre tu propia pagina. Existe, esta lista, y nadie la ve porque la escondiste sin querer.',
      cfo: 'Una pagina bloqueada es un canal de ventas apagado. El producto esta, la demanda esta, y la facturacion no entra por un archivo de texto.',
    },
  },
  'mobile-unfriendly': {
    label: 'No adaptada a movil',
    aliases: ['mobile', 'not-mobile-friendly', 'responsive', 'mobile-usability'],
    phrases: {
      tecnico:
        'El layout no responde bien en pantallas chicas: viewport, tap targets o desbordes. Aplica diseno responsive y testea en dispositivos reales.',
      cmo: 'La mayoria entra desde el celular y se encuentra con una pagina incomoda. La primera impresion de tu marca es "esto no fue hecho para mi".',
      cfo: 'Google indexa con criterio mobile-first: si fallas ahi, caes en todo. Y el grueso de las ventas online pasa por el telefono que estas dejando afuera.',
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
      return `${what}. Revisa la causa tecnica y planifica la correccion segun prioridad.`;
    case 'cmo':
      return `${what}. Impacta como te ve y te encuentra tu audiencia: revisa el efecto en trafico y percepcion de marca.`;
    case 'cfo':
      return `${what}. Todo lo que degrada el sitio toca el retorno: estima el costo de no resolverlo frente al de hacerlo.`;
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
