import { ACE_SUMMIT_DAYS, SVS_PREP_DAYS } from '../data/eventPointsData';

export const EVENT_POINTS_STORAGE_KEY = 'resu_as_points_state_v1';
export const EVENT_POINTS_SYNC_EVENT = 'resu:event-points-updated';

export type EventCalcMode = 'as' | 'svs';
export type EventMergeMode = 'add' | 'replace';

export interface SendToEventTarget {
  mode: EventCalcMode;
  day: number;
  /** Etiqueta breve de qué se inyecta (ej. "Luminio + CP", "Kits Míticos") */
  detailEs?: string;
  detailEn?: string;
  detailJa?: string;
  /** Mapa de ruleId -> cantidad a enviar */
  entries: Record<string, number>;
}

/**
 * Calcula los puntos exactos que generaría un mapa de { ruleId: qty }
 * según la tabla oficial vigente de AS (7 días) o SvS (5 días).
 */
export function estimateEntriesPoints(
  mode: EventCalcMode,
  day: number,
  entries: Record<string, number>
): number {
  const days = mode === 'as' ? ACE_SUMMIT_DAYS : SVS_PREP_DAYS;
  const dayCfg = days.find((d) => d.day === day);
  if (!dayCfg) return 0;

  let total = 0;
  for (const [ruleId, rawQty] of Object.entries(entries)) {
    const qty = Math.max(0, Math.floor(rawQty || 0));
    if (qty <= 0) continue;
    const rule = dayCfg.rules.find((r) => r.id === ruleId);
    if (!rule) continue;
    const unitSize = rule.unitSize || 1;
    total += Math.floor((qty / unitSize) * rule.pointsPerUnit);
  }
  return total;
}

/**
 * Inyecta cantidades en el estado persistente de EventPointsCalculator
 * y notifica a cualquier instancia montada para sincronizar en vivo.
 */
export function pushToEventCalculator(
  entries: Record<string, number>,
  mergeMode: EventMergeMode = 'add'
): void {
  try {
    const raw = localStorage.getItem(EVENT_POINTS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    const prevQuantities: Record<string, number> =
      parsed && typeof parsed.quantities === 'object' && parsed.quantities !== null
        ? { ...parsed.quantities }
        : {};

    for (const [ruleId, rawQty] of Object.entries(entries)) {
      const qty = Math.max(0, Math.floor(rawQty || 0));
      if (qty <= 0) continue;
      prevQuantities[ruleId] =
        mergeMode === 'add' ? (prevQuantities[ruleId] || 0) + qty : qty;
    }

    const nextState = {
      ...parsed,
      quantities: prevQuantities,
    };

    localStorage.setItem(EVENT_POINTS_STORAGE_KEY, JSON.stringify(nextState));
    window.dispatchEvent(new CustomEvent(EVENT_POINTS_SYNC_EVENT, { detail: nextState }));
  } catch {
    // ignore storage errors (e.g. private browsing)
  }
}
