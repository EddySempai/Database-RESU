// src/data/llaverosProgression.ts
// Datos oficiales de progresión, EXP por paso/acumulada y poder de combate (CP) de Llaveros (v1.12.0)

export interface KeyringCombatPowerStats {
  tier: 'Common' | 'Advanced' | 'Rare' | 'Epic' | 'Legendary';
  tierEs: string;
  tierEn: string;
  tierJa: string;
  color: string;
  badge: string;
  slots: string;
  slotsEn: string;
  slotsJa: string;
  cpLv10: number;
  cpLv20: number;
  cpLv30: number;
}

export interface KeyringLevelPoint {
  level: number;
  stepExp: number;
  cumulativeExp: number;
  cp: Record<'Common' | 'Advanced' | 'Rare' | 'Epic' | 'Legendary', number>;
}

export const KEYRING_TOTAL_EXP_V112 = 3_049_306;
export const KEYRING_TOTAL_EXP_V110 = 1_560_390;

export const KEYRING_LEVEL_CURVE: KeyringLevelPoint[] = [
  { level: 1, stepExp: 0, cumulativeExp: 0, cp: { Common: 10_560, Advanced: 26_400, Rare: 36_900, Epic: 59_850, Legendary: 70_980 } },
  { level: 2, stepExp: 320, cumulativeExp: 320, cp: { Common: 11_460, Advanced: 28_440, Rare: 39_900, Epic: 65_130, Legendary: 77_340 } },
  { level: 3, stepExp: 680, cumulativeExp: 1_000, cp: { Common: 12_360, Advanced: 30_480, Rare: 42_900, Epic: 70_410, Legendary: 83_700 } },
  { level: 4, stepExp: 1_080, cumulativeExp: 2_080, cp: { Common: 13_260, Advanced: 32_520, Rare: 45_900, Epic: 75_690, Legendary: 90_060 } },
  { level: 5, stepExp: 1_520, cumulativeExp: 3_600, cp: { Common: 14_160, Advanced: 34_560, Rare: 48_900, Epic: 80_970, Legendary: 96_420 } },
  { level: 6, stepExp: 3_000, cumulativeExp: 6_600, cp: { Common: 15_060, Advanced: 36_600, Rare: 51_900, Epic: 86_250, Legendary: 102_780 } },
  { level: 7, stepExp: 3_780, cumulativeExp: 10_380, cp: { Common: 15_960, Advanced: 38_640, Rare: 54_900, Epic: 91_530, Legendary: 109_140 } },
  { level: 8, stepExp: 4_620, cumulativeExp: 15_000, cp: { Common: 16_860, Advanced: 40_680, Rare: 57_900, Epic: 96_810, Legendary: 115_500 } },
  { level: 9, stepExp: 5_520, cumulativeExp: 20_520, cp: { Common: 17_760, Advanced: 42_720, Rare: 60_900, Epic: 102_090, Legendary: 121_860 } },
  { level: 10, stepExp: 6_480, cumulativeExp: 27_000, cp: { Common: 18_660, Advanced: 44_760, Rare: 63_900, Epic: 107_370, Legendary: 128_220 } },
  { level: 11, stepExp: 15_313, cumulativeExp: 42_313, cp: { Common: 19_586, Advanced: 46_980, Rare: 67_070, Epic: 112_696, Legendary: 134_580 } },
  { level: 12, stepExp: 17_518, cumulativeExp: 59_831, cp: { Common: 22_720, Advanced: 54_499, Rare: 77_803, Epic: 130_731, Legendary: 156_118 } },
  { level: 13, stepExp: 19_845, cumulativeExp: 79_676, cp: { Common: 28_063, Advanced: 67_316, Rare: 96_101, Epic: 161_476, Legendary: 192_833 } },
  { level: 14, stepExp: 22_295, cumulativeExp: 101_971, cp: { Common: 35_615, Advanced: 85_431, Rare: 121_963, Epic: 204_932, Legendary: 244_727 } },
  { level: 15, stepExp: 24_868, cumulativeExp: 126_839, cp: { Common: 45_376, Advanced: 108_845, Rare: 155_388, Epic: 261_096, Legendary: 311_798 } },
  { level: 16, stepExp: 48_234, cumulativeExp: 175_073, cp: { Common: 57_346, Advanced: 137_557, Rare: 196_378, Epic: 329_971, Legendary: 394_047 } },
  { level: 17, stepExp: 53_165, cumulativeExp: 228_238, cp: { Common: 71_525, Advanced: 171_567, Rare: 244_932, Epic: 411_555, Legendary: 491_474 } },
  { level: 18, stepExp: 58_310, cumulativeExp: 286_548, cp: { Common: 87_912, Advanced: 210_876, Rare: 301_050, Epic: 505_848, Legendary: 604_078 } },
  { level: 19, stepExp: 63_669, cumulativeExp: 350_217, cp: { Common: 106_508, Advanced: 255_483, Rare: 364_731, Epic: 612_851, Legendary: 731_860 } },
  { level: 20, stepExp: 69_243, cumulativeExp: 419_460, cp: { Common: 127_314, Advanced: 305_389, Rare: 435_978, Epic: 732_565, Legendary: 874_821 } },
  { level: 21, stepExp: 131_305, cumulativeExp: 550_765, cp: { Common: 150_328, Advanced: 360_593, Rare: 514_787, Epic: 864_988, Legendary: 1_032_958 } },
  { level: 22, stepExp: 141_809, cumulativeExp: 692_574, cp: { Common: 175_550, Advanced: 421_095, Rare: 601_161, Epic: 1_010_120, Legendary: 1_206_274 } },
  { level: 23, stepExp: 152_689, cumulativeExp: 845_263, cp: { Common: 202_982, Advanced: 486_896, Rare: 695_100, Epic: 1_167_963, Legendary: 1_394_768 } },
  { level: 24, stepExp: 163_943, cumulativeExp: 1_009_206, cp: { Common: 232_623, Advanced: 557_995, Rare: 796_602, Epic: 1_338_515, Legendary: 1_598_439 } },
  { level: 25, stepExp: 175_573, cumulativeExp: 1_184_779, cp: { Common: 264_472, Advanced: 634_393, Rare: 905_668, Epic: 1_521_777, Legendary: 1_817_288 } },
  { level: 26, stepExp: 328_262, cumulativeExp: 1_513_041, cp: { Common: 298_530, Advanced: 716_088, Rare: 1_022_298, Epic: 1_717_748, Legendary: 2_051_315 } },
  { level: 27, stepExp: 349_927, cumulativeExp: 1_862_968, cp: { Common: 334_797, Advanced: 803_082, Rare: 1_146_492, Epic: 1_926_429, Legendary: 2_300_519 } },
  { level: 28, stepExp: 372_249, cumulativeExp: 2_235_217, cp: { Common: 373_273, Advanced: 895_375, Rare: 1_278_250, Epic: 2_147_820, Legendary: 2_564_902 } },
  { level: 29, stepExp: 395_227, cumulativeExp: 2_630_444, cp: { Common: 413_958, Advanced: 992_966, Rare: 1_417_572, Epic: 2_381_921, Legendary: 2_844_462 } },
  { level: 30, stepExp: 418_862, cumulativeExp: 3_049_306, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 3_139_200 } },
];

