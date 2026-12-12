// Official Luminium Research Combat Power (CP) — ResearchLevelSheet.json (2100101..2101001) + Excel Cheat Sheet

export const LUMINIO_T11_BRANCH_CP = 14431500;
export const LUMINIO_BRANCH_MAX_CP = 18004000;
export const LUMINIO_ALL_BRANCHES_MAX_CP = 54012000;

/** Cumulative Combat Power at each level (1..maxLevel) per Luminio research type */
export const LUMINIO_CP_CURVES: Record<string, number[]> = {
  leaderTraining: [60000, 120000, 180000, 240000, 300000],
  precisionFire: [82500, 156750, 247500, 346500, 442200, 540375, 663300, 783750],
  hpEnhancement: [82500, 156750, 247500, 346500, 442200, 540375, 663300, 783750],
  luminiumTroops: [150000, 285000, 460000, 595000, 769500, 912000, 1058500, 1242500, 1365000, 1525000, 1682000, 1876000],
  focusedFire: [120000, 228000, 331200, 433500, 534600, 638400, 744600, 852000, 975000, 1098000, 1218000, 1344000],
  lightArmor: [120000, 228000, 331200, 433500, 534600, 638400, 744600, 852000, 975000, 1098000, 1218000, 1344000],
  t11: [8000000],
  recovery: [155000, 310000, 465000, 620000, 775000, 930000, 1085000, 1240000, 1395000, 1550000],
  healing: [137250, 274500, 411750, 549000, 686250, 823500, 960750, 1098000, 1235250, 1372500],
  training: [65000, 130000, 195000, 260000, 325000, 390000, 455000, 520000, 585000, 650000],
};

export function matchLuminioCpCurve(nodeId: string, nodeName: string, maxLevel: number): number[] {
  const s = `${nodeId} ${nodeName}`.toLowerCase();
  if (maxLevel === 1) return LUMINIO_CP_CURVES.t11;
  if (maxLevel === 5) return LUMINIO_CP_CURVES.leaderTraining;
  if (maxLevel === 8) {
    return (s.includes('hp') || s.includes('salud') || s.includes('vida'))
      ? LUMINIO_CP_CURVES.hpEnhancement
      : LUMINIO_CP_CURVES.precisionFire;
  }
  if (maxLevel === 12) {
    if (s.includes('tropa') || s.includes('troop') || s.includes('unidad')) return LUMINIO_CP_CURVES.luminiumTroops;
    if (s.includes('armad') || s.includes('escudo') || s.includes('shield') || s.includes('armor')) return LUMINIO_CP_CURVES.lightArmor;
    return LUMINIO_CP_CURVES.focusedFire;
  }
  // maxLevel === 10
  if (s.includes('recup') || s.includes('recov')) return LUMINIO_CP_CURVES.recovery;
  if (s.includes('trat') || s.includes('cur') || s.includes('heal')) return LUMINIO_CP_CURVES.healing;
  if (s.includes('entren') || s.includes('train')) return LUMINIO_CP_CURVES.training;
  return LUMINIO_CP_CURVES.recovery;
}

export function getLuminioNodeCpDelta(
  nodeId: string,
  nodeName: string,
  maxLevel: number,
  currentLvl: number,
  targetLvl: number
): number {
  const from = Math.max(0, Math.min(maxLevel, currentLvl));
  const to = Math.max(from, Math.min(maxLevel, targetLvl));
  if (from >= to) return 0;
  const curve = matchLuminioCpCurve(nodeId, nodeName, maxLevel);
  const cpFrom = from > 0 ? (curve[from - 1] ?? 0) : 0;
  const cpTo = to > 0 ? (curve[to - 1] ?? 0) : 0;
  return Math.max(0, cpTo - cpFrom);
}
