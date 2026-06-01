import type { Lens } from './types';
import { LENS_META } from './types';

// Optional layer. The deterministic engine always runs first and is the source
// of truth. The LLM only polishes wording in the brand voice. BYO-key: the key
// stays in the browser and is sent straight to the provider, never to us.
//
// The editorial intent lives in the versioned prompts under /prompts. We inline
// them here so the static build has no fetch dependency, and keep them in sync
// by hand (they are short and reviewed together).

export type Provider = 'anthropic';

export interface PolishOptions {
  provider: Provider;
  apiKey: string;
  model?: string;
}

const BRAND_SYSTEM = [
  'Sos un editor de marca. Reescribis un changelog de auditoria SEO/web sin inventar hechos.',
  'Voz: espanol rioplatense suave, voseo, calido y directo. Frases cortas con punch.',
  'Demostras antes de declarar. Tesis al frente.',
  'PROHIBIDO: guiones largos (em-dash), slang sobrecargado, relleno tipo "en resumen", emojis decorativos.',
  'Mantene exactamente la estructura markdown (titulos, severidades, items). Solo puli la redaccion del campo Impacto.',
  'No agregues hallazgos ni cambies severidades. No traduzcas a otro idioma.',
].join(' ');

function lensFraming(lens: Lens): string {
  const meta = LENS_META[lens];
  switch (lens) {
    case 'tecnico':
      return 'Lente Tecnico: causa y arreglo concreto. Hablale a quien toca el codigo.';
    case 'cmo':
      return 'Lente CMO: marca, trafico y conversion. Hablale a quien cuida la audiencia.';
    case 'cfo':
      return 'Lente CFO: plata, riesgo y retorno. Hablale a quien firma el presupuesto.';
    default:
      return meta.tagline;
  }
}

// Polish one already-rendered lens markdown. Returns polished markdown, or
// throws with a readable message the UI can show.
export async function polishLens(
  lens: Lens,
  markdown: string,
  opts: PolishOptions
): Promise<string> {
  if (opts.provider !== 'anthropic') {
    throw new Error(`Proveedor no soportado: ${opts.provider}`);
  }
  const model = opts.model ?? 'claude-sonnet-4-6';
  const userPrompt = [
    lensFraming(lens),
    '',
    'Reescribi el campo "Impacto" de cada item con la voz de marca, sin tocar la estructura ni los hechos.',
    'Devolve SOLO el markdown final, sin comentarios.',
    '',
    '---',
    markdown,
  ].join('\n');

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': opts.apiKey,
      'anthropic-version': '2023-06-01',
      // Required for calling the API straight from a browser.
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model,
      max_tokens: 4096,
      system: BRAND_SYSTEM,
      messages: [{ role: 'user', content: userPrompt }],
    }),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`API ${res.status}: ${body.slice(0, 200)}`);
  }
  const data = (await res.json()) as { content?: Array<{ type: string; text?: string }> };
  const text = (data.content ?? [])
    .filter((b) => b.type === 'text')
    .map((b) => b.text ?? '')
    .join('')
    .trim();
  if (!text) throw new Error('La API no devolvio texto.');
  return text;
}