export const KEYRING_COMBAT_POWER: KeyringCombatPowerStats[] = [
  {
    tier: 'Common',
    tierEs: 'Común',
    tierEn: 'Common',
    tierJa: 'コモン',
    color: '#94a3b8',
    badge: 'bg-slate-500/20 text-slate-300 border-slate-500/30',
    slots: '1 ranura equipable',
    slotsEn: '1 equippable slot',
    slotsJa: '装備スロット 1',
    cpLv10: 18_660,
    cpLv20: 127_314,
    cpLv30: 456_851
  },
  {
    tier: 'Advanced',
    tierEs: 'Poco Común',
    tierEn: 'Advanced',
    tierJa: 'アンコモン',
    color: '#22c55e',
    badge: 'bg-green-500/20 text-green-300 border-green-500/30',
    slots: '2 ranuras equipables',
    slotsEn: '2 equippable slots',
    slotsJa: '装備スロット 2',
    cpLv10: 44_760,
    cpLv20: 305_389,
    cpLv30: 1_095_855
  },
  {
    tier: 'Rare',
    tierEs: 'Raro',
    tierEn: 'Rare',
    tierJa: 'レア',
    color: '#3b82f6',
    badge: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    slots: '2 a 3 ranuras equipables',
    slotsEn: '2-3 equippable slots',
    slotsJa: '装備スロット 2〜3',
    cpLv10: 63_900,
    cpLv20: 435_978,
    cpLv30: 1_564_459
  },
  {
    tier: 'Epic',
    tierEs: 'Épico',
    tierEn: 'Epic',
    tierJa: 'エピック',
    color: '#a855f7',
    badge: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
    slots: '3 a 4 ranuras equipables',
    slotsEn: '3-4 equippable slots',
    slotsJa: '装備スロット 3〜4',
    cpLv10: 107_370,
    cpLv20: 732_565,
    cpLv30: 2_628_731
  },
  {
    tier: 'Legendary',
    tierEs: 'Legendario',
    tierEn: 'Legendary',
    tierJa: 'レジェンダリー',
    color: '#f59e0b',
    badge: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    slots: '3 a 4 ranuras equipables',
    slotsEn: '3-4 equippable slots',
    slotsJa: '装備スロット 3〜4',
    cpLv10: 128_220,
    cpLv20: 874_821,
    cpLv30: 3_139_200
  }
];

