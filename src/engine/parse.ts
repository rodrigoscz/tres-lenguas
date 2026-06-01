import type { AuditFinding, Severity } from './types';

export interface ParseResult {
  findings: AuditFinding[];
  errors: string[];
}

// Map loose severity spellings (en/es) to the canonical set.
const SEVERITY_ALIASES: Record<string, Severity> = {
  critica: 'critica',
  critico: 'critica',
  critical: 'critica',
  alta: 'alta',
  alto: 'alta',
  high: 'alta',
  media: 'media',
  medio: 'media',
  medium: 'media',
  baja: 'baja',
  bajo: 'baja',
  low: 'baja',
};

function coerceSeverity(raw: unknown): Severity {
  if (typeof raw === 'string') {
    const hit = SEVERITY_ALIASES[raw.trim().toLowerCase()];
    if (hit) return hit;
  }
  // Unknown or missing severity defaults to media so nothing gets dropped.
  return 'media';
}

function asFinding(obj: Record<string, unknown>, errors: string[], where: string): AuditFinding | null {
  const tipo = typeof obj.tipo === 'string' ? obj.tipo.trim() : '';
  const hallazgo = typeof obj.hallazgo === 'string' ? obj.hallazgo.trim() : '';
  if (!tipo && !hallazgo) {
    errors.push(`${where}: sin "tipo" ni "hallazgo", se ignora.`);
    return null;
  }
  return {
    tipo: tipo || hallazgo,
    severidad: coerceSeverity(obj.severidad),
    hallazgo: hallazgo || tipo,
    detalle: typeof obj.detalle === 'string' ? obj.detalle.trim() : undefined,
    url: typeof obj.url === 'string' ? obj.url.trim() : undefined,
  };
}

function parseJson(text: string): ParseResult {
  const errors: string[] = [];
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch (e) {
    return { findings: [], errors: [`JSON invalido: ${(e as Error).message}`] };
  }
  const arr = Array.isArray(data) ? data : [data];
  const findings: AuditFinding[] = [];
  arr.forEach((item, i) => {
    if (item && typeof item === 'object') {
      const f = asFinding(item as Record<string, unknown>, errors, `item ${i + 1}`);
      if (f) findings.push(f);
    } else {
      errors.push(`item ${i + 1}: no es un objeto, se ignora.`);
    }
  });
  return { findings, errors };
}

// Markdown / plain text format, one finding per line:
//   tipo | severidad | hallazgo | detalle | url
// Only tipo is required. Blank lines and lines starting with # are skipped.
// A leading "- " or "* " bullet is allowed.
function parseMarkdown(text: string): ParseResult {
  const errors: string[] = [];
  const findings: AuditFinding[] = [];
  const lines = text.split(/\r?\n/);
  lines.forEach((rawLine, i) => {
    const line = rawLine.replace(/^\s*[-*]\s+/, '').trim();
    if (!line || line.startsWith('#')) return;
    const parts = line.split('|').map((p) => p.trim());
    const [tipo, severidad, hallazgo, detalle, url] = parts;
    if (!tipo) {
      errors.push(`linea ${i + 1}: vacia tras el separador, se ignora.`);
      return;
    }
    findings.push({
      tipo,
      severidad: coerceSeverity(severidad),
      hallazgo: hallazgo || tipo,
      detalle: detalle || undefined,
      url: url || undefined,
    });
  });
  return { findings, errors };
}

// Auto-detect: JSON if it looks like JSON, otherwise the pipe format.
export function parseAudit(text: string): ParseResult {
  const trimmed = text.trim();
  if (!trimmed) return { findings: [], errors: ['Entrada vacia.'] };
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
    return parseJson(trimmed);
  }
  return parseMarkdown(trimmed);
}
