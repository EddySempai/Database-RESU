// Official Hero Card Backgrounds (v1.12.0)
// Legendary heroes ascend to Mythic (red crystal background) past 6★ (7★–8★).

export function isLegendaryRarity(rarity?: string): boolean {
  if (!rarity) return false;
  const r = rarity.toLowerCase();
  return r.includes('legend') || rarity.includes('レジェン');
}

export function isRareRarity(rarity?: string): boolean {
  if (!rarity) return false;
  const r = rarity.toLowerCase();
  return (
    r.includes('raro') ||
    r.includes('rare') ||
    r.includes('común') ||
    r.includes('common') ||
    rarity === 'レア'
  );
}

export function isArchVillainHero(opId?: string): boolean {
  return opId === 'albert-wesker' || opId === 'hunk';
}

export function getHeroCardBg(
  opId: string | undefined,
  rarity: string | undefined,
  isMythic: boolean
): string {
  if (isLegendaryRarity(rarity)) {
    if (isArchVillainHero(opId)) {
      return isMythic
        ? '/operativos/bg/HeroCardBg_ArchVillain_Mythic.webp'
        : '/operativos/bg/HeroCardBg_ArchVillain_Legend.webp';
    }
    return isMythic
      ? '/operativos/bg/HeroCardBg_Mythic.webp'
      : '/operativos/bg/HeroCardBg_Legend.webp';
  }
  if (isRareRarity(rarity)) {
    return '/operativos/bg/HeroCardBg_Rare.webp';
  }
  return '/operativos/bg/HeroCardBg_Epic.webp';
}
