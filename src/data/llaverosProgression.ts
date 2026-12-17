// src/data/llaverosProgression.ts
// Datos oficiales de progresión, EXP por paso/acumulada y poder de combate (CP) de Llaveros (v1.13.1 — Legendario Nv. 100)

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
  maxLevel: number;
  cpLv10: number;
  cpLv20: number;
  cpLv30: number;
  cpLv100?: number;
}

export interface KeyringLevelPoint {
  level: number;
  stepExp: number;
  cumulativeExp: number;
  cp: Record<'Common' | 'Advanced' | 'Rare' | 'Epic' | 'Legendary', number>;
}

export const KEYRING_TOTAL_EXP_V113_LEGENDARY = 53_000_045;
export const KEYRING_TOTAL_EXP_V112 = 3_049_306;
export const KEYRING_TOTAL_EXP_V110 = 1_560_390;

export const KEYRING_EXP_ITEMS = [
  { tier: 'Common', exp: 10, labelEs: 'Material EXP Llavero (10 EXP)', labelEn: '10 Keyring Level Up EXP', labelJa: 'キーリング強化EXP 10' },
  { tier: 'Advanced', exp: 100, labelEs: 'Material EXP Llavero (100 EXP)', labelEn: '100 Keyring Level Up EXP', labelJa: 'キーリング強化EXP 100' },
  { tier: 'Rare', exp: 1_000, labelEs: 'Material EXP Llavero (1,000 EXP)', labelEn: '1,000 Keyring Level Up EXP', labelJa: 'キーリング強化EXP 1,000', isNew: true },
  { tier: 'Epic', exp: 10_000, labelEs: 'Material EXP Llavero (10,000 EXP)', labelEn: '10,000 Keyring Level Up EXP', labelJa: 'キーリング強化EXP 10,000', isNew: true },
  { tier: 'Legendary', exp: 100_000, labelEs: 'Material EXP Llavero (100,000 EXP)', labelEn: '100,000 Keyring Level Up EXP', labelJa: 'キーリング強化EXP 100,000', isNew: true },
];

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
  { level: 31, stepExp: 499_000, cumulativeExp: 3_548_306, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 3_433_938 } },
  { level: 32, stepExp: 499_000, cumulativeExp: 4_047_306, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 3_728_676 } },
  { level: 33, stepExp: 499_000, cumulativeExp: 4_546_306, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 4_023_414 } },
  { level: 34, stepExp: 499_000, cumulativeExp: 5_045_306, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 4_318_152 } },
  { level: 35, stepExp: 586_903, cumulativeExp: 5_632_209, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 4_612_890 } },
  { level: 36, stepExp: 529_000, cumulativeExp: 6_161_209, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 4_907_628 } },
  { level: 37, stepExp: 529_000, cumulativeExp: 6_690_209, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 5_202_366 } },
  { level: 38, stepExp: 529_000, cumulativeExp: 7_219_209, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 5_497_104 } },
  { level: 39, stepExp: 529_000, cumulativeExp: 7_748_209, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 5_791_842 } },
  { level: 40, stepExp: 618_403, cumulativeExp: 8_366_612, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 6_086_580 } },
  { level: 41, stepExp: 559_000, cumulativeExp: 8_925_612, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 6_381_318 } },
  { level: 42, stepExp: 559_000, cumulativeExp: 9_484_612, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 6_676_056 } },
  { level: 43, stepExp: 559_000, cumulativeExp: 10_043_612, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 6_970_794 } },
  { level: 44, stepExp: 559_000, cumulativeExp: 10_602_612, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 7_265_532 } },
  { level: 45, stepExp: 649_903, cumulativeExp: 11_252_515, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 7_560_270 } },
  { level: 46, stepExp: 589_000, cumulativeExp: 11_841_515, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 7_855_008 } },
  { level: 47, stepExp: 589_000, cumulativeExp: 12_430_515, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 8_149_746 } },
  { level: 48, stepExp: 589_000, cumulativeExp: 13_019_515, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 8_444_484 } },
  { level: 49, stepExp: 589_000, cumulativeExp: 13_608_515, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 8_739_222 } },
  { level: 50, stepExp: 681_403, cumulativeExp: 14_289_918, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 9_033_960 } },
  { level: 51, stepExp: 619_000, cumulativeExp: 14_908_918, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 9_328_698 } },
  { level: 52, stepExp: 619_000, cumulativeExp: 15_527_918, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 9_623_436 } },
  { level: 53, stepExp: 619_000, cumulativeExp: 16_146_918, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 9_918_174 } },
  { level: 54, stepExp: 619_000, cumulativeExp: 16_765_918, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 10_212_912 } },
  { level: 55, stepExp: 712_903, cumulativeExp: 17_478_821, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 10_507_650 } },
  { level: 56, stepExp: 649_000, cumulativeExp: 18_127_821, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 10_802_388 } },
  { level: 57, stepExp: 649_000, cumulativeExp: 18_776_821, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 11_097_126 } },
  { level: 58, stepExp: 649_000, cumulativeExp: 19_425_821, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 11_391_864 } },
  { level: 59, stepExp: 649_000, cumulativeExp: 20_074_821, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 11_686_602 } },
  { level: 60, stepExp: 744_403, cumulativeExp: 20_819_224, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 11_981_340 } },
  { level: 61, stepExp: 679_000, cumulativeExp: 21_498_224, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 12_276_078 } },
  { level: 62, stepExp: 679_000, cumulativeExp: 22_177_224, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 12_570_816 } },
  { level: 63, stepExp: 679_000, cumulativeExp: 22_856_224, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 12_865_554 } },
  { level: 64, stepExp: 679_000, cumulativeExp: 23_535_224, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 13_160_292 } },
  { level: 65, stepExp: 775_903, cumulativeExp: 24_311_127, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 13_455_030 } },
  { level: 66, stepExp: 709_000, cumulativeExp: 25_020_127, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 13_749_768 } },
  { level: 67, stepExp: 709_000, cumulativeExp: 25_729_127, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 14_044_506 } },
  { level: 68, stepExp: 709_000, cumulativeExp: 26_438_127, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 14_339_244 } },
  { level: 69, stepExp: 709_000, cumulativeExp: 27_147_127, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 14_633_982 } },
  { level: 70, stepExp: 807_403, cumulativeExp: 27_954_530, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 14_928_720 } },
  { level: 71, stepExp: 739_000, cumulativeExp: 28_693_530, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 15_223_458 } },
  { level: 72, stepExp: 739_000, cumulativeExp: 29_432_530, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 15_518_196 } },
  { level: 73, stepExp: 739_000, cumulativeExp: 30_171_530, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 15_812_934 } },
  { level: 74, stepExp: 739_000, cumulativeExp: 30_910_530, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 16_107_672 } },
  { level: 75, stepExp: 838_903, cumulativeExp: 31_749_433, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 16_402_410 } },
  { level: 76, stepExp: 769_000, cumulativeExp: 32_518_433, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 16_697_148 } },
  { level: 77, stepExp: 769_000, cumulativeExp: 33_287_433, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 16_991_886 } },
  { level: 78, stepExp: 769_000, cumulativeExp: 34_056_433, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 17_286_624 } },
  { level: 79, stepExp: 769_000, cumulativeExp: 34_825_433, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 17_581_362 } },
  { level: 80, stepExp: 870_403, cumulativeExp: 35_695_836, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 17_876_100 } },
  { level: 81, stepExp: 799_000, cumulativeExp: 36_494_836, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 18_170_838 } },
  { level: 82, stepExp: 799_000, cumulativeExp: 37_293_836, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 18_465_576 } },
  { level: 83, stepExp: 799_000, cumulativeExp: 38_092_836, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 18_760_314 } },
  { level: 84, stepExp: 799_000, cumulativeExp: 38_891_836, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 19_055_052 } },
  { level: 85, stepExp: 901_903, cumulativeExp: 39_793_739, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 19_349_790 } },
  { level: 86, stepExp: 829_000, cumulativeExp: 40_622_739, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 19_644_528 } },
  { level: 87, stepExp: 829_000, cumulativeExp: 41_451_739, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 19_939_266 } },
  { level: 88, stepExp: 829_000, cumulativeExp: 42_280_739, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 20_234_004 } },
  { level: 89, stepExp: 829_000, cumulativeExp: 43_109_739, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 20_528_742 } },
  { level: 90, stepExp: 933_403, cumulativeExp: 44_043_142, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 20_823_480 } },
  { level: 91, stepExp: 859_000, cumulativeExp: 44_902_142, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 21_118_218 } },
  { level: 92, stepExp: 859_000, cumulativeExp: 45_761_142, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 21_412_956 } },
  { level: 93, stepExp: 859_000, cumulativeExp: 46_620_142, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 21_707_694 } },
  { level: 94, stepExp: 859_000, cumulativeExp: 47_479_142, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 22_002_432 } },
  { level: 95, stepExp: 964_903, cumulativeExp: 48_444_045, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 22_297_170 } },
  { level: 96, stepExp: 889_000, cumulativeExp: 49_333_045, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 22_591_908 } },
  { level: 97, stepExp: 889_000, cumulativeExp: 50_222_045, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 22_886_646 } },
  { level: 98, stepExp: 889_000, cumulativeExp: 51_111_045, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 23_181_384 } },
  { level: 99, stepExp: 889_000, cumulativeExp: 52_000_045, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 23_476_122 } },
  { level: 100, stepExp: 1_000_000, cumulativeExp: 53_000_045, cp: { Common: 456_851, Advanced: 1_095_855, Rare: 1_564_459, Epic: 2_628_731, Legendary: 23_770_860 } },
];

