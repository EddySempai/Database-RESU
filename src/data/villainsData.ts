// Official Villains & Master Villains (Ruinas) Data — v1.12.0
// Datamine sources: VillainAbilityLevelSheet.json, VillainBreakthroughSheet.json, VillainAwakeningModeSheet.json

export interface VillainLevelRow {
  level: number;
  enhancers: number;
  drug1: number;
  drug2: number;
  drug3: number;
  attackPct: number;
  defensePct: number;
  btAttackPct: number;
  btDefensePct: number;
}

export interface VillainSkillRow {
  level: number;
  valuePct: number;
  bp: number;
}

export interface VillainActiveSkillInfo {
  nameEs: string;
  nameEn: string;
  nameJa: string;
  flavorEs: string;
  flavorEn: string;
  flavorJa: string;
  /** Template with {dur}, {v1}, and optional {v2} */
  effectEs: string;
  effectEn: string;
  effectJa: string;
  durationHours: number;
  cooldownHours: number;
  valueMode: 'pct' | 'flat';
  /** Optional secondary percentage values per skill level (1-indexed via index = level - 1) */
  secondaryValuesPct?: number[];
}

export interface VillainProfile {
  id: 'krauser' | 'excella' | 'wesker' | 'hunk';
  name: string;
  abilityEs: string;
  abilityEn: string;
  abilityJa: string;
  activeSkill: VillainActiveSkillInfo;
  isMaster: boolean;
  maxLevel: number;
  maxSkillLevel: number;
  skillIcon: string;
  portrait: string;
  levels: VillainLevelRow[];
  skills: VillainSkillRow[];
}

export interface AwakeningGradeRule {
  grade: string;
  requiredLevel: number;
  growthCapRatioPct: number;
  standard: { increase: number; decrease: number; unchanged: number };
  advanced: { increase: number; decrease: number; unchanged: number };
}