export interface KeyringExpMilestone {
  level: number;
  stepExp: number;
  cumulativeExp: number;
  expDifference: number;
  description: string;
  descriptionEn: string;
  descriptionJa: string;
}

export const KEYRING_EXP_MILESTONES: KeyringExpMilestone[] = [
  {
    level: 10,
    stepExp: 6_480,
    cumulativeExp: 27_000,
    expDifference: 27_000,
    description: 'Primer escalón (Nv. 1→10: 27,000 EXP acumulada; paso Nv. 9→10: 6,480 EXP). Se mantiene sin cambios respecto a v1.10.1.',
    descriptionEn: 'First milestone (Lv. 1→10: 27,000 cumulative EXP; Lv. 9→10 step: 6,480 EXP). Unchanged from v1.10.1.',
    descriptionJa: '第1マイルストーン（Lv.1→10累計: 27,000 EXP / Lv.9→10単体: 6,480 EXP）。v1.10.1から変更なし。'
  },
  {
    level: 20,
    stepExp: 69_243,
    cumulativeExp: 419_460,
    expDifference: 392_460,
    description: 'Nivel medio reescalado en v1.12.0 (paso Nv. 19→20: 69,243 EXP; antes 43,600). El Poder Legendario salta a 874,821 CP.',
    descriptionEn: 'Mid milestone rescaled in v1.12.0 (Lv. 19→20 step: 69,243 EXP; previously 43,600). Legendary CP reaches 874,821 CP.',
    descriptionJa: 'v1.12.0で再調整された中間段階（Lv.19→20単体: 69,243 EXP / 旧43,600）。レジェンダリー戦力は874,821 CPに上昇。'
  },
  {
    level: 30,
    stepExp: 418_862,
    cumulativeExp: 3_049_306,
    expDifference: 2_629_846,
    description: 'Nivel Máximo v1.12.0: 3,049,306 EXP acumulada (paso Nv. 29→30: 418,862 EXP; en v1.10.1 era 1,560,390 acum. / 193,790 paso). CP Legendario: 3,139,200.',
    descriptionEn: 'Maximum Level v1.12.0: 3,049,306 cumulative EXP (Lv. 29→30 step: 418,862 EXP; v1.10.1 was 1,560,390 cum. / 193,790 step). Legendary CP: 3,139,200.',
    descriptionJa: 'v1.12.0最大レベル: 累計3,049,306 EXP（Lv.29→30単体: 418,862 EXP / 旧v1.10.1は累計1,560,390）。レジェンダリー最大戦力: 3,139,200 CP。'
  }
];

export const KEYRING_CREATION_PROBABILITY = [20, 20, 20, 20, 20]; // 20% cada slot V1..V5
