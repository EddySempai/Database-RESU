// Official Jewel Exchange, Mythic File Exchange, and Rare Earth Milestones — v1.12.0

export interface DirectExchangeRule {
  id: string;
  category: 'jewel' | 'hero_file';
  inputLabelEs: string;
  inputLabelEn: string;
  inputLabelJa: string;
  outputLabelEs: string;
  outputLabelEn: string;
  outputLabelJa: string;
  inputIcon: string;
  outputIcon: string;
  inputAmount: number;
  outputAmount: number;
  weeklyLimit: number;
  noteEs: string;
  noteEn: string;
  noteJa: string;
}

export const PHASE2_EXCHANGE_RULES: DirectExchangeRule[] = [
  {
    id: 'tool_to_rough',
    category: 'jewel',
    inputLabelEs: 'Herramienta de tallado',
    inputLabelEn: 'Jewelry Making Tools',
    inputLabelJa: '宝石細工道具',
    outputLabelEs: 'Joya en bruto',
    outputLabelEn: 'Rough Jewel',
    outputLabelJa: '原石',
    inputIcon: '/jewels/Item_Jewel_material_01.webp',
    outputIcon: '/jewels/Item_Jewel_material_02.webp',
    inputAmount: 2,
    outputAmount: 1,
    weeklyLimit: 500,
    noteEs: 'Conversión 2:1 cuando te sobran herramientas básicas y necesitas joyas en bruto.',
    noteEn: '2:1 conversion when you have surplus carving tools and need rough jewels.',
    noteJa: '道具が余り、原石が不足している際の2:1変換ルート。',
  },
  {
    id: 'rough_to_tool',
    category: 'jewel',
    inputLabelEs: 'Joya en bruto',
    inputLabelEn: 'Rough Jewel',
    inputLabelJa: '原石',
    outputLabelEs: 'Herramienta de tallado',
    outputLabelEn: 'Jewelry Making Tools',
    outputLabelJa: '宝石細工道具',
    inputIcon: '/jewels/Item_Jewel_material_02.webp',
    outputIcon: '/jewels/Item_Jewel_material_01.webp',
    inputAmount: 2,
    outputAmount: 1,
    weeklyLimit: 500,
    noteEs: 'Conversión 2:1 simétrica para equilibrar joyas en bruto por herramientas de tallado.',
    noteEn: 'Symmetric 2:1 conversion to trade excess rough jewels for carving tools.',
    noteJa: '原石が余っている場合の2:1対称変換ルート。',
  },
  {
    id: 'tool_to_advance',
    category: 'jewel',
    inputLabelEs: 'Herramienta de tallado',
    inputLabelEn: 'Jewelry Making Tools',
    inputLabelJa: '宝石細工道具',
    outputLabelEs: 'Herramienta avanzada',
    outputLabelEn: 'Advanced Jewelry Making Tools',
    outputLabelJa: '高級宝石細工道具',
    inputIcon: '/jewels/Item_Jewel_material_01.webp',
    outputIcon: '/jewels/Item_Jewel_material_03.webp',
    inputAmount: 40,
    outputAmount: 1,
    weeklyLimit: 50,
    noteEs: 'Tasa 40:1 (máx. 50/semana = 2,000 herramientas básicas) para subir joyas Míticas.',
    noteEn: '40:1 exchange rate (max 50/wk = 2,000 basic tools) for Mythic jewel tiers.',
    noteJa: 'ミシック宝石強化用の高級道具への40:1交換（週上限50回）。',
  },
  {
    id: 'rough_to_advance',
    category: 'jewel',
    inputLabelEs: 'Joya en bruto',
    inputLabelEn: 'Rough Jewel',
    inputLabelJa: '原石',
    outputLabelEs: 'Herramienta avanzada',
    outputLabelEn: 'Advanced Jewelry Making Tools',
    outputLabelJa: '高級宝石細工道具',
    inputIcon: '/jewels/Item_Jewel_material_02.webp',
    outputIcon: '/jewels/Item_Jewel_material_03.webp',
    inputAmount: 40,
    outputAmount: 1,
    weeklyLimit: 50,
    noteEs: 'Tasa 40:1 (máx. 50/semana = 2,000 joyas en bruto) rumbo a Mítico++++.',
    noteEn: '40:1 rate (max 50/wk = 2,000 rough jewels) toward Mythic++++ jewels.',
    noteJa: 'ミシック++++強化に向けた原石からの40:1高級道具交換。',
  },
  {
    id: 'legend_to_mythic_file',
    category: 'hero_file',
    inputLabelEs: 'Archivo universal legendario',
    inputLabelEn: 'Legendary Universal Hero File',
    inputLabelJa: 'レジェンド共用英雄ファイル',
    outputLabelEs: 'Archivo de héroe mítico',
    outputLabelEn: 'Mythic Hero File',
    outputLabelJa: 'ミシック英雄ファイル',
    inputIcon: '/recursos/Item_Custom_Box_Equipment_02.webp',
    outputIcon: '/recursos/UI_Icon_Hero_Piece_Almighty_Mythic.webp',
    inputAmount: 50,
    outputAmount: 1,
    weeklyLimit: 5,
    noteEs: 'Canje semanal 50:1 (tope 5/semana = 250 universales). Se requieren 145 archivos míticos = 29 semanas sin paquetes para llevar 1 héroe de 6★ a 8★.',
    noteEn: 'Weekly 50:1 exchange (5/week cap = 250 universal files). 145 Mythic Files needed = 29 weeks F2P from 6★ to 8★.',
    noteJa: '週5回上限の50:1交換。★6→★8にはミシック145枚（無課金換算29週）が必要です。',
  },
];

export const RARE_EARTH_MILESTONES = [
  { buildingEs: 'Mansión Nv. 20', buildingEn: 'Mansion Lv. 20', buildingJa: '邸宅 Lv.20', rareEarth: 60000 },
  { buildingEs: 'Mansión Nv. 30', buildingEn: 'Mansion Lv. 30', buildingJa: '邸宅 Lv.30', rareEarth: 120000 },
  { buildingEs: 'Helipuerto Nv. 15', buildingEn: 'Helipad Lv. 15', buildingJa: 'ヘリポート Lv.15', rareEarth: 30000 },
  { buildingEs: 'Helipuerto Nv. 25', buildingEn: 'Helipad Lv. 25', buildingJa: 'ヘリポート Lv.25', rareEarth: 90000 },
  { buildingEs: 'Helipuerto Nv. 30', buildingEn: 'Helipad Lv. 30', buildingJa: 'ヘリポート Lv.30', rareEarth: 120000 },
] as const;

export const PRESTIGE_SUB_STAGES = 5; // Each Lumi level comprises 5 sub-stages (.1 .. .5 / next .0 = 20% each)