export const KEYRING_COMBAT_POWER: KeyringCombatPowerStats[] = [
  { tier: 'Common', tierEs: 'Común', tierEn: 'Common', tierJa: 'コモン', color: '#94a3b8', badge: 'bg-slate-500/20 text-slate-300 border-slate-500/30', slots: '1 ranura equipable', slotsEn: '1 equippable slot', slotsJa: '装備スロット 1', maxLevel: 30, cpLv10: 18_660, cpLv20: 127_314, cpLv30: 456_851 },
  { tier: 'Advanced', tierEs: 'Poco Común', tierEn: 'Advanced', tierJa: 'アンコモン', color: '#22c55e', badge: 'bg-green-500/20 text-green-300 border-green-500/30', slots: '2 ranuras equipables', slotsEn: '2 equippable slots', slotsJa: '装備スロット 2', maxLevel: 30, cpLv10: 44_760, cpLv20: 305_389, cpLv30: 1_095_855 },
  { tier: 'Rare', tierEs: 'Raro', tierEn: 'Rare', tierJa: 'レア', color: '#3b82f6', badge: 'bg-blue-500/20 text-blue-300 border-blue-500/30', slots: '2 a 3 ranuras equipables', slotsEn: '2-3 equippable slots', slotsJa: '装備スロット 2〜3', maxLevel: 30, cpLv10: 63_900, cpLv20: 435_978, cpLv30: 1_564_459 },
  { tier: 'Epic', tierEs: 'Épico', tierEn: 'Epic', tierJa: 'エピック', color: '#a855f7', badge: 'bg-purple-500/20 text-purple-300 border-purple-500/30', slots: '3 a 4 ranuras equipables', slotsEn: '3-4 equippable slots', slotsJa: '装備スロット 3〜4', maxLevel: 30, cpLv10: 107_370, cpLv20: 732_565, cpLv30: 2_628_731 },
  { tier: 'Legendary', tierEs: 'Legendario', tierEn: 'Legendary', tierJa: 'レジェンド', color: '#f59e0b', badge: 'bg-amber-500/20 text-amber-300 border-amber-500/30', slots: '4 ranuras equipables', slotsEn: '4 equippable slots', slotsJa: '装備スロット 4', maxLevel: 100, cpLv10: 128_220, cpLv20: 874_821, cpLv30: 3_139_200, cpLv100: 23_770_860 },
];

