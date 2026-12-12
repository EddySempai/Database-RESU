import { describe, it, expect } from 'vitest';
import {
  calculateRequiredExp,
  calculateRequiredContracts,
  calculateRequiredMythicFiles,
  MYTHIC_PASSIVE_PCT_BY_LEVEL,
} from './calculators';
import {
  calculateWeaponExp,
  calculateWeaponExpExtended,
  calculateWeaponMythicBreakthrough,
  getMythicEquipMilestones,
} from './weaponCalculators';
import { calculateSkinUpgradeCost } from '../data/heroSkins';
import { calculateVillainCost } from '../data/villainsData';
import { getLuminioNodeCpDelta, LUMINIO_BRANCH_MAX_CP, LUMINIO_T11_BRANCH_CP } from '../data/luminioCpData';

describe('Phase 2 calculators (v1.12.0)', () => {
  it('computes Hero EXP accurately for Lv 1->80 and Lv 1->100', () => {
    expect(calculateRequiredExp(1, 80)).toBe(23842540);
    expect(calculateRequiredExp(1, 100)).toBe(107182540);
    expect(calculateRequiredExp(80, 100)).toBe(83340000);
  });

  it('computes Mythic 6★ -> 8★ Character Files, Mythic Hero Files (7203), and Passive', () => {
    expect(calculateRequiredContracts(6, 0, 8, 0)).toBe(2100);
    expect(calculateRequiredContracts(0, 0, 6, 0)).toBe(1065);
    const mythic = calculateRequiredMythicFiles(6, 0, 8, 0);
    expect(mythic.mythicFiles).toBe(145);
    expect(mythic.legendaryEquivalent).toBe(7250);
    expect(mythic.weeksAtWeeklyCap).toBe(29);
    expect(mythic.mythicPassiveLevel).toBe(10);
    expect(MYTHIC_PASSIVE_PCT_BY_LEVEL[0]).toBe(5);
    expect(MYTHIC_PASSIVE_PCT_BY_LEVEL[9]).toBe(100);
  });

  it('computes Weapon EXP 0->100, 100->200, Kits (7304), and Breakthrough Legends', () => {
    expect(calculateWeaponExp(0, 100)).toBe(73320);
    expect(calculateWeaponExpExtended(0, 100)).toBe(73320);
    expect(calculateWeaponExpExtended(100, 200)).toBe(1495154);
    expect(calculateWeaponExpExtended(0, 200)).toBe(1568474);
    const bt = calculateWeaponMythicBreakthrough(100, 200);
    expect(bt.kits).toBe(150);
    expect(bt.legendGear).toBe(35);
    expect(bt.requiredEnhancement).toBe(15);
    expect(getMythicEquipMilestones('armaPrincipal').map(m => m.pct)).toEqual([30, 10, 50, 20, 70]);
  });

  it('computes Hero Skin 1->100 total Coins (44001), Files, BP, and All Troops ATK %', () => {
    const sk = calculateSkinUpgradeCost(1, 100);
    expect(sk.coins).toBe(49690);
    expect(sk.files).toBe(950);
    expect(sk.currentBp).toBe(105000);
    expect(sk.targetBp).toBe(1050000);
    expect(sk.targetAtkPct).toBe(50);
  });

  it('computes Villains ability Enhancers & Breakthrough Drugs up to Lv 70/80/100', () => {
    const k = calculateVillainCost('krauser', 1, 70);
    expect(k).toEqual({ enhancers: 541815, drug1: 1993, drug2: 425, drug3: 128 });
    const e = calculateVillainCost('excella', 1, 80);
    expect(e).toEqual({ enhancers: 840135, drug1: 2873, drug2: 625, drug3: 248 });
    const w = calculateVillainCost('wesker', 1, 100);
    expect(w).toEqual({ enhancers: 1954025, drug1: 6161, drug2: 1251, drug3: 698 });
  });

  it('computes Luminio branch CP matching ResearchLevelSheet', () => {
    expect(getLuminioNodeCpDelta('b_t11', 'Unidad Tier 11', 1, 0, 1)).toBe(8000000);
    expect(getLuminioNodeCpDelta('b_rec', 'Recuperación de Luminio', 10, 0, 10)).toBe(1550000);
    expect(LUMINIO_T11_BRANCH_CP).toBe(14431500);
    expect(LUMINIO_BRANCH_MAX_CP).toBe(18004000);
  });
});