export const VILLAINS_DATA: VillainProfile[] = [
  {
    "id": "krauser",
    "name": "Jack Krauser",
    "abilityEs": "Orden de Eliminación",
    "abilityEn": "Kill Order",
    "abilityJa": "殺害指令",
    "activeSkill": {
      "nameEs": "Poder del cuerpo sagrado",
      "nameEn": "Mutated Power",
      "nameJa": "聖体の力",
      "flavorEs": "Resiste en el campo de batalla con una fortaleza que supera los límites humanos.",
      "flavorEn": "Stands firm on the battlefield with his superhuman resilience.",
      "flavorJa": "人間の限界を超えた強靭な肉体で、過酷な戦いを生き抜く。",
      "effectEs": "Incrementa la Salud de las unidades en {v1} durante {dur}.",
      "effectEn": "Increases squad HP by {v1} for {dur}.",
      "effectJa": "{dur}の間、部隊体力が{v1}上昇する。",
      "durationHours": 2,
      "cooldownHours": 20,
      "valueMode": "pct"
    },
    "isMaster": false,
    "maxLevel": 70,
    "maxSkillLevel": 7,
    "skillIcon": "/icons/skill/Icon_VillainSkill_101.webp",
    "portrait": "/operativos/character-JackKrauser-visual.webp",
    "levels": [
      {
        "level": 1,
        "enhancers": 0,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 0.14,
        "defensePct": 0.14,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 2,
        "enhancers": 500,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 0.27,
        "defensePct": 0.27,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 3,
        "enhancers": 550,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 0.4,
        "defensePct": 0.4,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 4,
        "enhancers": 600,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 0.54,
        "defensePct": 0.54,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 5,
        "enhancers": 650,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 0.67,
        "defensePct": 0.67,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 6,
        "enhancers": 700,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 0.81,
        "defensePct": 0.81,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 7,
        "enhancers": 750,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 0.94,
        "defensePct": 0.94,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 8,
        "enhancers": 800,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 1.07,
        "defensePct": 1.07,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 9,
        "enhancers": 850,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 1.21,
        "defensePct": 1.21,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 10,
        "enhancers": 925,
        "drug1": 35,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 1.34,
        "defensePct": 1.34,
        "btAttackPct": 0.94,
        "btDefensePct": 0.94
      },
      {
        "level": 11,
        "enhancers": 1000,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 1.47,
        "defensePct": 1.47,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 12,
        "enhancers": 1075,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 1.61,
        "defensePct": 1.61,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 13,
        "enhancers": 1150,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 1.74,
        "defensePct": 1.74,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 14,
        "enhancers": 1225,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 1.88,
        "defensePct": 1.88,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 15,
        "enhancers": 1300,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 2.01,
        "defensePct": 2.01,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 16,
        "enhancers": 1375,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 2.14,
        "defensePct": 2.14,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 17,
        "enhancers": 1450,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 2.28,
        "defensePct": 2.28,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 18,
        "enhancers": 1525,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 2.42,
        "defensePct": 2.42,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 19,
        "enhancers": 1600,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 2.54,
        "defensePct": 2.54,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 20,
        "enhancers": 1700,
        "drug1": 70,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 2.68,
        "defensePct": 2.68,
        "btAttackPct": 1.88,
        "btDefensePct": 1.88
      },
      {
        "level": 21,
        "enhancers": 1800,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 2.82,
        "defensePct": 2.82,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 22,
        "enhancers": 1900,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 2.95,
        "defensePct": 2.95,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 23,
        "enhancers": 2000,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 3.08,
        "defensePct": 3.08,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 24,
        "enhancers": 2100,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 3.22,
        "defensePct": 3.22,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 25,
        "enhancers": 2200,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 3.35,
        "defensePct": 3.35,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 26,
        "enhancers": 2300,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 3.49,
        "defensePct": 3.49,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 27,
        "enhancers": 2400,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 3.62,
        "defensePct": 3.62,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 28,
        "enhancers": 2500,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 3.75,
        "defensePct": 3.75,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 29,
        "enhancers": 2600,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 3.89,
        "defensePct": 3.89,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 30,
        "enhancers": 2750,
        "drug1": 110,
        "drug2": 15,
        "drug3": 0,
        "attackPct": 4.02,
        "defensePct": 4.02,
        "btAttackPct": 3.06,
        "btDefensePct": 3.06
      },
      {
        "level": 31,
        "enhancers": 4640,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 4.16,
        "defensePct": 4.16,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 32,
        "enhancers": 4880,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 4.29,
        "defensePct": 4.29,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 33,
        "enhancers": 5120,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 4.42,
        "defensePct": 4.42,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 34,
        "enhancers": 5360,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 4.56,
        "defensePct": 4.56,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 35,
        "enhancers": 5600,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 4.7,
        "defensePct": 4.7,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 36,
        "enhancers": 5840,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 4.82,
        "defensePct": 4.82,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 37,
        "enhancers": 6080,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 4.96,
        "defensePct": 4.96,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 38,
        "enhancers": 6320,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 5.1,
        "defensePct": 5.1,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 39,
        "enhancers": 6560,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 5.23,
        "defensePct": 5.23,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 40,
        "enhancers": 6880,
        "drug1": 232,
        "drug2": 56,
        "drug3": 0,
        "attackPct": 5.36,
        "defensePct": 5.36,
        "btAttackPct": 4.23,
        "btDefensePct": 4.23
      },
      {
        "level": 41,
        "enhancers": 7200,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 5.5,
        "defensePct": 5.5,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 42,
        "enhancers": 7520,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 5.63,
        "defensePct": 5.63,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 43,
        "enhancers": 7840,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 5.77,
        "defensePct": 5.77,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 44,
        "enhancers": 8160,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 5.9,
        "defensePct": 5.9,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 45,
        "enhancers": 8480,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 6.03,
        "defensePct": 6.03,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 46,
        "enhancers": 8800,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 6.17,
        "defensePct": 6.17,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 47,
        "enhancers": 9120,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 6.3,
        "defensePct": 6.3,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 48,
        "enhancers": 9440,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 6.43,
        "defensePct": 6.43,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 49,
        "enhancers": 9760,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 6.57,
        "defensePct": 6.57,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 50,
        "enhancers": 10160,
        "drug1": 352,
        "drug2": 80,
        "drug3": 16,
        "attackPct": 6.7,
        "defensePct": 6.7,
        "btAttackPct": 5.65,
        "btDefensePct": 5.65
      },
      {
        "level": 51,
        "enhancers": 10560,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 6.84,
        "defensePct": 6.84,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 52,
        "enhancers": 10960,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 6.98,
        "defensePct": 6.98,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 53,
        "enhancers": 11360,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 7.1,
        "defensePct": 7.1,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 54,
        "enhancers": 11760,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 7.24,
        "defensePct": 7.24,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 55,
        "enhancers": 12160,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 7.38,
        "defensePct": 7.38,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 56,
        "enhancers": 12560,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 7.51,
        "defensePct": 7.51,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 57,
        "enhancers": 12960,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 7.64,
        "defensePct": 7.64,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 58,
        "enhancers": 13360,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 7.78,
        "defensePct": 7.78,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 59,
        "enhancers": 13760,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 7.91,
        "defensePct": 7.91,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 60,
        "enhancers": 14240,
        "drug1": 464,
        "drug2": 104,
        "drug3": 32,
        "attackPct": 8.05,
        "defensePct": 8.05,
        "btAttackPct": 7.5,
        "btDefensePct": 7.5
      },
      {
        "level": 61,
        "enhancers": 20240,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 8.18,
        "defensePct": 8.18,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 62,
        "enhancers": 20900,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 8.31,
        "defensePct": 8.31,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 63,
        "enhancers": 21560,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 8.45,
        "defensePct": 8.45,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 64,
        "enhancers": 22220,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 8.58,
        "defensePct": 8.58,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 65,
        "enhancers": 22880,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 8.71,
        "defensePct": 8.71,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 66,
        "enhancers": 23540,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 8.85,
        "defensePct": 8.85,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 67,
        "enhancers": 24200,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 8.98,
        "defensePct": 8.98,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 68,
        "enhancers": 24860,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 9.12,
        "defensePct": 9.12,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 69,
        "enhancers": 25520,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 9.25,
        "defensePct": 9.25,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 70,
        "enhancers": 26180,
        "drug1": 730,
        "drug2": 170,
        "drug3": 80,
        "attackPct": 9.38,
        "defensePct": 9.38,
        "btAttackPct": 10.57,
        "btDefensePct": 10.57
      }
    ],
    "skills": [
      {
        "level": 1,
        "valuePct": 2.5,
        "bp": 3150
      },
      {
        "level": 2,
        "valuePct": 3.0,
        "bp": 11025
      },
      {
        "level": 3,
        "valuePct": 3.5,
        "bp": 18900
      },
      {
        "level": 4,
        "valuePct": 4.0,
        "bp": 26775
      },
      {
        "level": 5,
        "valuePct": 5.0,
        "bp": 34650
      },
      {
        "level": 6,
        "valuePct": 6.0,
        "bp": 42525
      },
      {
        "level": 7,
        "valuePct": 7.0,
        "bp": 50400
      },
      {
        "level": 8,
        "valuePct": 8.0,
        "bp": 58275
      },
      {
        "level": 9,
        "valuePct": 9.0,
        "bp": 66150
      },
      {
        "level": 10,
        "valuePct": 10.0,
        "bp": 74025
      }
    ]
  },
  {
    "id": "excella",
    "name": "Excella Gionne",
    "abilityEs": "Ambición Fría",
    "abilityEn": "Cold-hearted Ambitions",
    "abilityJa": "冷酷な野心",
    "activeSkill": {
      "nameEs": "Mando de la reina",
      "nameEn": "Queen's Command",
      "nameJa": "クイーンの采配",
      "flavorEs": "Calcula los movimientos aliados y las amenazas enemigas para tomar el control del campo de batalla.",
      "flavorEn": "Calculates ally movements and enemy threat levels to take control of the battlefield.",
      "flavorJa": "味方の動きと敵の脅威を見極め、戦場の主導権を握る。",
      "effectEs": "Durante {dur}, la velocidad de despliegue de las unidades aumenta un {v1} y el poder de penetración de todas las tropas enemigas disminuye un {v2}.",
      "effectEn": "Increases the Marching Speed of ally squads by {v1} and reduces the Penetration of all enemy troops by {v2} for {dur}.",
      "effectJa": "{dur}の間、部隊の進軍速度が{v1}上昇し、敵の全兵士の殺傷力が{v2}減少する。",
      "durationHours": 2,
      "cooldownHours": 20,
      "valueMode": "pct",
      "secondaryValuesPct": [1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0, 5.0, 5.0]
    },
    "isMaster": false,
    "maxLevel": 80,
    "maxSkillLevel": 8,
    "skillIcon": "/icons/skill/Icon_VillainSkill_102.webp",
    "portrait": "/operativos/character-ExcellaGionne-visual.webp",
    "levels": [
      {
        "level": 1,
        "enhancers": 0,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 0.15,
        "defensePct": 0.15,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 2,
        "enhancers": 500,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 0.31,
        "defensePct": 0.31,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 3,
        "enhancers": 550,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 0.45,
        "defensePct": 0.45,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 4,
        "enhancers": 600,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 0.6,
        "defensePct": 0.6,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 5,
        "enhancers": 650,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 0.76,
        "defensePct": 0.76,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 6,
        "enhancers": 700,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 0.91,
        "defensePct": 0.91,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 7,
        "enhancers": 750,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 1.05,
        "defensePct": 1.05,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 8,
        "enhancers": 800,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 1.21,
        "defensePct": 1.21,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 9,
        "enhancers": 850,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 1.36,
        "defensePct": 1.36,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 10,
        "enhancers": 925,
        "drug1": 35,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 1.51,
        "defensePct": 1.51,
        "btAttackPct": 1.06,
        "btDefensePct": 1.06
      },
      {
        "level": 11,
        "enhancers": 1000,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 1.66,
        "defensePct": 1.66,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 12,
        "enhancers": 1075,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 1.81,
        "defensePct": 1.81,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 13,
        "enhancers": 1150,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 1.96,
        "defensePct": 1.96,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 14,
        "enhancers": 1225,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 2.12,
        "defensePct": 2.12,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 15,
        "enhancers": 1300,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 2.26,
        "defensePct": 2.26,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 16,
        "enhancers": 1375,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 2.41,
        "defensePct": 2.41,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 17,
        "enhancers": 1450,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 2.57,
        "defensePct": 2.57,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 18,
        "enhancers": 1525,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 2.72,
        "defensePct": 2.72,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 19,
        "enhancers": 1600,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 2.86,
        "defensePct": 2.86,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 20,
        "enhancers": 1700,
        "drug1": 70,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 3.02,
        "defensePct": 3.02,
        "btAttackPct": 2.12,
        "btDefensePct": 2.12
      },
      {
        "level": 21,
        "enhancers": 1800,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 3.17,
        "defensePct": 3.17,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 22,
        "enhancers": 1900,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 3.32,
        "defensePct": 3.32,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 23,
        "enhancers": 2000,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 3.47,
        "defensePct": 3.47,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 24,
        "enhancers": 2100,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 3.62,
        "defensePct": 3.62,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 25,
        "enhancers": 2200,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 3.77,
        "defensePct": 3.77,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 26,
        "enhancers": 2300,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 3.92,
        "defensePct": 3.92,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 27,
        "enhancers": 2400,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 4.08,
        "defensePct": 4.08,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 28,
        "enhancers": 2500,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 4.22,
        "defensePct": 4.22,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 29,
        "enhancers": 2600,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 4.37,
        "defensePct": 4.37,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 30,
        "enhancers": 2750,
        "drug1": 110,
        "drug2": 15,
        "drug3": 0,
        "attackPct": 4.53,
        "defensePct": 4.53,
        "btAttackPct": 3.44,
        "btDefensePct": 3.44
      },
      {
        "level": 31,
        "enhancers": 4640,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 4.68,
        "defensePct": 4.68,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 32,
        "enhancers": 4880,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 4.82,
        "defensePct": 4.82,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 33,
        "enhancers": 5120,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 4.98,
        "defensePct": 4.98,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 34,
        "enhancers": 5360,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 5.13,
        "defensePct": 5.13,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 35,
        "enhancers": 5600,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 5.28,
        "defensePct": 5.28,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 36,
        "enhancers": 5840,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 5.43,
        "defensePct": 5.43,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 37,
        "enhancers": 6080,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 5.58,
        "defensePct": 5.58,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 38,
        "enhancers": 6320,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 5.73,
        "defensePct": 5.73,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 39,
        "enhancers": 6560,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 5.89,
        "defensePct": 5.89,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 40,
        "enhancers": 6880,
        "drug1": 232,
        "drug2": 56,
        "drug3": 0,
        "attackPct": 6.03,
        "defensePct": 6.03,
        "btAttackPct": 4.76,
        "btDefensePct": 4.76
      },
      {
        "level": 41,
        "enhancers": 7200,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 6.18,
        "defensePct": 6.18,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 42,
        "enhancers": 7520,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 6.34,
        "defensePct": 6.34,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 43,
        "enhancers": 7840,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 6.49,
        "defensePct": 6.49,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 44,
        "enhancers": 8160,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 6.63,
        "defensePct": 6.63,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 45,
        "enhancers": 8480,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 6.79,
        "defensePct": 6.79,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 46,
        "enhancers": 8800,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 6.94,
        "defensePct": 6.94,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 47,
        "enhancers": 9120,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 7.09,
        "defensePct": 7.09,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 48,
        "enhancers": 9440,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 7.24,
        "defensePct": 7.24,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 49,
        "enhancers": 9760,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 7.39,
        "defensePct": 7.39,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 50,
        "enhancers": 10160,
        "drug1": 352,
        "drug2": 80,
        "drug3": 16,
        "attackPct": 7.54,
        "defensePct": 7.54,
        "btAttackPct": 6.35,
        "btDefensePct": 6.35
      },
      {
        "level": 51,
        "enhancers": 10560,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 7.7,
        "defensePct": 7.7,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 52,
        "enhancers": 10960,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 7.85,
        "defensePct": 7.85,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 53,
        "enhancers": 11360,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 7.99,
        "defensePct": 7.99,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 54,
        "enhancers": 11760,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 8.15,
        "defensePct": 8.15,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 55,
        "enhancers": 12160,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 8.3,
        "defensePct": 8.3,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 56,
        "enhancers": 12560,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 8.45,
        "defensePct": 8.45,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 57,
        "enhancers": 12960,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 8.6,
        "defensePct": 8.6,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 58,
        "enhancers": 13360,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 8.75,
        "defensePct": 8.75,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 59,
        "enhancers": 13760,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 8.9,
        "defensePct": 8.9,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 60,
        "enhancers": 14240,
        "drug1": 464,
        "drug2": 104,
        "drug3": 32,
        "attackPct": 9.05,
        "defensePct": 9.05,
        "btAttackPct": 8.44,
        "btDefensePct": 8.44
      },
      {
        "level": 61,
        "enhancers": 20240,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 9.2,
        "defensePct": 9.2,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 62,
        "enhancers": 20900,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 9.35,
        "defensePct": 9.35,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 63,
        "enhancers": 21560,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 9.5,
        "defensePct": 9.5,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 64,
        "enhancers": 22220,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 9.66,
        "defensePct": 9.66,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 65,
        "enhancers": 22880,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 9.8,
        "defensePct": 9.8,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 66,
        "enhancers": 23540,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 9.95,
        "defensePct": 9.95,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 67,
        "enhancers": 24200,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 10.11,
        "defensePct": 10.11,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 68,
        "enhancers": 24860,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 10.26,
        "defensePct": 10.26,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 69,
        "enhancers": 25520,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 10.4,
        "defensePct": 10.4,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 70,
        "enhancers": 26180,
        "drug1": 730,
        "drug2": 170,
        "drug3": 80,
        "attackPct": 10.56,
        "defensePct": 10.56,
        "btAttackPct": 11.89,
        "btDefensePct": 11.89
      },
      {
        "level": 71,
        "enhancers": 26840,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 10.71,
        "defensePct": 10.71,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 72,
        "enhancers": 27500,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 10.86,
        "defensePct": 10.86,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 73,
        "enhancers": 28160,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 11.01,
        "defensePct": 11.01,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 74,
        "enhancers": 28820,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 11.16,
        "defensePct": 11.16,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 75,
        "enhancers": 29480,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 11.31,
        "defensePct": 11.31,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 76,
        "enhancers": 30140,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 11.47,
        "defensePct": 11.47,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 77,
        "enhancers": 30800,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 11.62,
        "defensePct": 11.62,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 78,
        "enhancers": 31460,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 11.76,
        "defensePct": 11.76,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 79,
        "enhancers": 32120,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 11.92,
        "defensePct": 11.92,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 80,
        "enhancers": 33000,
        "drug1": 880,
        "drug2": 200,
        "drug3": 120,
        "attackPct": 12.07,
        "defensePct": 12.07,
        "btAttackPct": 16.68,
        "btDefensePct": 16.68
      }
    ],
    "skills": [
      {
        "level": 1,
        "valuePct": 15.0,
        "bp": 4050
      },
      {
        "level": 2,
        "valuePct": 17.0,
        "bp": 14175
      },
      {
        "level": 3,
        "valuePct": 19.0,
        "bp": 24300
      },
      {
        "level": 4,
        "valuePct": 21.0,
        "bp": 34425
      },
      {
        "level": 5,
        "valuePct": 23.0,
        "bp": 44550
      },
      {
        "level": 6,
        "valuePct": 25.0,
        "bp": 54675
      },
      {
        "level": 7,
        "valuePct": 27.0,
        "bp": 64800
      },
      {
        "level": 8,
        "valuePct": 30.0,
        "bp": 74925
      },
      {
        "level": 9,
        "valuePct": 30.0,
        "bp": 85050
      },
      {
        "level": 10,
        "valuePct": 30.0,
        "bp": 95175
      }
    ]
  },
  {
    "id": "wesker",
    "name": "Albert Wesker",
    "abilityEs": "Gambito",
    "abilityEn": "Gambit",
    "abilityJa": "先手必勝の策",
    "activeSkill": {
      "nameEs": "Jaque mate",
      "nameEn": "Checkmate",
      "nameJa": "チェックメイト",
      "flavorEs": "Moviliza las tropas disponibles para cumplir el objetivo y lidera las unidades con mano firme.",
      "flavorEn": "Mobilizes all available troops for the sake of nefarious purposes, and leads the squad to battle with unflinching orders.",
      "flavorJa": "目的の達成に向けて兵士を動員し、揺るぎない指揮で部隊を率いる。",
      "effectEs": "Durante {dur}, la Capacidad de unidades desplegadas aumenta en {v1} tropas.",
      "effectEn": "Increases the Squad Deployment Capacity by {v1} troops for {dur}.",
      "effectJa": "{dur}の間、出撃部隊収容人数が{v1}人上昇する。",
      "durationHours": 2,
      "cooldownHours": 20,
      "valueMode": "flat"
    },
    "isMaster": true,
    "maxLevel": 100,
    "maxSkillLevel": 10,
    "skillIcon": "/icons/skill/Icon_VillainSkill_103.webp",
    "portrait": "/operativos/character-AlbertWesker-visual.webp",
    "levels": [
      {
        "level": 1,
        "enhancers": 0,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 0.17,
        "defensePct": 0.17,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 2,
        "enhancers": 500,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 0.34,
        "defensePct": 0.34,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 3,
        "enhancers": 550,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 0.5,
        "defensePct": 0.5,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 4,
        "enhancers": 600,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 0.67,
        "defensePct": 0.67,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 5,
        "enhancers": 650,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 0.84,
        "defensePct": 0.84,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 6,
        "enhancers": 700,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 1.01,
        "defensePct": 1.01,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 7,
        "enhancers": 750,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 1.17,
        "defensePct": 1.17,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 8,
        "enhancers": 800,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 1.34,
        "defensePct": 1.34,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 9,
        "enhancers": 850,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 1.51,
        "defensePct": 1.51,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 10,
        "enhancers": 925,
        "drug1": 35,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 1.68,
        "defensePct": 1.68,
        "btAttackPct": 1.18,
        "btDefensePct": 1.18
      },
      {
        "level": 11,
        "enhancers": 1000,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 1.84,
        "defensePct": 1.84,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 12,
        "enhancers": 1075,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 2.01,
        "defensePct": 2.01,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 13,
        "enhancers": 1150,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 2.18,
        "defensePct": 2.18,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 14,
        "enhancers": 1225,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 2.35,
        "defensePct": 2.35,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 15,
        "enhancers": 1300,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 2.51,
        "defensePct": 2.51,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 16,
        "enhancers": 1375,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 2.68,
        "defensePct": 2.68,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 17,
        "enhancers": 1450,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 2.85,
        "defensePct": 2.85,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 18,
        "enhancers": 1525,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 3.02,
        "defensePct": 3.02,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 19,
        "enhancers": 1600,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 3.18,
        "defensePct": 3.18,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 20,
        "enhancers": 1700,
        "drug1": 70,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 3.35,
        "defensePct": 3.35,
        "btAttackPct": 2.35,
        "btDefensePct": 2.35
      },
      {
        "level": 21,
        "enhancers": 1800,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 3.52,
        "defensePct": 3.52,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 22,
        "enhancers": 1900,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 3.69,
        "defensePct": 3.69,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 23,
        "enhancers": 2000,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 3.85,
        "defensePct": 3.85,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 24,
        "enhancers": 2100,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 4.02,
        "defensePct": 4.02,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 25,
        "enhancers": 2200,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 4.19,
        "defensePct": 4.19,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 26,
        "enhancers": 2300,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 4.36,
        "defensePct": 4.36,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 27,
        "enhancers": 2400,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 4.53,
        "defensePct": 4.53,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 28,
        "enhancers": 2500,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 4.69,
        "defensePct": 4.69,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 29,
        "enhancers": 2600,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 4.86,
        "defensePct": 4.86,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 30,
        "enhancers": 2750,
        "drug1": 110,
        "drug2": 15,
        "drug3": 0,
        "attackPct": 5.03,
        "defensePct": 5.03,
        "btAttackPct": 3.82,
        "btDefensePct": 3.82
      },
      {
        "level": 31,
        "enhancers": 4640,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 5.2,
        "defensePct": 5.2,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 32,
        "enhancers": 4880,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 5.36,
        "defensePct": 5.36,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 33,
        "enhancers": 5120,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 5.53,
        "defensePct": 5.53,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 34,
        "enhancers": 5360,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 5.7,
        "defensePct": 5.7,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 35,
        "enhancers": 5600,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 5.87,
        "defensePct": 5.87,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 36,
        "enhancers": 5840,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 6.03,
        "defensePct": 6.03,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 37,
        "enhancers": 6080,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 6.2,
        "defensePct": 6.2,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 38,
        "enhancers": 6320,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 6.37,
        "defensePct": 6.37,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 39,
        "enhancers": 6560,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 6.54,
        "defensePct": 6.54,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 40,
        "enhancers": 6880,
        "drug1": 232,
        "drug2": 56,
        "drug3": 0,
        "attackPct": 6.7,
        "defensePct": 6.7,
        "btAttackPct": 5.29,
        "btDefensePct": 5.29
      },
      {
        "level": 41,
        "enhancers": 7200,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 6.87,
        "defensePct": 6.87,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 42,
        "enhancers": 7520,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 7.04,
        "defensePct": 7.04,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 43,
        "enhancers": 7840,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 7.21,
        "defensePct": 7.21,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 44,
        "enhancers": 8160,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 7.37,
        "defensePct": 7.37,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 45,
        "enhancers": 8480,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 7.54,
        "defensePct": 7.54,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 46,
        "enhancers": 8800,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 7.71,
        "defensePct": 7.71,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 47,
        "enhancers": 9120,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 7.88,
        "defensePct": 7.88,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 48,
        "enhancers": 9440,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 8.04,
        "defensePct": 8.04,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 49,
        "enhancers": 9760,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 8.21,
        "defensePct": 8.21,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 50,
        "enhancers": 10160,
        "drug1": 352,
        "drug2": 80,
        "drug3": 16,
        "attackPct": 8.38,
        "defensePct": 8.38,
        "btAttackPct": 7.06,
        "btDefensePct": 7.06
      },
      {
        "level": 51,
        "enhancers": 10560,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 8.55,
        "defensePct": 8.55,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 52,
        "enhancers": 10960,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 8.72,
        "defensePct": 8.72,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 53,
        "enhancers": 11360,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 8.88,
        "defensePct": 8.88,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 54,
        "enhancers": 11760,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 9.05,
        "defensePct": 9.05,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 55,
        "enhancers": 12160,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 9.22,
        "defensePct": 9.22,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 56,
        "enhancers": 12560,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 9.39,
        "defensePct": 9.39,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 57,
        "enhancers": 12960,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 9.55,
        "defensePct": 9.55,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 58,
        "enhancers": 13360,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 9.72,
        "defensePct": 9.72,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 59,
        "enhancers": 13760,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 9.89,
        "defensePct": 9.89,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 60,
        "enhancers": 14240,
        "drug1": 464,
        "drug2": 104,
        "drug3": 32,
        "attackPct": 10.06,
        "defensePct": 10.06,
        "btAttackPct": 9.38,
        "btDefensePct": 9.38
      },
      {
        "level": 61,
        "enhancers": 20240,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 10.22,
        "defensePct": 10.22,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 62,
        "enhancers": 20900,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 10.39,
        "defensePct": 10.39,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 63,
        "enhancers": 21560,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 10.56,
        "defensePct": 10.56,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 64,
        "enhancers": 22220,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 10.73,
        "defensePct": 10.73,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 65,
        "enhancers": 22880,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 10.89,
        "defensePct": 10.89,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 66,
        "enhancers": 23540,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 11.06,
        "defensePct": 11.06,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 67,
        "enhancers": 24200,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 11.23,
        "defensePct": 11.23,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 68,
        "enhancers": 24860,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 11.4,
        "defensePct": 11.4,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 69,
        "enhancers": 25520,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 11.56,
        "defensePct": 11.56,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 70,
        "enhancers": 26180,
        "drug1": 730,
        "drug2": 170,
        "drug3": 80,
        "attackPct": 11.73,
        "defensePct": 11.73,
        "btAttackPct": 13.21,
        "btDefensePct": 13.21
      },
      {
        "level": 71,
        "enhancers": 26840,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 11.9,
        "defensePct": 11.9,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 72,
        "enhancers": 27500,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 12.07,
        "defensePct": 12.07,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 73,
        "enhancers": 28160,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 12.23,
        "defensePct": 12.23,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 74,
        "enhancers": 28820,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 12.4,
        "defensePct": 12.4,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 75,
        "enhancers": 29480,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 12.57,
        "defensePct": 12.57,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 76,
        "enhancers": 30140,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 12.74,
        "defensePct": 12.74,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 77,
        "enhancers": 30800,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 12.91,
        "defensePct": 12.91,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 78,
        "enhancers": 31460,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 13.07,
        "defensePct": 13.07,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 79,
        "enhancers": 32120,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 13.24,
        "defensePct": 13.24,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 80,
        "enhancers": 33000,
        "drug1": 880,
        "drug2": 200,
        "drug3": 120,
        "attackPct": 13.41,
        "defensePct": 13.41,
        "btAttackPct": 18.53,
        "btDefensePct": 18.53
      },
      {
        "level": 81,
        "enhancers": 44660,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 13.58,
        "defensePct": 13.58,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 82,
        "enhancers": 45820,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 13.74,
        "defensePct": 13.74,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 83,
        "enhancers": 46980,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 13.91,
        "defensePct": 13.91,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 84,
        "enhancers": 48140,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 14.08,
        "defensePct": 14.08,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 85,
        "enhancers": 49300,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 14.25,
        "defensePct": 14.25,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 86,
        "enhancers": 50460,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 14.41,
        "defensePct": 14.41,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 87,
        "enhancers": 51620,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 14.58,
        "defensePct": 14.58,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 88,
        "enhancers": 52780,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 14.75,
        "defensePct": 14.75,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 89,
        "enhancers": 53940,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 14.92,
        "defensePct": 14.92,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 90,
        "enhancers": 55100,
        "drug1": 1463,
        "drug2": 288,
        "drug3": 200,
        "attackPct": 15.08,
        "defensePct": 15.08,
        "btAttackPct": 25.86,
        "btDefensePct": 25.86
      },
      {
        "level": 91,
        "enhancers": 56260,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 15.25,
        "defensePct": 15.25,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 92,
        "enhancers": 57420,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 15.42,
        "defensePct": 15.42,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 93,
        "enhancers": 58580,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 15.59,
        "defensePct": 15.59,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 94,
        "enhancers": 59740,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 15.75,
        "defensePct": 15.75,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 95,
        "enhancers": 60900,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 15.92,
        "defensePct": 15.92,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 96,
        "enhancers": 62060,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 16.09,
        "defensePct": 16.09,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 97,
        "enhancers": 63220,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 16.26,
        "defensePct": 16.26,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 98,
        "enhancers": 64380,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 16.42,
        "defensePct": 16.42,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 99,
        "enhancers": 65540,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 16.59,
        "defensePct": 16.59,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 100,
        "enhancers": 66990,
        "drug1": 1825,
        "drug2": 338,
        "drug3": 250,
        "attackPct": 16.76,
        "defensePct": 16.76,
        "btAttackPct": 35.68,
        "btDefensePct": 35.68
      }
    ],
    "skills": [
      {
        "level": 1,
        "valuePct": 15.0,
        "bp": 4950
      },
      {
        "level": 2,
        "valuePct": 30.0,
        "bp": 17325
      },
      {
        "level": 3,
        "valuePct": 45.0,
        "bp": 29700
      },
      {
        "level": 4,
        "valuePct": 60.0,
        "bp": 42075
      },
      {
        "level": 5,
        "valuePct": 75.0,
        "bp": 54450
      },
      {
        "level": 6,
        "valuePct": 90.0,
        "bp": 66825
      },
      {
        "level": 7,
        "valuePct": 105.0,
        "bp": 79200
      },
      {
        "level": 8,
        "valuePct": 120.0,
        "bp": 91575
      },
      {
        "level": 9,
        "valuePct": 135.0,
        "bp": 103950
      },
      {
        "level": 10,
        "valuePct": 150.0,
        "bp": 116325
      }
    ]
  },
  {
    "id": "hunk",
    "name": "HUNK",
    "abilityEs": "El 4.º Superviviente (La Parca)",
    "abilityEn": "The 4th Survivor (Grim Reaper)",
    "abilityJa": "第4の生存者（死神）",
    "activeSkill": {
      "nameEs": "Halcón Nocturno",
      "nameEn": "Nighthawk",
      "nameJa": "ナイトホーク",
      "flavorEs": "Neutraliza a los enemigos con el apoyo de fuego de un helicóptero.",
      "flavorEn": "Suppresses the enemy with support fire from a helicopter.",
      "flavorJa": "ヘリコプターの攻撃支援を受けて敵を制圧する。",
      "effectEs": "Incrementa el poder de ataque de las unidades en {v1} durante {dur}.",
      "effectEn": "Increases squad Attack by {v1} for {dur}.",
      "effectJa": "{dur}の間、部隊攻撃力が{v1}増加する。",
      "durationHours": 2,
      "cooldownHours": 20,
      "valueMode": "pct"
    },
    "isMaster": true,
    "maxLevel": 100,
    "maxSkillLevel": 10,
    "skillIcon": "/icons/skill/Icon_VillainSkill_104.webp",
    "portrait": "/operativos/character-HUNK-visual.webp",
    "levels": [
      {
        "level": 1,
        "enhancers": 0,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 0.17,
        "defensePct": 0.17,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 2,
        "enhancers": 500,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 0.34,
        "defensePct": 0.34,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 3,
        "enhancers": 550,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 0.5,
        "defensePct": 0.5,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 4,
        "enhancers": 600,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 0.67,
        "defensePct": 0.67,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 5,
        "enhancers": 650,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 0.84,
        "defensePct": 0.84,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 6,
        "enhancers": 700,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 1.01,
        "defensePct": 1.01,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 7,
        "enhancers": 750,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 1.17,
        "defensePct": 1.17,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 8,
        "enhancers": 800,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 1.34,
        "defensePct": 1.34,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 9,
        "enhancers": 850,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 1.51,
        "defensePct": 1.51,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 10,
        "enhancers": 925,
        "drug1": 35,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 1.68,
        "defensePct": 1.68,
        "btAttackPct": 1.18,
        "btDefensePct": 1.18
      },
      {
        "level": 11,
        "enhancers": 1000,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 1.84,
        "defensePct": 1.84,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 12,
        "enhancers": 1075,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 2.01,
        "defensePct": 2.01,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 13,
        "enhancers": 1150,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 2.18,
        "defensePct": 2.18,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 14,
        "enhancers": 1225,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 2.35,
        "defensePct": 2.35,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 15,
        "enhancers": 1300,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 2.51,
        "defensePct": 2.51,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 16,
        "enhancers": 1375,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 2.68,
        "defensePct": 2.68,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 17,
        "enhancers": 1450,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 2.85,
        "defensePct": 2.85,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 18,
        "enhancers": 1525,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 3.02,
        "defensePct": 3.02,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 19,
        "enhancers": 1600,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 3.18,
        "defensePct": 3.18,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 20,
        "enhancers": 1700,
        "drug1": 70,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 3.35,
        "defensePct": 3.35,
        "btAttackPct": 2.35,
        "btDefensePct": 2.35
      },
      {
        "level": 21,
        "enhancers": 1800,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 3.52,
        "defensePct": 3.52,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 22,
        "enhancers": 1900,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 3.69,
        "defensePct": 3.69,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 23,
        "enhancers": 2000,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 3.85,
        "defensePct": 3.85,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 24,
        "enhancers": 2100,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 4.02,
        "defensePct": 4.02,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 25,
        "enhancers": 2200,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 4.19,
        "defensePct": 4.19,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 26,
        "enhancers": 2300,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 4.36,
        "defensePct": 4.36,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 27,
        "enhancers": 2400,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 4.53,
        "defensePct": 4.53,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 28,
        "enhancers": 2500,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 4.69,
        "defensePct": 4.69,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 29,
        "enhancers": 2600,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 4.86,
        "defensePct": 4.86,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 30,
        "enhancers": 2750,
        "drug1": 110,
        "drug2": 15,
        "drug3": 0,
        "attackPct": 5.03,
        "defensePct": 5.03,
        "btAttackPct": 3.82,
        "btDefensePct": 3.82
      },
      {
        "level": 31,
        "enhancers": 4640,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 5.2,
        "defensePct": 5.2,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 32,
        "enhancers": 4880,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 5.36,
        "defensePct": 5.36,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 33,
        "enhancers": 5120,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 5.53,
        "defensePct": 5.53,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 34,
        "enhancers": 5360,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 5.7,
        "defensePct": 5.7,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 35,
        "enhancers": 5600,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 5.87,
        "defensePct": 5.87,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 36,
        "enhancers": 5840,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 6.03,
        "defensePct": 6.03,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 37,
        "enhancers": 6080,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 6.2,
        "defensePct": 6.2,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 38,
        "enhancers": 6320,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 6.37,
        "defensePct": 6.37,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 39,
        "enhancers": 6560,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 6.54,
        "defensePct": 6.54,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 40,
        "enhancers": 6880,
        "drug1": 232,
        "drug2": 56,
        "drug3": 0,
        "attackPct": 6.7,
        "defensePct": 6.7,
        "btAttackPct": 5.29,
        "btDefensePct": 5.29
      },
      {
        "level": 41,
        "enhancers": 7200,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 6.87,
        "defensePct": 6.87,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 42,
        "enhancers": 7520,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 7.04,
        "defensePct": 7.04,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 43,
        "enhancers": 7840,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 7.21,
        "defensePct": 7.21,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 44,
        "enhancers": 8160,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 7.37,
        "defensePct": 7.37,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 45,
        "enhancers": 8480,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 7.54,
        "defensePct": 7.54,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 46,
        "enhancers": 8800,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 7.71,
        "defensePct": 7.71,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 47,
        "enhancers": 9120,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 7.88,
        "defensePct": 7.88,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 48,
        "enhancers": 9440,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 8.04,
        "defensePct": 8.04,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 49,
        "enhancers": 9760,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 8.21,
        "defensePct": 8.21,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 50,
        "enhancers": 10160,
        "drug1": 352,
        "drug2": 80,
        "drug3": 16,
        "attackPct": 8.38,
        "defensePct": 8.38,
        "btAttackPct": 7.06,
        "btDefensePct": 7.06
      },
      {
        "level": 51,
        "enhancers": 10560,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 8.55,
        "defensePct": 8.55,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 52,
        "enhancers": 10960,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 8.72,
        "defensePct": 8.72,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 53,
        "enhancers": 11360,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 8.88,
        "defensePct": 8.88,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 54,
        "enhancers": 11760,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 9.05,
        "defensePct": 9.05,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 55,
        "enhancers": 12160,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 9.22,
        "defensePct": 9.22,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 56,
        "enhancers": 12560,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 9.39,
        "defensePct": 9.39,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 57,
        "enhancers": 12960,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 9.55,
        "defensePct": 9.55,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 58,
        "enhancers": 13360,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 9.72,
        "defensePct": 9.72,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 59,
        "enhancers": 13760,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 9.89,
        "defensePct": 9.89,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 60,
        "enhancers": 14240,
        "drug1": 464,
        "drug2": 104,
        "drug3": 32,
        "attackPct": 10.06,
        "defensePct": 10.06,
        "btAttackPct": 9.38,
        "btDefensePct": 9.38
      },
      {
        "level": 61,
        "enhancers": 20240,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 10.22,
        "defensePct": 10.22,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 62,
        "enhancers": 20900,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 10.39,
        "defensePct": 10.39,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 63,
        "enhancers": 21560,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 10.56,
        "defensePct": 10.56,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 64,
        "enhancers": 22220,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 10.73,
        "defensePct": 10.73,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 65,
        "enhancers": 22880,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 10.89,
        "defensePct": 10.89,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 66,
        "enhancers": 23540,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 11.06,
        "defensePct": 11.06,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 67,
        "enhancers": 24200,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 11.23,
        "defensePct": 11.23,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 68,
        "enhancers": 24860,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 11.4,
        "defensePct": 11.4,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 69,
        "enhancers": 25520,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 11.56,
        "defensePct": 11.56,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 70,
        "enhancers": 26180,
        "drug1": 730,
        "drug2": 170,
        "drug3": 80,
        "attackPct": 11.73,
        "defensePct": 11.73,
        "btAttackPct": 13.21,
        "btDefensePct": 13.21
      },
      {
        "level": 71,
        "enhancers": 26840,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 11.9,
        "defensePct": 11.9,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 72,
        "enhancers": 27500,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 12.07,
        "defensePct": 12.07,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 73,
        "enhancers": 28160,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 12.23,
        "defensePct": 12.23,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 74,
        "enhancers": 28820,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 12.4,
        "defensePct": 12.4,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 75,
        "enhancers": 29480,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 12.57,
        "defensePct": 12.57,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 76,
        "enhancers": 30140,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 12.74,
        "defensePct": 12.74,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 77,
        "enhancers": 30800,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 12.91,
        "defensePct": 12.91,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 78,
        "enhancers": 31460,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 13.07,
        "defensePct": 13.07,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 79,
        "enhancers": 32120,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 13.24,
        "defensePct": 13.24,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 80,
        "enhancers": 33000,
        "drug1": 880,
        "drug2": 200,
        "drug3": 120,
        "attackPct": 13.41,
        "defensePct": 13.41,
        "btAttackPct": 18.53,
        "btDefensePct": 18.53
      },
      {
        "level": 81,
        "enhancers": 44660,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 13.58,
        "defensePct": 13.58,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 82,
        "enhancers": 45820,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 13.74,
        "defensePct": 13.74,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 83,
        "enhancers": 46980,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 13.91,
        "defensePct": 13.91,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 84,
        "enhancers": 48140,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 14.08,
        "defensePct": 14.08,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 85,
        "enhancers": 49300,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 14.25,
        "defensePct": 14.25,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 86,
        "enhancers": 50460,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 14.41,
        "defensePct": 14.41,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 87,
        "enhancers": 51620,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 14.58,
        "defensePct": 14.58,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 88,
        "enhancers": 52780,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 14.75,
        "defensePct": 14.75,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 89,
        "enhancers": 53940,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 14.92,
        "defensePct": 14.92,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 90,
        "enhancers": 55100,
        "drug1": 1463,
        "drug2": 288,
        "drug3": 200,
        "attackPct": 15.08,
        "defensePct": 15.08,
        "btAttackPct": 25.86,
        "btDefensePct": 25.86
      },
      {
        "level": 91,
        "enhancers": 56260,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 15.25,
        "defensePct": 15.25,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 92,
        "enhancers": 57420,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 15.42,
        "defensePct": 15.42,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 93,
        "enhancers": 58580,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 15.59,
        "defensePct": 15.59,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 94,
        "enhancers": 59740,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 15.75,
        "defensePct": 15.75,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 95,
        "enhancers": 60900,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 15.92,
        "defensePct": 15.92,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 96,
        "enhancers": 62060,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 16.09,
        "defensePct": 16.09,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 97,
        "enhancers": 63220,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 16.26,
        "defensePct": 16.26,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 98,
        "enhancers": 64380,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 16.42,
        "defensePct": 16.42,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 99,
        "enhancers": 65540,
        "drug1": 0,
        "drug2": 0,
        "drug3": 0,
        "attackPct": 16.59,
        "defensePct": 16.59,
        "btAttackPct": 0,
        "btDefensePct": 0
      },
      {
        "level": 100,
        "enhancers": 66990,
        "drug1": 1825,
        "drug2": 338,
        "drug3": 250,
        "attackPct": 16.76,
        "defensePct": 16.76,
        "btAttackPct": 35.68,
        "btDefensePct": 35.68
      }
    ],
    "skills": [
      {
            "level": 1,
            "valuePct": 2.5,
            "bp": 4950
      },
      {
            "level": 2,
            "valuePct": 3.0,
            "bp": 17325
      },
      {
            "level": 3,
            "valuePct": 3.5,
            "bp": 29700
      },
      {
            "level": 4,
            "valuePct": 4.0,
            "bp": 42075
      },
      {
            "level": 5,
            "valuePct": 5.0,
            "bp": 54450
      },
      {
            "level": 6,
            "valuePct": 6.0,
            "bp": 66825
      },
      {
            "level": 7,
            "valuePct": 7.0,
            "bp": 79200
      },
      {
            "level": 8,
            "valuePct": 8.0,
            "bp": 91575
      },
      {
            "level": 9,
            "valuePct": 9.0,
            "bp": 103950
      },
      {
            "level": 10,
            "valuePct": 10.0,
            "bp": 116325
      }
]
  }
];

