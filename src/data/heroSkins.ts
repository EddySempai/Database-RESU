// Official Hero Skin (Aspectos de Héroe) progression v1.13.1
// Datamine sources: HeroSkinBaseSheet.json, HeroSkinLevelSheet.json, BuffLevelKindSheet.json (4000101)

export const SKIN_UNLOCK_COST_COINS = 2000; // Reduced from 5,000 in v1.13.1

export interface HeroSkinMeta {
  skinKind: number;
  heroId: 'claire' | 'ashley' | 'ada' | 'leon' | 'rebecca' | 'jill';
  nameEs: string;
  nameEn: string;
  nameJa: string;
  descEs: string;
  descEn: string;
  descJa: string;
  portrait: string;
  bustPortrait: string;
  isActive: boolean;
  devOnly?: boolean;
  model3dUrl?: string;
  spine2d?: {
    skelUrl: string;
    atlasUrl: string;
    animation?: string;
  };
}

export interface HeroSkinLevelRow {
  level: number;
  coins: number;
  files: number;
  battlePower: number;
  atkBuffPct: number;
}

const IS_LOCAL_PREVIEW =
  import.meta.env.DEV ||
  (typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'));

const ALL_SKIN_HEROES: HeroSkinMeta[] = [
  {
    "skinKind": 30101,
    "heroId": "claire",
    "nameEs": "Elza Walker",
    "nameEn": "Elza Walker",
    "nameJa": "ELZA WALKER",
    "descEs": "Es el atuendo de Claire Redfield.",
    "descEn": "A costume for Claire Redfield.",
    "descJa": "クレア・レッドフィールドのコスチュームです",
    "portrait": "/portraits/HeroSkin_CLAIRE_L01.webp",
    "bustPortrait": "/portraits/PortraitBust_CLAIRE_L01_Skin_01.webp",
    "isActive": true,
    "model3dUrl": "/models/claire-skin.glb",
    "spine2d": {
      "skelUrl": "/spine/claire-skin/claire-skin.skel",
      "atlasUrl": "/spine/claire-skin/claire-skin.atlas",
      "animation": "000_Idle"
    }
  },
  {
    "skinKind": 30102,
    "heroId": "ashley",
    "nameEs": "Armadura",
    "nameEn": "Armor",
    "nameJa": "ARMOR",
    "descEs": "Atuendo de Ashley Graham.",
    "descEn": "A costume for Ashley Graham.",
    "descJa": "アシュリー・グラハムのコスチュームです",
    "portrait": "/portraits/HeroSkin_ASHLEY_L01.webp",
    "bustPortrait": "/portraits/PortraitBust_ASHLEY_L01_Skin_01.webp",
    "isActive": true,
    "model3dUrl": "/models/ashley-skin.glb",
    "spine2d": {
      "skelUrl": "/spine/ashley-skin/ashley-skin.skel",
      "atlasUrl": "/spine/ashley-skin/ashley-skin.atlas",
      "animation": "000_Idle"
    }
  },
  {
    "skinKind": 30103,
    "heroId": "ada",
    "nameEs": "Vestido de noche",
    "nameEn": "Cocktail Dress",
    "nameJa": "DRESS",
    "descEs": "Es el atuendo de Ada Wong.",
    "descEn": "A costume for Ada Wong.",
    "descJa": "エイダ・ウォンのコスチュームです",
    "portrait": "/portraits/HeroSkin_ADA_L01.webp",
    "bustPortrait": "/portraits/PortraitBust_ADA_L01_Skin_01.webp",
    "isActive": true,
    "model3dUrl": "/models/ada-skin.glb",
    "spine2d": {
      "skelUrl": "/spine/ada-skin/ada-skin.skel",
      "atlasUrl": "/spine/ada-skin/ada-skin.atlas",
      "animation": "000_Idle"
    }
  },
  {
    "skinKind": 30104,
    "heroId": "leon",
    "nameEs": "Aspecto Oculto · Leon",
    "nameEn": "Hidden Costume · Leon",
    "nameJa": "隠しコスチューム・レオン",
    "descEs": "Atuendo inédito de Leon S. Kennedy (vista privada en local, aún no publicado en el juego).",
    "descEn": "Unreleased costume for Leon S. Kennedy (local private preview, not yet released in-game).",
    "descJa": "レオン・S・ケネディの未実装コスチューム（ローカル限定プレビュー）。",
    "portrait": "/operativos/character-LeonSKennedy-visual.webp",
    "bustPortrait": "/operativos/character-LeonSKennedy-visual.webp",
    "isActive": false,
    "devOnly": true,
    "model3dUrl": "/models/leon-skin.glb",
    "spine2d": {
      "skelUrl": "/spine/leon-skin/leon-skin.skel",
      "atlasUrl": "/spine/leon-skin/leon-skin.atlas",
      "animation": "000_Idle"
    }
  },
  {
    "skinKind": 30105,
    "heroId": "rebecca",
    "nameEs": "Aspecto Oculto · Rebecca",
    "nameEn": "Hidden Costume · Rebecca",
    "nameJa": "隠しコスチューム・レベッカ",
    "descEs": "Atuendo inédito de Rebecca Chambers (vista privada en local, aún no publicado en el juego).",
    "descEn": "Unreleased costume for Rebecca Chambers (local private preview, not yet released in-game).",
    "descJa": "レベッカ・チェンバースの未実装コスチューム（ローカル限定プレビュー）。",
    "portrait": "/operativos/character-RebeccaChambers-visual.webp",
    "bustPortrait": "/operativos/character-RebeccaChambers-visual.webp",
    "isActive": false,
    "devOnly": true,
    "model3dUrl": "/models/rebecca-skin.glb",
    "spine2d": {
      "skelUrl": "/spine/rebecca-skin/rebecca-skin.skel",
      "atlasUrl": "/spine/rebecca-skin/rebecca-skin.atlas",
      "animation": "000_Idle"
    }
  },
  {
    "skinKind": 30106,
    "heroId": "jill",
    "nameEs": "Aspecto Oculto · Jill (RE3 Clásico)",
    "nameEn": "Hidden Costume · Jill (Classic RE3)",
    "nameJa": "隠しコスチューム・ジル（RE3クラシック）",
    "descEs": "Atuendo clásico inédito de Jill Valentine (vista privada en local; solo modelo 3D presente en v1.13.1, aún sin Spine 2.5D).",
    "descEn": "Unreleased classic costume for Jill Valentine (local private preview; 3D model present in v1.13.1, Spine 2.5D not yet added).",
    "descJa": "ジル・バレンタインの未実装クラシック衣装（ローカル限定プレビュー・3Dモデルのみ実装済み）。",
    "portrait": "/operativos/character-JillValentine-visual.webp",
    "bustPortrait": "/operativos/character-JillValentine-visual.webp",
    "isActive": false,
    "devOnly": true,
    "model3dUrl": "/models/jill-skin.glb"
  }
];

export const SKIN_HEROES: HeroSkinMeta[] = ALL_SKIN_HEROES.filter(
  (skin) => !skin.devOnly || IS_LOCAL_PREVIEW
);

export const SKIN_LEVEL_DATA: HeroSkinLevelRow[] = [
  {
    "level": 1,
    "coins": 0,
    "files": 0,
    "battlePower": 105000,
    "atkBuffPct": 5.0
  },
  {
    "level": 2,
    "coins": 25,
    "files": 5,
    "battlePower": 111720,
    "atkBuffPct": 5.32
  },
  {
    "level": 3,
    "coins": 25,
    "files": 5,
    "battlePower": 118230,
    "atkBuffPct": 5.63
  },
  {
    "level": 4,
    "coins": 25,
    "files": 5,
    "battlePower": 124950,
    "atkBuffPct": 5.95
  },
  {
    "level": 5,
    "coins": 30,
    "files": 5,
    "battlePower": 131460,
    "atkBuffPct": 6.26
  },
  {
    "level": 6,
    "coins": 30,
    "files": 5,
    "battlePower": 138180,
    "atkBuffPct": 6.58
  },
  {
    "level": 7,
    "coins": 30,
    "files": 5,
    "battlePower": 144690,
    "atkBuffPct": 6.89
  },
  {
    "level": 8,
    "coins": 35,
    "files": 5,
    "battlePower": 151410,
    "atkBuffPct": 7.21
  },
  {
    "level": 9,
    "coins": 35,
    "files": 5,
    "battlePower": 158130,
    "atkBuffPct": 7.53
  },
  {
    "level": 10,
    "coins": 40,
    "files": 5,
    "battlePower": 164640,
    "atkBuffPct": 7.84
  },
  {
    "level": 11,
    "coins": 45,
    "files": 5,
    "battlePower": 171360,
    "atkBuffPct": 8.16
  },
  {
    "level": 12,
    "coins": 45,
    "files": 5,
    "battlePower": 177870,
    "atkBuffPct": 8.47
  },
  {
    "level": 13,
    "coins": 50,
    "files": 5,
    "battlePower": 184590,
    "atkBuffPct": 8.79
  },
  {
    "level": 14,
    "coins": 55,
    "files": 5,
    "battlePower": 191310,
    "atkBuffPct": 9.11
  },
  {
    "level": 15,
    "coins": 60,
    "files": 5,
    "battlePower": 197820,
    "atkBuffPct": 9.42
  },
  {
    "level": 16,
    "coins": 65,
    "files": 5,
    "battlePower": 204540,
    "atkBuffPct": 9.74
  },
  {
    "level": 17,
    "coins": 70,
    "files": 5,
    "battlePower": 211050,
    "atkBuffPct": 10.05
  },
  {
    "level": 18,
    "coins": 75,
    "files": 5,
    "battlePower": 217770,
    "atkBuffPct": 10.37
  },
  {
    "level": 19,
    "coins": 80,
    "files": 5,
    "battlePower": 224280,
    "atkBuffPct": 10.68
  },
  {
    "level": 20,
    "coins": 90,
    "files": 5,
    "battlePower": 231000,
    "atkBuffPct": 11.0
  },
  {
    "level": 21,
    "coins": 95,
    "files": 5,
    "battlePower": 237300,
    "atkBuffPct": 11.3
  },
  {
    "level": 22,
    "coins": 100,
    "files": 6,
    "battlePower": 243600,
    "atkBuffPct": 11.6
  },
  {
    "level": 23,
    "coins": 110,
    "files": 6,
    "battlePower": 249900,
    "atkBuffPct": 11.9
  },
  {
    "level": 24,
    "coins": 115,
    "files": 6,
    "battlePower": 256200,
    "atkBuffPct": 12.2
  },
  {
    "level": 25,
    "coins": 125,
    "files": 6,
    "battlePower": 262500,
    "atkBuffPct": 12.5
  },
  {
    "level": 26,
    "coins": 130,
    "files": 6,
    "battlePower": 268800,
    "atkBuffPct": 12.8
  },
  {
    "level": 27,
    "coins": 140,
    "files": 6,
    "battlePower": 275100,
    "atkBuffPct": 13.1
  },
  {
    "level": 28,
    "coins": 145,
    "files": 6,
    "battlePower": 281400,
    "atkBuffPct": 13.4
  },
  {
    "level": 29,
    "coins": 155,
    "files": 6,
    "battlePower": 287700,
    "atkBuffPct": 13.7
  },
  {
    "level": 30,
    "coins": 165,
    "files": 6,
    "battlePower": 294000,
    "atkBuffPct": 14.0
  },
  {
    "level": 31,
    "coins": 175,
    "files": 6,
    "battlePower": 300300,
    "atkBuffPct": 14.3
  },
  {
    "level": 32,
    "coins": 185,
    "files": 6,
    "battlePower": 306600,
    "atkBuffPct": 14.6
  },
  {
    "level": 33,
    "coins": 195,
    "files": 6,
    "battlePower": 312900,
    "atkBuffPct": 14.9
  },
  {
    "level": 34,
    "coins": 200,
    "files": 7,
    "battlePower": 319200,
    "atkBuffPct": 15.2
  },
  {
    "level": 35,
    "coins": 210,
    "files": 7,
    "battlePower": 325500,
    "atkBuffPct": 15.5
  },
  {
    "level": 36,
    "coins": 225,
    "files": 7,
    "battlePower": 331800,
    "atkBuffPct": 15.8
  },
  {
    "level": 37,
    "coins": 235,
    "files": 7,
    "battlePower": 338100,
    "atkBuffPct": 16.1
  },
  {
    "level": 38,
    "coins": 245,
    "files": 7,
    "battlePower": 344400,
    "atkBuffPct": 16.4
  },
  {
    "level": 39,
    "coins": 255,
    "files": 7,
    "battlePower": 350700,
    "atkBuffPct": 16.7
  },
  {
    "level": 40,
    "coins": 265,
    "files": 7,
    "battlePower": 357000,
    "atkBuffPct": 17.0
  },
  {
    "level": 41,
    "coins": 280,
    "files": 7,
    "battlePower": 363300,
    "atkBuffPct": 17.3
  },
  {
    "level": 42,
    "coins": 290,
    "files": 7,
    "battlePower": 369600,
    "atkBuffPct": 17.6
  },
  {
    "level": 43,
    "coins": 300,
    "files": 8,
    "battlePower": 375900,
    "atkBuffPct": 17.9
  },
  {
    "level": 44,
    "coins": 315,
    "files": 8,
    "battlePower": 382200,
    "atkBuffPct": 18.2
  },
  {
    "level": 45,
    "coins": 325,
    "files": 8,
    "battlePower": 388500,
    "atkBuffPct": 18.5
  },
  {
    "level": 46,
    "coins": 340,
    "files": 8,
    "battlePower": 394800,
    "atkBuffPct": 18.8
  },
  {
    "level": 47,
    "coins": 355,
    "files": 8,
    "battlePower": 401100,
    "atkBuffPct": 19.1
  },
  {
    "level": 48,
    "coins": 365,
    "files": 8,
    "battlePower": 407400,
    "atkBuffPct": 19.4
  },
  {
    "level": 49,
    "coins": 380,
    "files": 8,
    "battlePower": 413700,
    "atkBuffPct": 19.7
  },
  {
    "level": 50,
    "coins": 395,
    "files": 8,
    "battlePower": 420000,
    "atkBuffPct": 20.0
  },
  {
    "level": 51,
    "coins": 405,
    "files": 9,
    "battlePower": 431130,
    "atkBuffPct": 20.53
  },
  {
    "level": 52,
    "coins": 420,
    "files": 9,
    "battlePower": 442470,
    "atkBuffPct": 21.07
  },
  {
    "level": 53,
    "coins": 435,
    "files": 9,
    "battlePower": 453600,
    "atkBuffPct": 21.6
  },
  {
    "level": 54,
    "coins": 450,
    "files": 9,
    "battlePower": 464730,
    "atkBuffPct": 22.13
  },
  {
    "level": 55,
    "coins": 465,
    "files": 9,
    "battlePower": 476070,
    "atkBuffPct": 22.67
  },
  {
    "level": 56,
    "coins": 480,
    "files": 9,
    "battlePower": 487200,
    "atkBuffPct": 23.2
  },
  {
    "level": 57,
    "coins": 495,
    "files": 10,
    "battlePower": 498330,
    "atkBuffPct": 23.73
  },
  {
    "level": 58,
    "coins": 510,
    "files": 10,
    "battlePower": 509670,
    "atkBuffPct": 24.27
  },
  {
    "level": 59,
    "coins": 525,
    "files": 10,
    "battlePower": 520800,
    "atkBuffPct": 24.8
  },
  {
    "level": 60,
    "coins": 540,
    "files": 10,
    "battlePower": 531930,
    "atkBuffPct": 25.33
  },
  {
    "level": 61,
    "coins": 560,
    "files": 10,
    "battlePower": 543270,
    "atkBuffPct": 25.87
  },
  {
    "level": 62,
    "coins": 575,
    "files": 10,
    "battlePower": 554400,
    "atkBuffPct": 26.4
  },
  {
    "level": 63,
    "coins": 590,
    "files": 10,
    "battlePower": 565530,
    "atkBuffPct": 26.93
  },
  {
    "level": 64,
    "coins": 610,
    "files": 11,
    "battlePower": 576870,
    "atkBuffPct": 27.47
  },
  {
    "level": 65,
    "coins": 625,
    "files": 11,
    "battlePower": 588000,
    "atkBuffPct": 28.0
  },
  {
    "level": 66,
    "coins": 645,
    "files": 11,
    "battlePower": 599130,
    "atkBuffPct": 28.53
  },
  {
    "level": 67,
    "coins": 660,
    "files": 11,
    "battlePower": 610470,
    "atkBuffPct": 29.07
  },
  {
    "level": 68,
    "coins": 680,
    "files": 11,
    "battlePower": 621600,
    "atkBuffPct": 29.6
  },
  {
    "level": 69,
    "coins": 695,
    "files": 12,
    "battlePower": 632730,
    "atkBuffPct": 30.13
  },
  {
    "level": 70,
    "coins": 715,
    "files": 12,
    "battlePower": 644070,
    "atkBuffPct": 30.67
  },
  {
    "level": 71,
    "coins": 730,
    "files": 12,
    "battlePower": 655200,
    "atkBuffPct": 31.2
  },
  {
    "level": 72,
    "coins": 750,
    "files": 12,
    "battlePower": 666330,
    "atkBuffPct": 31.73
  },
  {
    "level": 73,
    "coins": 770,
    "files": 12,
    "battlePower": 677670,
    "atkBuffPct": 32.27
  },
  {
    "level": 74,
    "coins": 790,
    "files": 12,
    "battlePower": 688800,
    "atkBuffPct": 32.8
  },
  {
    "level": 75,
    "coins": 810,
    "files": 13,
    "battlePower": 699930,
    "atkBuffPct": 33.33
  },
  {
    "level": 76,
    "coins": 825,
    "files": 13,
    "battlePower": 711270,
    "atkBuffPct": 33.87
  },
  {
    "level": 77,
    "coins": 845,
    "files": 13,
    "battlePower": 722400,
    "atkBuffPct": 34.4
  },
  {
    "level": 78,
    "coins": 865,
    "files": 13,
    "battlePower": 733530,
    "atkBuffPct": 34.93
  },
  {
    "level": 79,
    "coins": 885,
    "files": 13,
    "battlePower": 744870,
    "atkBuffPct": 35.47
  },
  {
    "level": 80,
    "coins": 905,
    "files": 14,
    "battlePower": 756000,
    "atkBuffPct": 36.0
  },
  {
    "level": 81,
    "coins": 925,
    "files": 14,
    "battlePower": 770700,
    "atkBuffPct": 36.7
  },
  {
    "level": 82,
    "coins": 950,
    "files": 14,
    "battlePower": 785400,
    "atkBuffPct": 37.4
  },
  {
    "level": 83,
    "coins": 970,
    "files": 14,
    "battlePower": 800100,
    "atkBuffPct": 38.1
  },
  {
    "level": 84,
    "coins": 990,
    "files": 15,
    "battlePower": 814800,
    "atkBuffPct": 38.8
  },
  {
    "level": 85,
    "coins": 1010,
    "files": 15,
    "battlePower": 829500,
    "atkBuffPct": 39.5
  },
  {
    "level": 86,
    "coins": 1035,
    "files": 15,
    "battlePower": 844200,
    "atkBuffPct": 40.2
  },
  {
    "level": 87,
    "coins": 1055,
    "files": 15,
    "battlePower": 858900,
    "atkBuffPct": 40.9
  },
  {
    "level": 88,
    "coins": 1075,
    "files": 15,
    "battlePower": 873600,
    "atkBuffPct": 41.6
  },
  {
    "level": 89,
    "coins": 1100,
    "files": 16,
    "battlePower": 888300,
    "atkBuffPct": 42.3
  },
  {
    "level": 90,
    "coins": 1120,
    "files": 16,
    "battlePower": 903000,
    "atkBuffPct": 43.0
  },
  {
    "level": 91,
    "coins": 1145,
    "files": 16,
    "battlePower": 917700,
    "atkBuffPct": 43.7
  },
  {
    "level": 92,
    "coins": 1165,
    "files": 16,
    "battlePower": 932400,
    "atkBuffPct": 44.4
  },
  {
    "level": 93,
    "coins": 1190,
    "files": 17,
    "battlePower": 947100,
    "atkBuffPct": 45.1
  },
  {
    "level": 94,
    "coins": 1210,
    "files": 17,
    "battlePower": 961800,
    "atkBuffPct": 45.8
  },
  {
    "level": 95,
    "coins": 1235,
    "files": 17,
    "battlePower": 976500,
    "atkBuffPct": 46.5
  },
  {
    "level": 96,
    "coins": 1260,
    "files": 17,
    "battlePower": 991200,
    "atkBuffPct": 47.2
  },
  {
    "level": 97,
    "coins": 1285,
    "files": 17,
    "battlePower": 1005900,
    "atkBuffPct": 47.9
  },
  {
    "level": 98,
    "coins": 1305,
    "files": 18,
    "battlePower": 1020600,
    "atkBuffPct": 48.6
  },
  {
    "level": 99,
    "coins": 1330,
    "files": 18,
    "battlePower": 1035300,
    "atkBuffPct": 49.3
  },
  {
    "level": 100,
    "coins": 1355,
    "files": 19,
    "battlePower": 1050000,
    "atkBuffPct": 50.0
  }
];

export const getHeroSkinMeta = (heroId: string): HeroSkinMeta | undefined =>
  SKIN_HEROES.find(s => s.heroId === heroId);

export const calculateSkinUpgradeCost = (currentLevel: number, targetLevel: number) => {
  const from = Math.max(1, Math.min(100, currentLevel));
  const to = Math.max(from, Math.min(100, targetLevel));
  let coins = 0;
  let files = 0;
  for (const row of SKIN_LEVEL_DATA) {
    if (row.level > from && row.level <= to) {
      coins += row.coins;
      files += row.files;
    }
  }
  const currentRow = SKIN_LEVEL_DATA[from - 1];
  const targetRow = SKIN_LEVEL_DATA[to - 1];
  return {
    coins,
    files,
    currentBp: currentRow?.battlePower ?? 0,
    targetBp: targetRow?.battlePower ?? 0,
    bpGain: (targetRow?.battlePower ?? 0) - (currentRow?.battlePower ?? 0),
    currentAtkPct: currentRow?.atkBuffPct ?? 5,
    targetAtkPct: targetRow?.atkBuffPct ?? 5,
    atkPctGain: Number(((targetRow?.atkBuffPct ?? 5) - (currentRow?.atkBuffPct ?? 5)).toFixed(2)),
  };
};
