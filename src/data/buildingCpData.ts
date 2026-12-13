// Official Building Combat Power (CP) by level — extracted from v1.12 BuildingLevelSheet
// For Prestige buildings (except Luminio Lab): Lv.1–30 = base, Lv.31–80 = P1..P10 (5 sub-steps each; P1=35, P8=70, P10=80).
// For Luminio Lab: Lv.1 = P1, Lv.6 = P2, ..., Lv.46 = P10 (5 sub-steps per Prestige).

export interface BuildingCpConfig {
  id: string;
  nameEs: string;
  nameEn: string;
  nameJa: string;
  hasPrestige: boolean;
  isLuminioLab: boolean;
  maxLevel: number;
  /** Index 0 = Lv.0 (0 CP), Index L = cumulative CP at raw level L */
  powerByRawLevel: number[];
}

export const BUILDING_CP_DATA: BuildingCpConfig[] = [
  {
    id: "mansion",
    nameEs: "Mansión",
    nameEn: "Mansion",
    nameJa: "邸宅",
    hasPrestige: true,
    isLuminioLab: false,
    maxLevel: 80,
    powerByRawLevel: [0, 2000, 3800, 6500, 10100, 15500, 23600, 35300, 47000, 58700, 75700, 92700, 109700, 138400, 167100, 195800, 236200, 276600, 317000, 374400, 431800, 489200, 575300, 661400, 747500, 833600, 960100, 1086600, 1213100, 1339600, 1523500, 1589510, 1655520, 1721530, 1787540, 1995472, 2061482, 2127492, 2193502, 2259512, 2467443, 2533453, 2599463, 2665473, 2731483, 2939415, 3022839, 3106263, 3189687, 3273111, 3690231, 3773655, 3857079, 3940503, 4023927, 4441047, 4530279, 4619511, 4708743, 4797975, 5244135, 5333367, 5422599, 5511831, 5601063, 6047223, 6136455, 6225687, 6314919, 6404151, 6850311, 6945879, 7041447, 7137015, 7232583, 7710423, 7805991, 7901559, 7997127, 8092695, 8570535],
  },
  {
    id: "command",
    nameEs: "Puesto de Mando",
    nameEn: "Command Center",
    nameJa: "司令部",
    hasPrestige: true,
    isLuminioLab: false,
    maxLevel: 80,
    powerByRawLevel: [0, 1260, 2394, 4095, 6363, 9765, 14868, 22239, 29610, 36981, 47691, 58401, 69111, 87192, 105273, 123354, 148806, 174258, 199710, 235872, 272034, 308196, 362439, 416682, 470925, 525168, 604863, 684558, 764253, 843948, 959805, 1001391, 1042978, 1084564, 1126150, 1257147, 1298733, 1340320, 1381906, 1423492, 1554489, 1596075, 1637662, 1679248, 1720834, 1851831, 1904338, 1956846, 2009353, 2061860, 2324396, 2376903, 2429411, 2481918, 2534425, 2796961, 2849468, 2907226, 2964984, 3022742, 3311532, 3369290, 3427048, 3484806, 3542564, 3831353, 3889111, 3946869, 4004627, 4062385, 4351175, 4408933, 4472467, 4536000, 4599534, 4917203, 4980737, 5044270, 5107804, 5171338, 5489007],
  },
  {
    id: "barracks",
    nameEs: "Cuartel (Defensores)",
    nameEn: "Barracks",
    nameJa: "兵舎（ディフェンダー）",
    hasPrestige: true,
    isLuminioLab: false,
    maxLevel: 80,
    powerByRawLevel: [0, 400, 760, 1300, 2020, 3100, 4720, 7060, 9400, 11740, 15140, 18540, 21940, 27680, 33420, 39160, 47240, 55320, 63400, 74880, 86360, 97840, 115060, 132280, 149500, 166720, 192020, 217320, 242620, 267920, 304700, 317902, 331104, 344306, 357508, 399094, 412296, 425498, 438700, 451902, 493489, 506691, 519893, 533095, 546297, 587883, 604568, 621253, 637937, 654622, 738046, 754731, 771416, 788101, 804785, 888209, 906056, 923902, 941749, 959595, 1049421, 1067149, 1084995, 1102841, 1120688, 1209920, 1227766, 1245613, 1263459, 1281305, 1370537, 1389651, 1408765, 1427878, 1446992, 1542560, 1561673, 1580787, 1599901, 1619014, 1714582],
  },
  {
    id: "range",
    nameEs: "Campo de Tiro (Atac.)",
    nameEn: "Shooting Range",
    nameJa: "射撃場（アタッカー）",
    hasPrestige: true,
    isLuminioLab: false,
    maxLevel: 80,
    powerByRawLevel: [0, 400, 760, 1300, 2020, 3100, 4720, 7060, 9400, 11740, 15140, 18540, 21940, 27680, 33420, 39160, 47240, 55320, 63400, 74880, 86360, 97840, 115060, 132280, 149500, 166720, 192020, 217320, 242620, 267920, 304700, 317902, 331104, 344306, 357508, 399094, 412296, 425498, 438700, 451902, 493489, 506691, 519893, 533095, 546297, 587883, 604568, 621253, 637937, 654622, 738046, 754731, 771416, 788101, 804785, 888209, 906056, 923902, 941749, 959595, 1049421, 1067149, 1084995, 1102841, 1120688, 1209920, 1227766, 1245613, 1263459, 1281305, 1370537, 1389651, 1408765, 1427878, 1446992, 1542560, 1561673, 1580787, 1599901, 1619014, 1714582],
  },
  {
    id: "garage",
    nameEs: "Garaje (Rangers)",
    nameEn: "Garage",
    nameJa: "ガレージ（レンジャー）",
    hasPrestige: true,
    isLuminioLab: false,
    maxLevel: 80,
    powerByRawLevel: [0, 400, 760, 1300, 2020, 3100, 4720, 7060, 9400, 11740, 15140, 18540, 21940, 27680, 33420, 39160, 47240, 55320, 63400, 74880, 86360, 97840, 115060, 132280, 149500, 166720, 192020, 217320, 242620, 267920, 304700, 317902, 331104, 344306, 357508, 399094, 412296, 425498, 438700, 451902, 493489, 506691, 519893, 533095, 546297, 587883, 604568, 621253, 637937, 654622, 738046, 754731, 771416, 788101, 804785, 888209, 906056, 923902, 941749, 959595, 1049421, 1067149, 1084995, 1102841, 1120688, 1209920, 1227766, 1245613, 1263459, 1281305, 1370537, 1389651, 1408765, 1427878, 1446992, 1542560, 1561673, 1580787, 1599901, 1619014, 1714582],
  },
  {
    id: "alliance",
    nameEs: "Centro de la Alianza",
    nameEn: "Alliance Center",
    nameJa: "同盟センター",
    hasPrestige: true,
    isLuminioLab: false,
    maxLevel: 80,
    powerByRawLevel: [0, 1260, 2394, 4095, 6363, 9765, 14868, 22239, 29610, 36981, 47691, 58401, 69111, 87192, 105273, 123354, 148806, 174258, 199710, 235872, 272034, 308196, 362439, 416682, 470925, 525168, 604863, 684558, 764253, 843948, 959805, 1001391, 1042978, 1084564, 1126150, 1257147, 1298733, 1340320, 1381906, 1423492, 1554489, 1596075, 1637662, 1679248, 1720834, 1851831, 1904338, 1956846, 2009353, 2061860, 2324396, 2376903, 2429411, 2481918, 2534425, 2796961, 2849468, 2907226, 2964984, 3022742, 3311532, 3369290, 3427048, 3484806, 3542564, 3831353, 3889111, 3946869, 4004627, 4062385, 4351175, 4408933, 4472467, 4536000, 4599534, 4917203, 4980737, 5044270, 5107804, 5171338, 5489007],
  },
  {
    id: "hero_center",
    nameEs: "Helipuerto / Héroes",
    nameEn: "Hero Center",
    nameJa: "ヘリポート",
    hasPrestige: true,
    isLuminioLab: false,
    maxLevel: 80,
    powerByRawLevel: [0, 440, 836, 1430, 2222, 3410, 5192, 7766, 10340, 12914, 16654, 20394, 24134, 30448, 36762, 43076, 51964, 60852, 69740, 82368, 94996, 107624, 126566, 145508, 164450, 183392, 211222, 239052, 266882, 294712, 335170, 349692, 364214, 378737, 393259, 439004, 453526, 468048, 482570, 497093, 542837, 557360, 571882, 586404, 600926, 646671, 665024, 683378, 701731, 720084, 811851, 830204, 848557, 866911, 885264, 977030, 996661, 1016292, 1035923, 1055554, 1153710, 1173341, 1192972, 1212603, 1232234, 1330389, 1350020, 1369651, 1389282, 1408913, 1507068, 1528093, 1549118, 1570143, 1591168, 1696293, 1717318, 1738343, 1759368, 1780393, 1885518],
  },
  {
    id: "hospital",
    nameEs: "Hospital",
    nameEn: "Hospital",
    nameJa: "病院",
    hasPrestige: true,
    isLuminioLab: false,
    maxLevel: 80,
    powerByRawLevel: [0, 300, 570, 975, 1515, 2325, 3540, 5295, 7050, 8805, 11355, 13905, 16455, 20760, 25065, 29370, 35430, 41490, 47550, 56160, 64770, 73380, 86295, 99210, 112125, 125040, 144015, 162990, 181965, 200940, 228525, 238427, 248328, 258230, 268131, 299321, 309222, 319124, 329025, 338927, 370116, 380018, 389919, 399821, 409722, 440912, 453426, 465939, 478453, 490967, 553535, 566048, 578562, 591075, 603589, 666157, 679542, 692927, 706311, 719696, 786620, 800005, 813390, 826775, 840159, 907083, 920468, 933853, 947238, 960623, 1027547, 1041882, 1056217, 1070552, 1084887, 1156563, 1170899, 1185234, 1199569, 1213904, 1285580],
  },
  {
    id: "lab",
    nameEs: "Laboratorio de Luminio",
    nameEn: "Luminio Lab",
    nameJa: "ルミニウム研究所",
    hasPrestige: true,
    isLuminioLab: true,
    maxLevel: 46,
    powerByRawLevel: [0, 242212, 250133, 258054, 265975, 273897, 298848, 306770, 314691, 322612, 330533, 355485, 365496, 375507, 385518, 395528, 445583, 455594, 465605, 475616, 485626, 535681, 546389, 557096, 567804, 578512, 632051, 642759, 653467, 664175, 674883, 728422, 739130, 749838, 760545, 771253, 824792, 836261, 847729, 859197, 870665, 928006, 939474, 950942, 962410, 973879, 1031219],
  },
  {
    id: "research_lab",
    nameEs: "Laboratorio Normal",
    nameEn: "Research Lab",
    nameJa: "研究所",
    hasPrestige: false,
    isLuminioLab: false,
    maxLevel: 30,
    powerByRawLevel: [0, 440, 836, 1430, 2222, 3410, 5192, 7766, 10340, 12914, 16654, 20394, 24134, 30448, 36762, 43076, 51964, 60852, 69740, 82368, 94996, 107624, 126566, 145508, 164450, 183392, 211222, 239052, 266882, 294712, 335170],
  },
  {
    id: "warehouse",
    nameEs: "Almacén de Recursos",
    nameEn: "Resource Depot",
    nameJa: "資源倉庫",
    hasPrestige: false,
    isLuminioLab: false,
    maxLevel: 30,
    powerByRawLevel: [0, 440, 836, 1430, 2222, 3410, 5192, 7766, 10340, 12914, 16654, 20394, 24134, 30448, 36762, 43076, 51964, 60852, 69740, 82368, 94996, 107624, 126566, 145508, 164450, 183392, 211222, 239052, 266882, 294712, 335170],
  },
  {
    id: "barricade",
    nameEs: "Barricada / Muro",
    nameEn: "Barricade",
    nameJa: "バリケード",
    hasPrestige: false,
    isLuminioLab: false,
    maxLevel: 30,
    powerByRawLevel: [0, 180, 342, 585, 909, 1395, 2124, 3177, 4230, 5283, 6813, 8343, 9873, 12456, 15039, 17622, 21258, 24894, 28530, 33696, 38862, 44028, 51777, 59526, 67275, 75024, 86409, 97794, 109179, 120564, 137115],
  },
  {
    id: "antenna",
    nameEs: "Antena de Radar",
    nameEn: "Antenna",
    nameJa: "アンテナ",
    hasPrestige: false,
    isLuminioLab: false,
    maxLevel: 30,
    powerByRawLevel: [0, 180, 342, 585, 909, 1395, 2124, 3177, 4230, 5283, 6813, 8343, 9873, 12456, 15039, 17622, 21258, 24894, 28530, 33696, 38862, 44028, 51777, 59526, 67275, 75024, 86409, 97794, 109179, 120564, 137115],
  },
  {
    id: "farm",
    nameEs: "Granja (Comida)",
    nameEn: "Farm",
    nameJa: "農場",
    hasPrestige: false,
    isLuminioLab: false,
    maxLevel: 30,
    powerByRawLevel: [0, 40, 76, 130, 202, 310, 472, 706, 940, 1174, 1514, 1854, 2194, 2768, 3342, 3916, 4724, 5532, 6340, 7488, 8636, 9784, 11506, 13228, 14950, 16672, 19202, 21732, 24262, 26792, 30470],
  },
  {
    id: "lumber",
    nameEs: "Aserradero (Madera)",
    nameEn: "Lumber Mill",
    nameJa: "製材所",
    hasPrestige: false,
    isLuminioLab: false,
    maxLevel: 30,
    powerByRawLevel: [0, 40, 76, 130, 202, 310, 472, 706, 940, 1174, 1514, 1854, 2194, 2768, 3342, 3916, 4724, 5532, 6340, 7488, 8636, 9784, 11506, 13228, 14950, 16672, 19202, 21732, 24262, 26792, 30470],
  },
  {
    id: "iron",
    nameEs: "Fundición (Hierro)",
    nameEn: "Iron Mine",
    nameJa: "製鉄所",
    hasPrestige: false,
    isLuminioLab: false,
    maxLevel: 30,
    powerByRawLevel: [0, 40, 76, 130, 202, 310, 472, 706, 940, 1174, 1514, 1854, 2194, 2768, 3342, 3916, 4724, 5532, 6340, 7488, 8636, 9784, 11506, 13228, 14950, 16672, 19202, 21732, 24262, 26792, 30470],
  },
  {
    id: "oil",
    nameEs: "Refinería (Petróleo)",
    nameEn: "Oil Refinery",
    nameJa: "製油所",
    hasPrestige: false,
    isLuminioLab: false,
    maxLevel: 30,
    powerByRawLevel: [0, 40, 76, 130, 202, 310, 472, 706, 940, 1174, 1514, 1854, 2194, 2768, 3342, 3916, 4724, 5532, 6340, 7488, 8636, 9784, 11506, 13228, 14950, 16672, 19202, 21732, 24262, 26792, 30470],
  },
];