export const AWAKENING_GRADES: AwakeningGradeRule[] = [
  {
    "grade": "Common",
    "requiredLevel": 1,
    "growthCapRatioPct": 15,
    "standard": {
      "increase": 70,
      "decrease": 25,
      "unchanged": 5
    },
    "advanced": {
      "increase": 90,
      "decrease": 5,
      "unchanged": 5
    }
  },
  {
    "grade": "Advanced",
    "requiredLevel": 20,
    "growthCapRatioPct": 30,
    "standard": {
      "increase": 55,
      "decrease": 40,
      "unchanged": 5
    },
    "advanced": {
      "increase": 80,
      "decrease": 15,
      "unchanged": 5
    }
  },
  {
    "grade": "Rare",
    "requiredLevel": 30,
    "growthCapRatioPct": 50,
    "standard": {
      "increase": 40,
      "decrease": 55,
      "unchanged": 5
    },
    "advanced": {
      "increase": 65,
      "decrease": 30,
      "unchanged": 5
    }
  },
  {
    "grade": "Epic",
    "requiredLevel": 40,
    "growthCapRatioPct": 75,
    "standard": {
      "increase": 25,
      "decrease": 70,
      "unchanged": 5
    },
    "advanced": {
      "increase": 50,
      "decrease": 45,
      "unchanged": 5
    }
  },
  {
    "grade": "Legendary",
    "requiredLevel": 50,
    "growthCapRatioPct": 100,
    "standard": {
      "increase": 15,
      "decrease": 80,
      "unchanged": 5
    },
    "advanced": {
      "increase": 35,
      "decrease": 60,
      "unchanged": 5
    }
  }
];

export const calculateVillainCost = (villainId: 'krauser' | 'excella' | 'wesker' | 'hunk', currentLevel: number, targetLevel: number) => {
  const v = VILLAINS_DATA.find(x => x.id === villainId) ?? VILLAINS_DATA[0];
  const from = Math.max(1, Math.min(v.maxLevel, currentLevel));
  const to = Math.max(from, Math.min(v.maxLevel, targetLevel));
  let enhancers = 0;
  let drug1 = 0;
  let drug2 = 0;
  let drug3 = 0;
  for (const row of v.levels) {
    if (row.level > from && row.level <= to) {
      enhancers += row.enhancers;
      drug1 += row.drug1;
      drug2 += row.drug2;
      drug3 += row.drug3;
    }
  }
  return { enhancers, drug1, drug2, drug3 };
};
