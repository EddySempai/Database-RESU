// Calculadoras de Equipamiento de Armas

export const weaponExpPerLevel: Record<number, number> = {
  "0": 10,
  "1": 15,
  "2": 20,
  "3": 25,
  "4": 30,
  "5": 35,
  "6": 40,
  "7": 45,
  "8": 50,
  "9": 55,
  "10": 60,
  "11": 65,
  "12": 70,
  "13": 75,
  "14": 80,
  "15": 85,
  "16": 90,
  "17": 95,
  "18": 100,
  "19": 105,
  "20": 110,
  "21": 115,
  "22": 120,
  "23": 125,
  "24": 130,
  "25": 135,
  "26": 140,
  "27": 145,
  "28": 150,
  "29": 160,
  "30": 170,
  "31": 180,
  "32": 190,
  "33": 200,
  "34": 210,
  "35": 220,
  "36": 230,
  "37": 240,
  "38": 250,
  "39": 270,
  "40": 290,
  "41": 310,
  "42": 330,
  "43": 350,
  "44": 370,
  "45": 390,
  "46": 410,
  "47": 430,
  "48": 450,
  "49": 470,
  "50": 490,
  "51": 510,
  "52": 530,
  "53": 550,
  "54": 570,
  "55": 590,
  "56": 610,
  "57": 630,
  "58": 650,
  "59": 680,
  "60": 710,
  "61": 740,
  "62": 770,
  "63": 800,
  "64": 830,
  "65": 860,
  "66": 890,
  "67": 920,
  "68": 950,
  "69": 990,
  "70": 1030,
  "71": 1070,
  "72": 1110,
  "73": 1150,
  "74": 1190,
  "75": 1230,
  "76": 1270,
  "77": 1310,
  "78": 1350,
  "79": 1400,
  "80": 1450,
  "81": 1500,
  "82": 1550,
  "83": 1600,
  "84": 1650,
  "85": 1700,
  "86": 1750,
  "87": 1800,
  "88": 1850,
  "89": 1900,
  "90": 1950,
  "91": 2000,
  "92": 2050,
  "93": 2100,
  "94": 2150,
  "95": 2200,
  "96": 2250,
  "97": 2300,
  "98": 2350,
  "99": 2400
};

export const calculateWeaponExp = (currentLevel: number, targetLevel: number): number => {
  if (currentLevel >= targetLevel || currentLevel < 0 || targetLevel > 100) return 0;
  
  let totalExp = 0;
  for (let i = currentLevel; i < targetLevel; i++) {
    totalExp += weaponExpPerLevel[i] || 0;
  }
  return totalExp;
};

export const calculateWeaponPlus = (currentPlus: number, targetPlus: number): number => {
  if (currentPlus >= targetPlus || currentPlus < 0 || targetPlus > 20) return 0;
  
  let totalComponents = 0;
  for (let i = currentPlus; i < targetPlus; i++) {
    // Sube de 10 en 10 (lvl 1 = 10, lvl 20 = 200)
    totalComponents += (i + 1) * 10;
  }
  return totalComponents;
};

// Armas Legendarias requeridas a partir de +11 (Tier 10+): +11=1, +12=2, ..., +20=10 (Total = 55)
export const calculateLegendaryWeapons = (currentPlus: number, targetPlus: number): number => {
  if (currentPlus >= targetPlus || currentPlus < 0 || targetPlus > 20) return 0;
  
  let totalLegendWeapons = 0;
  for (let i = currentPlus; i < targetPlus; i++) {
    const nextLevel = i + 1;
    if (nextLevel > 10) {
      totalLegendWeapons += (nextLevel - 10);
    }
  }
  return totalLegendWeapons;
};

// Conversiones de materiales de arma
export const weaponExpMaterials = {
  materialVerde: 10,
  materialMorado: 100,
  armaGris: 10,
  armaVerde: 30,
  armaAzul: 60,
  armaMorada: 150
};

export const convertWeaponExpToMaterials = (totalExp: number) => {
  return {
    materialesVerdes: Math.ceil(totalExp / weaponExpMaterials.materialVerde),
    materialesMorados: Math.ceil(totalExp / weaponExpMaterials.materialMorado),
    armasGrises: Math.ceil(totalExp / weaponExpMaterials.armaGris),
    armasVerdes: Math.ceil(totalExp / weaponExpMaterials.armaVerde),
    armasAzules: Math.ceil(totalExp / weaponExpMaterials.armaAzul),
    armasMoradas: Math.ceil(totalExp / weaponExpMaterials.armaMorada),
  };
};

export const calculateUniqueWeaponFrags = (currentLevel: number, targetLevel: number): number => {
  if (currentLevel >= targetLevel || currentLevel < 0 || targetLevel > 10) return 0;
  let total = 0;
  for (let i = currentLevel; i < targetLevel; i++) {
    total += (i + 1) * 5;
  }
  return total;
};

export const WEAPON_MAX_LEVEL = 200;