export const BUILDING_CP_MAP: Record<string, BuildingCpConfig> = Object.fromEntries(
  BUILDING_CP_DATA.map((b) => [b.id, b])
);

/** Converts a Prestige level (0..10, where 0 = Lv.30 base or 0 for Luminio Lab) into raw BuildingLevelSheet level */
export function prestigeToRawLevel(buildingId: string, prestige: number, subStep = 0): number {
  const cfg = BUILDING_CP_MAP[buildingId];
  if (!cfg) return 0;
  if (cfg.isLuminioLab) {
    if (prestige <= 0) return 0;
    return Math.min(cfg.maxLevel, (prestige - 1) * 5 + 1 + Math.max(0, Math.min(4, subStep)));
  }
  if (prestige <= 0) return Math.min(cfg.maxLevel, 30);
  return Math.min(cfg.maxLevel, 30 + (prestige - 1) * 5 + (subStep > 0 ? Math.min(4, subStep) : 5));
}

export function formatBuildingRawLevel(cfg: BuildingCpConfig, rawLevel: number): string {
  if (rawLevel <= 0) return "0";
  if (cfg.isLuminioLab) {
    const p = Math.floor((rawLevel - 1) / 5) + 1;
    const sub = (rawLevel - 1) % 5;
    return sub === 0 ? `P${p}` : `P${p}.${sub}`;
  }
  if (rawLevel <= 30) return `Nv. ${rawLevel}`;
  const offset = rawLevel - 30;
  const p = Math.ceil(offset / 5);
  const sub = offset % 5;
  return sub === 0 ? `P${p}` : `P${p - 1}.${sub}`;
}

