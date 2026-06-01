import type { AuditFinding, Lens, TranslatedItem } from './types';
import { SEVERITY_ORDER } from './types';
import { translateFinding } from './rules';

// Translate the whole audit into one lens, sorted by severity.
export function translateAll(findings: AuditFinding[], lens: Lens): TranslatedItem[] {
  return findings
    .map((finding) => {
      const { text, ruleLabel, matched } = translateFinding(finding, lens);
      return { finding, text, ruleLabel, matched };
    })
    .sort(
      (a, b) =>
        SEVERITY_ORDER[a.finding.severidad] - SEVERITY_ORDER[b.finding.severidad]
    );
}

export interface Coverage {
  total: number;
  matched: number;
  generic: number;
}

export function coverage(findings: AuditFinding[]): Coverage {
  let matched = 0;
  for (const f of findings) {
    if (translateFinding(f, 'tecnico').matched) matched++;
  }
  return { total: findings.length, matched, generic: findings.length - matched };
}
