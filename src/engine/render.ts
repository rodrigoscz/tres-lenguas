import type { AuditFinding, Lens, Severity, TranslatedItem } from './types';
import { LENS_META, SEVERITY_LABEL } from './types';
import { translateAll } from './translate';
import { RULESET_VERSION } from './rules';

const SEVERITIES: Severity[] = ['critica', 'alta', 'media', 'baja'];

// Render one lens as a changelog-style markdown document.
export function renderLens(findings: AuditFinding[], lens: Lens): string {
  const meta = LENS_META[lens];
  const items = translateAll(findings, lens);

  const lines: string[] = [];
  lines.push(`# Audit traducido · Lente ${meta.label}`);
  lines.push('');
  lines.push(`> ${meta.tagline}. Los mismos hechos, contados en tu idioma.`);
  lines.push('');

  const counts = countBySeverity(items);
  lines.push(
    `**Resumen:** ${items.length} hallazgos · ` +
      SEVERITIES.filter((s) => counts[s] > 0)
        .map((s) => `${counts[s]} ${SEVERITY_LABEL[s].toLowerCase()}`)
        .join(' · ')
  );
  lines.push('');

  for (const sev of SEVERITIES) {
    const group = items.filter((it) => it.finding.severidad === sev);
    if (group.length === 0) continue;
    lines.push(`## ${SEVERITY_LABEL[sev]}`);
    lines.push('');
    for (const it of group) {
      lines.push(renderItem(it));
    }
    lines.push('');
  }

  lines.push('---');
  lines.push(`*Generado con tres-lenguas · ruleset ${RULESET_VERSION}*`);
  lines.push('');
  return lines.join('\n');
}

function renderItem(it: TranslatedItem): string {
  const { finding } = it;
  const head = `### ${it.ruleLabel}`;
  const factLine = `- **Hallazgo:** ${finding.hallazgo}`;
  const detailLine = finding.detalle ? `\n- **Detalle:** ${finding.detalle}` : '';
  const urlLine = finding.url ? `\n- **URL:** ${finding.url}` : '';
  const impactLine = `\n- **Impacto:** ${it.text}`;
  return `${head}\n${factLine}${detailLine}${urlLine}${impactLine}\n`;
}

function countBySeverity(items: TranslatedItem[]): Record<Severity, number> {
  const counts: Record<Severity, number> = { critica: 0, alta: 0, media: 0, baja: 0 };
  for (const it of items) counts[it.finding.severidad]++;
  return counts;
}

// All three lenses in one document, for a single download.
export function renderAll(findings: AuditFinding[]): string {
  const lenses: Lens[] = ['tecnico', 'cmo', 'cfo'];
  return lenses
    .map((l) => renderLens(findings, l))
    .join('\n\n');
}