/** Extra EXP per level from 100 -> 200 (HeroEquipNormalLevelSheet Grade 4). Total 100 -> 200 = 1,495,154 */
export const WEAPON_MYTHIC_EXP_100_TO_200: number[] = [
  0, 2450, 2500, 2550, 2601, 2654, 2707, 2762, 2819, 2878,
  2940, 3005, 3073, 3145, 3220, 3300, 3385, 3474, 3569, 0,
  3669, 3776, 3888, 4007, 4133, 4266, 4407, 4556, 4713, 4878,
  5052, 5236, 5429, 5631, 5845, 6068, 6302, 6548, 6805, 0,
  7074, 7355, 7649, 7955, 8274, 8607, 8954, 9315, 9690, 10081,
  10486, 10906, 11343, 11796, 12265, 12750, 13253, 13773, 14311, 0,
  14867, 15442, 16035, 16647, 17279, 17930, 18602, 19294, 20006, 20740,
  21495, 22271, 23070, 23891, 24734, 25601, 26491, 27404, 28342, 0,
  29304, 30290, 31302, 32338, 33401, 34489, 35604, 36745, 37913, 39109,
  40332, 41583, 42862, 44170, 45507, 46873, 48269, 49694, 51150, 0,
];

export interface WeaponBreakthroughStage {
  reachLevel: number;
  minEnhancement: number;
  kits: number; // Item 7304 (Kit de equipamiento mítico)
  legendGear: number;
  expStage: number;
}

export const WEAPON_MYTHIC_STAGES: WeaponBreakthroughStage[] = [
  { reachLevel: 101, minEnhancement: 10, kits: 0, legendGear: 2, expStage: 0 },
  { reachLevel: 120, minEnhancement: 11, kits: 10, legendGear: 3, expStage: 53032 },
  { reachLevel: 140, minEnhancement: 12, kits: 20, legendGear: 5, expStage: 95209 },
  { reachLevel: 160, minEnhancement: 13, kits: 30, legendGear: 5, expStage: 195837 },
  { reachLevel: 180, minEnhancement: 14, kits: 40, legendGear: 10, expStage: 400141 },
  { reachLevel: 200, minEnhancement: 15, kits: 50, legendGear: 10, expStage: 750935 },
];

/** Calculates total weapon EXP across levels 0 -> 200 (0->100 = 73,320; 100->200 = 1,495,154; 0->200 = 1,568,474). */
export const calculateWeaponExpExtended = (currentLevel: number, targetLevel: number): number => {
  const from = Math.max(0, Math.min(WEAPON_MAX_LEVEL, currentLevel));
  const to = Math.max(from, Math.min(WEAPON_MAX_LEVEL, targetLevel));
  if (from >= to) return 0;

  let total = 0;
  if (from < 100) {
    total += calculateWeaponExp(from, Math.min(100, to));
  }
  if (to > 100) {
    const startIdx = Math.max(100, from) - 100;
    const endIdx = to - 100;
    for (let i = startIdx; i < endIdx; i++) {
      total += WEAPON_MYTHIC_EXP_100_TO_200[i] || 0;
    }
  }
  return total;
};

/** Counts Mythic Gear Kits (Item 7304) and Spare Legendary gear consumed by level breakthroughs > currentLevel up to targetLevel. */
export const calculateWeaponMythicBreakthrough = (currentLevel: number, targetLevel: number) => {
  const from = Math.max(0, Math.min(WEAPON_MAX_LEVEL, currentLevel));
  const to = Math.max(from, Math.min(WEAPON_MAX_LEVEL, targetLevel));
  let kits = 0;
  let legendGear = 0;
  let requiredEnhancement = 0;

  for (const stage of WEAPON_MYTHIC_STAGES) {
    if (to >= stage.reachLevel) {
      requiredEnhancement = Math.max(requiredEnhancement, stage.minEnhancement);
      if (from < stage.reachLevel) {
        kits += stage.kits;
        legendGear += stage.legendGear;
      }
    }
  }
  return { kits, legendGear, requiredEnhancement };
};

export interface MythicMilestoneBuff {
  level: 120 | 140 | 160 | 180 | 200;
  type: 'field_atk' | 'field_def' | 'hero_hp' | 'hero_atk' | 'hero_def';
  pct: number;
}

export const getMythicEquipMilestones = (slotId: string): MythicMilestoneBuff[] => {
  // Mapped directly from HeroEquipAbilityEffectSheet + HeroEquipInfoNormalSheet (51x=pistola, 52x=revolver, 53x=cuchillo, 54x=armaPrincipal)
  switch (slotId) {
    case 'pistola': // Slot 1 (51x)
      return [
        { level: 120, type: 'field_def', pct: 30 },
        { level: 140, type: 'hero_hp', pct: 10 },
        { level: 160, type: 'field_atk', pct: 50 },
        { level: 180, type: 'hero_def', pct: 20 },
        { level: 200, type: 'field_def', pct: 70 },
      ];
    case 'cuchillo': // Slot 2 (53x)
      return [
        { level: 120, type: 'field_def', pct: 30 },
        { level: 140, type: 'hero_hp', pct: 10 },
        { level: 160, type: 'field_atk', pct: 50 },
        { level: 180, type: 'hero_atk', pct: 20 },
        { level: 200, type: 'field_def', pct: 70 },
      ];
    case 'armaPrincipal': // Slot 3 (54x)
      return [
        { level: 120, type: 'field_atk', pct: 30 },
        { level: 140, type: 'hero_hp', pct: 10 },
        { level: 160, type: 'field_def', pct: 50 },
        { level: 180, type: 'hero_atk', pct: 20 },
        { level: 200, type: 'field_atk', pct: 70 },
      ];
    case 'revolver': // Slot 4 (52x)
    default:
      return [
        { level: 120, type: 'field_atk', pct: 30 },
        { level: 140, type: 'hero_hp', pct: 10 },
        { level: 160, type: 'field_def', pct: 50 },
        { level: 180, type: 'hero_def', pct: 20 },
        { level: 200, type: 'field_atk', pct: 70 },
      ];
  }
};