export function getBuildingCpAtRawLevel(buildingId: string, rawLevel: number): number {
  const cfg = BUILDING_CP_MAP[buildingId];
  if (!cfg || rawLevel <= 0) return 0;
  const idx = Math.min(cfg.powerByRawLevel.length - 1, Math.max(0, Math.floor(rawLevel)));
  return cfg.powerByRawLevel[idx] ?? 0;
}

export function getBuildingCpDelta(buildingId: string, fromRawLevel: number, toRawLevel: number): number {
  if (toRawLevel <= fromRawLevel) return 0;
  return Math.max(0, getBuildingCpAtRawLevel(buildingId, toRawLevel) - getBuildingCpAtRawLevel(buildingId, fromRawLevel));
}

export function getPrestigeBuildingCpDelta(buildingId: string, fromPrestige: number, toPrestige: number): number {
  if (toPrestige <= fromPrestige) return 0;
  const fromRaw = prestigeToRawLevel(buildingId, fromPrestige);
  const toRaw = prestigeToRawLevel(buildingId, toPrestige);
  return getBuildingCpDelta(buildingId, fromRaw, toRaw);
}

/** Maps Excel base building names in BaseBuildingsData to BuildingCpConfig IDs */
export function mapExcelBuildingToCpId(excelName: string): string | null {
  const n = excelName.toLowerCase();
  if (n.includes("mansion") || n.includes("mansión")) return "mansion";
  if (n.includes("command")) return "command";
  if (n.includes("barrack")) return "barracks";
  if (n.includes("range")) return "range";
  if (n.includes("garage")) return "garage";
  if (n.includes("alliance")) return "alliance";
  if (n.includes("heli") || n.includes("hero")) return "hero_center";
  if (n.includes("hospital")) return "hospital";
  if (n.includes("lumi")) return "lab";
  if (n.includes("research") || n.includes("lab")) return "research_lab";
  if (n.includes("depot") || n.includes("ware")) return "warehouse";
  if (n.includes("barricade") || n.includes("wall")) return "barricade";
  if (n.includes("antenna") || n.includes("radar")) return "antenna";
  if (n.includes("farm")) return "farm";
  if (n.includes("lumber")) return "lumber";
  if (n.includes("iron") || n.includes("furnace")) return "iron";
  if (n.includes("oil") || n.includes("fuel")) return "oil";
  return null;
}