export const KEYRING_RECALIBRATION_TOOLS = [
  {
    id: 'buff-change',
    icon: '/recursos/Item_Key_Ring_Buff_Change.webp',
    nameEs: 'Herramienta para cambiar potenciadores',
    nameEn: 'Keyring Buff Change Tool',
    nameJa: 'キーリングバフ変更ツール',
    descEs: 'Cambia aleatoriamente el tipo de Potenciador Equipado (sub-stat) de un Llavero existente. El cambio surte efecto al instante.',
    descEn: 'Randomly changes the Equipped Buff type (sub-stat) on an existing Keyring. Takes effect immediately.',
    descJa: '既存のキーリングの装備バフの種類をランダムに変更します。',
  },
  {
    id: 'value-reroll',
    icon: '/recursos/Item_Key_Ring_Buff_Reroll.webp',
    nameEs: 'Cupón para cambiar el valor de potenciadores',
    nameEn: 'Keyring Buff Value Change Voucher',
    nameJa: 'キーリングバフ数値変更券',
    descEs: 'Vuelve a generar (reroll) los valores numéricos de los Potenciadores Equipados. Requiere que el Llavero haya subido de nivel y tenga más de 1 potenciador.',
    descEn: 'Rerolls the numeric values of Equipped Buffs. Requires the Keyring to be leveled up and have more than 1 equipped buff.',
    descJa: '装備バフの数値を再抽選します（レベルアップ済み・バフ2つ以上が必要）。',
  },
];

export const KEYRING_EXP_MILESTONES = [
  {
    level: 30,
    cumulativeExp: 3_049_306,
    expDifference: 3_049_306,
    description: 'Tope máximo para Llaveros Común a Épico (3,139,200 CP en Legendario).',
    descriptionEn: 'Max cap for Common–Epic Keyrings (3,139,200 CP on Legendary).',
    descriptionJa: 'コモン〜エピックの上限（レジェンドで3,139,200 CP）。',
  },
  {
    level: 60,
    cumulativeExp: 20_639_045,
    expDifference: 17_589_739,
    description: 'Punto medio de ascensión Legendaria v1.13.1 (11,981,340 CP).',
    descriptionEn: 'Midpoint of Legendary v1.13.1 ascension (11,981,340 CP).',
    descriptionJa: 'v1.13.1レジェンド強化の中間点（11,981,340 CP）。',
  },
  {
    level: 100,
    cumulativeExp: 53_000_045,
    expDifference: 32_361_000,
    description: 'Tope máximo Legendario v1.13.1: 23,770,860 CP y hasta +90.35% en Repel Mortem.',
    descriptionEn: 'Legendary v1.13.1 max cap: 23,770,860 CP and up to +90.35% in Repel Mortem.',
    descriptionJa: 'v1.13.1レジェンド上限：23,770,860 CP、モルテム撃退最大+90.35%。',
  },
];

export function getKeyringExpBetween(fromLevel: number, toLevel: number): number {
  const start = Math.max(1, Math.min(100, fromLevel));
  const end = Math.max(start, Math.min(100, toLevel));
  const startRow = KEYRING_LEVEL_CURVE[start - 1];
  const endRow = KEYRING_LEVEL_CURVE[end - 1];
  return Math.max(0, endRow.cumulativeExp - startRow.cumulativeExp);
}
