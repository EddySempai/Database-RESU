import { describe, it, expect } from 'vitest';
import { getUnitIconUrl, isAttacker, isDefender, isRanger } from './unitIcons';

describe('unitIcons helpers', () => {
  it('detects Defender, Attacker, and Ranger across ES/EN/JA strings', () => {
    expect(isDefender('Defensor')).toBe(true);
    expect(isDefender('Defender')).toBe(true);
    expect(isDefender('ディフェンダー')).toBe(true);

    expect(isAttacker('Atacante')).toBe(true);
    expect(isAttacker('Attacker')).toBe(true);
    expect(isAttacker('アタッカー')).toBe(true);

    expect(isRanger('Ranger')).toBe(true);
    expect(isRanger('レンジャー')).toBe(true);
  });

  it('maps each class to the visually matching icon sprite', () => {
    // Shield for Defender
    expect(getUnitIconUrl('Defensor')).toBe('/icons/units/UI_Hero_Infantry.webp');
    // 3 Bullets for Attacker (matches Trait_Atacante.webp)
    expect(getUnitIconUrl('Atacante')).toBe('/icons/units/UI_Hero_Rifle.webp');
    expect(getUnitIconUrl('アタッカー')).toBe('/icons/units/UI_Hero_Rifle.webp');
    // Crosshair for Ranger (matches Trait_Ranger.webp)
    expect(getUnitIconUrl('Ranger')).toBe('/icons/units/UI_Hero_Heavy.webp');
    expect(getUnitIconUrl('レンジャー')).toBe('/icons/units/UI_Hero_Heavy.webp');
    expect(getUnitIconUrl('Desconocido')).toBeNull();
  });
});
