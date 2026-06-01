// The three lenses. Same facts, three languages.
export type Lens = 'tecnico' | 'cmo' | 'cfo';

export const LENSES: Lens[] = ['tecnico', 'cmo', 'cfo'];

export const LENS_META: Record<Lens, { label: string; tagline: string }> = {
  tecnico: { label: 'Tecnico', tagline: 'Que esta roto y donde' },
  cmo: { label: 'CMO', tagline: 'Marca, trafico y conversion' },
  cfo: { label: 'CFO', tagline: 'Plata, riesgo y retorno' },
};

// Severity drives ordering and how strong the language gets.
export type Severity = 'critica' | 'alta' | 'media' | 'baja';

export const SEVERITY_ORDER: Record<Severity, number> = {
  critica: 0,
  alta: 1,
  media: 2,
  baja: 3,
};

export const SEVERITY_LABEL: Record<Severity, string> = {
  critica: 'Critico',
  alta: 'Alto',
  media: 'Medio',
  baja: 'Bajo',
};

// One finding from a technical audit. `tipo` keys into the rules table;
// unknown tipos fall back to a generic translation.
export interface AuditFinding {
  tipo: string;
  severidad: Severity;
  hallazgo: string;
  detalle?: string;
  url?: string;
}

// A finding already translated into one lens, ready to render.
export interface TranslatedItem {
  finding: AuditFinding;
  ruleLabel: string;
  matched: boolean;
  text: string;
}
