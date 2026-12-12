/**
 * Canonical tactical unit-class helpers & icons.
 *
 * Visual mapping verified against official Trait/Unit spritesheets:
 * - Defender (Infantería): Shield icon (`UI_Hero_Infantry.webp`)
 * - Attacker (Atacante):   3 Bullets icon (`UI_Hero_Rifle.webp` / `Trait_Atacante.webp`)
 * - Ranger   (Ranger):     Crosshair icon (`UI_Hero_Heavy.webp` / `Trait_Ranger.webp`)
 */
export const isDefender = (type?: string): boolean =>
  Boolean(type && (type.toLowerCase().includes('defen') || type.includes('ディフェン')));

export const isAttacker = (type?: string): boolean =>
  Boolean(
    type &&
      (type.toLowerCase().includes('atac') ||
        type.toLowerCase().includes('attack') ||
        type.includes('アタッカー'))
  );

export const isRanger = (type?: string): boolean =>
  Boolean(type && (type.toLowerCase().includes('rang') || type.includes('レンジャー')));

export const getUnitIconUrl = (type?: string): string | null => {
  if (isDefender(type)) return '/icons/units/UI_Hero_Infantry.webp';
  if (isAttacker(type)) return '/icons/units/UI_Hero_Rifle.webp';
  if (isRanger(type)) return '/icons/units/UI_Hero_Heavy.webp';
  return null;
};
