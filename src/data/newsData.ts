export type NewsCategory = 'patch' | 'meta' | 'tools' | 'guides';
export type SupportedLang = 'es' | 'en' | 'ja';

export interface NewsSectionBlock {
  title: Record<SupportedLang, string>;
  description?: Record<SupportedLang, string>;
  image?: string;
  imageCaption?: Record<SupportedLang, string>;
  items: Record<SupportedLang, string[]>;
}

export type EditorBlockType = 'heading' | 'paragraph' | 'image' | 'callout' | 'list';

export interface NewsletterCustomBlock {
  id: string;
  type: EditorBlockType;
  title?: Record<SupportedLang, string>;
  content?: Record<SupportedLang, string>;
  imageUrl?: string;
  caption?: Record<SupportedLang, string>;
  items?: Record<SupportedLang, string[]>;
  calloutStyle?: 'info' | 'warning' | 'tip';
}

export interface NewsArticle {
  id: string;
  date: string;
  readTime?: string;
  author?: string;
  version?: string;
  category: NewsCategory;
  tag: Record<SupportedLang, string>;
  badgeColor: string;
  title: Record<SupportedLang, string>;
  excerpt: Record<SupportedLang, string>;
  intro?: Record<SupportedLang, string>;
  image?: string;
  gallery?: {
    src: string;
    caption: Record<SupportedLang, string>;
  }[];
  isFeatured?: boolean;
  actionLink?: {
    href: string;
    label: Record<SupportedLang, string>;
  };
  highlights: Record<SupportedLang, string[]>;
  sections: NewsSectionBlock[];
  customBlocks?: NewsletterCustomBlock[];
}

export const NEWS_DATA: NewsArticle[] = [
  {
    id: 'parche-v1-13-1-hunk-llaveros-100-ada-skin',
    date: '17 DIC 2026',
    readTime: '4 min',
    author: 'Red Queen Intelligence',
    version: 'v1.13.1',
    category: 'patch',
    tag: {
      es: 'PARCHE v1.13.1 · RESUMEN VISUAL',
      en: 'PATCH v1.13.1 · VISUAL DISPATCH',
      ja: 'パッチ v1.13.1・ビジュアル速報'
    },
    badgeColor: 'bg-red-500/20 text-red-300 border-red-500/40',
    title: {
      es: 'Parche v1.13.1: Llega HUNK, Llaveros Nv. 100, Skin de Ada a 2,000 Monedas y Nuevo Meta',
      en: 'Patch v1.13.1: Master Villain HUNK, Lv. 100 Keyrings, Ada Skin Price Cut & New Lineup Rules',
      ja: 'v1.13.1アップデート：ハンク参戦、キーリングLv.100解放、エイダ衣装値下げ＆編成ルール改定'
    },
    excerpt: {
      es: 'Resumen visual rápido del parche v1.13.1: HUNK entra en Ruinas y Tier SS, los Llaveros Legendarios suben a Nv. 100 con 5 nuevos Llaveros, la Skin de Ada ya está activa por 2,000 monedas y llegan nuevas reglas en Arena Táctica y Repel Mortem.',
      en: 'Quick visual summary of Patch v1.13.1: HUNK joins Ruins & SS Tier, Legendary Keyrings expand to Lv. 100 with 5 new Keyrings, Ada Costume drops to 2,000 Coins, plus new Tactical Arena and Repel Mortem rules.',
      ja: 'v1.13.1の要点まとめ：マスターヴィラン「ハンク」登場、レジェンドキーリングLv.100解放＆新5種追加、エイダ衣装2,000コイン化、編成ルールとモルテム撃退の改善。'
    },
    image: '/operativos/bg/Character_bg_16.webp',
    gallery: [
      {
        src: '/portraits/PortraitBust_HUNK_L01.webp',
        caption: { es: 'HUNK — Nuevo Villano Maestro Atacante (Gen 6)', en: 'HUNK — New Gen 6 Attacker Master Villain', ja: 'ハンク — 新Gen6アタッカー・マスターヴィラン' }
      },
      {
        src: '/portraits/HeroSkin_ADA_L01.webp',
        caption: { es: 'Atuendo de Ada Wong — Ahora activo por 2,000 Monedas', en: 'Ada Wong Costume — Now active for 2,000 Coins', ja: 'エイダ・ウォン衣装 — 2,000コインで実装' }
      },
      {
        src: '/llaveros/Item_KeyRing_11.webp',
        caption: { es: 'Llavero de Estuche de Umbrella — Hasta +90.35% ATK en Repel Mortem', en: 'Umbrella Case Keyring — Up to +90.35% ATK in Repel Mortem', ja: 'アンブレラケースのキーリング — モルテム撃退最大+90.35%' }
      },
      {
        src: '/noticias/ProfileISkin35.webp',
        caption: { es: 'Nuevos Aspectos de Perfil (+1.5% PS) y Efecto de Mansión (+2.0% Penetración)', en: 'New Profile Skins (+1.5% HP) & Mansion Effect Skins (+2.0% Penetration)', ja: '新プロフィールスキン（HP+1.5%）＆邸宅エフェクト（殺傷力+2.0%）' }
      }
    ],
    isFeatured: true,
    actionLink: {
      href: '/heroes/hunk',
      label: { es: 'Ver ficha completa de HUNK', en: 'Open HUNK full profile', ja: 'ハンクの詳細データを見る' }
    },
    highlights: {
      es: [
        'HUNK (Villano Maestro Gen 6, Atacante) con arma exclusiva LE 5 y evento El 4.º Superviviente.',
        'Llaveros Legendarios ahora suben hasta Nv. 100 (23,770,860 CP / 53,000,045 EXP) + 5 nuevos Llaveros.',
        'Skin de Ada Wong activa y precio de todos los Atuendos rebajado de 5,000 → 2,000 Monedas (reembolso de 3,600).',
        'Arena Táctica: prohibido repetir versiones de Leon, Chris o Ada en la misma alineación.',
        'Bug Fix: corregida la habilidad Grappling Gun de Ada Wong (RE:4) y clarificada No Discount de Jake Muller.'
      ],
      en: [
        'HUNK (Gen 6 Master Villain, Attacker) with LE 5 exclusive weapon and The 4th Survivor event.',
        'Legendary Keyrings expand to Lv. 100 (23,770,860 CP / 53,000,045 EXP) + 5 new Keyrings.',
        'Ada Wong Costume live; all Costumes reduced from 5,000 → 2,000 Coins (3,600 Coin refund).',
        'Tactical Arena: no duplicate Leon, Chris, or Ada variants in the same lineup.',
        'Bug Fix: Ada Wong (RE:4) Grappling Gun fixed + Jake Muller No Discount clarified to Crowd Control.'
      ],
      ja: [
        'マスターヴィラン「ハンク」（Gen6アタッカー）＋専用武器LE 5実装。',
        'レジェンドキーリング上限Lv.100解放（23,770,860 CP / 53,000,045 EXP）＋新キーリング5種。',
        'エイダ衣装実装＆全コスチュームを5,000→2,000コインに値下げ（3,600コイン返還）。',
        '戦術アリーナでレオン・クリス・エイダの同一編成重複が不可に。',
        '不具合修正：エイダ(RE:4)「グラップリングガン」修正＆ジェイクのスキル説明改定。'
      ]
    },
    sections: [
      {
        title: { es: '1. Nuevo Villano Maestro: HUNK (La Parca)', en: '1. New Master Villain: HUNK', ja: '1. 新マスターヴィラン：ハンク' },
        image: '/portraits/PortraitBust_HUNK_L01.webp',
        imageCaption: { es: 'HUNK · Atacante Gen 6 · Arma Exclusiva LE 5', en: 'HUNK · Gen 6 Attacker · LE 5 Exclusive Weapon', ja: 'ハンク・Gen6アタッカー・専用武器LE 5' },
        items: {
          es: [
            'Nuevo Atacante Legendario/Mítico con área dedicada en Ruinas (Nv. 1–100 y Despertar igual que Albert Wesker).',
            'En Campo reduce Defensa de Defensores y Ataque de Tiradores (-40%), suma +50% daño extra a Defensores y +25% daño recibido por enemigos.',
            'Consíguelo en la Ruleta Especial de HUNK, el evento El 4.º Superviviente y la Tienda del Laboratorio de Vacunas.'
          ],
          en: [
            'New Legendary/Mythic Attacker with dedicated Ruins area (Lv. 1–100 & Awakening matching Albert Wesker).',
            'Field kit shreds Defender Defense & Ranger Attack (-40%), deals +50% bonus damage to Defenders, and boosts enemy damage taken (+25%).',
            'Available via HUNK Special Wheel, The 4th Survivor event, and Vaccine Research Lab Shop.'
          ],
          ja: [
            '遺跡専用エリア（Lv.1〜100＆覚醒）を備えた新レジェンド／神話アタッカー。',
            '敵ディフェンダー防御＆レンジャー攻撃を最大40%低下、対ディフェンダー追加ダメージ+50%。',
            'ハンク特別ルーレット、「第4の生存者」イベント、ワクチン研究所ショップで入手可能。'
          ]
        }
      },
      {
        title: { es: '2. Llaveros Legendarios Nv. 100 + 5 Nuevos Llaveros', en: '2. Legendary Keyrings Lv. 100 + 5 New Keyrings', ja: '2. レジェンドキーリングLv.100＋新5種' },
        image: '/llaveros/Item_KeyRing_11.webp',
        imageCaption: { es: 'Llavero de Estuche de Umbrella · Hasta +90.35% ATK en Repel Mortem a Nv. 100', en: 'Umbrella Case Keyring · Up to +90.35% ATK in Repel Mortem at Lv. 100', ja: 'アンブレラケース・Lv.100でモルテム攻撃力+90.35%' },
        items: {
          es: [
            'Tope Legendario ampliado a Nv. 100: 53,000,045 EXP acumulada y 23,770,860 CP (llegan 3 nuevos ítems de EXP: 1,000 / 10,000 / 100,000).',
            '5 nuevos Llaveros ya activos en /llaveros: Libro de Habilidades (+18.28% Marcha), Emblema R.P.D. (+69.50% Pen. Defensor), Munición Subfusil (+69.50% ATK Atacante), Cápsula Vacuna (+69.50% DEF Tirador) y Estuche Umbrella (+90.35% ATK Repel Mortem).',
            'Recalibración oficial activa: Herramienta de Cambio de Potenciadores y Cupón de Cambio de Valor.'
          ],
          en: [
            'Legendary cap raised to Lv. 100: 53,000,045 total EXP and 23,770,860 CP (plus 3 new EXP items: 1k / 10k / 100k).',
            '5 new Keyrings live in /llaveros: Field Skill Book (+18.28% March), R.P.D. Symbol (+69.50% Def Pen), SMG Ammo (+69.50% Atk ATK), Vaccine Capsule (+69.50% Rng DEF), and Umbrella Case (+90.35% Repel Mortem ATK).',
            'Official Keyring Buff Change Tool and Buff Value Change Voucher now live.'
          ],
          ja: [
            'レジェンド上限Lv.100解放：累計53,000,045 EXP・23,770,860 CP（新EXPアイテム3種追加）。',
            '新キーリング5種を /llaveros に反映済み（アンブレラケースはモルテム攻撃力最大+90.35%）。',
            '装備バフ変更ツール＆数値変更券が実装されました。'
          ]
        }
      },
      {
        title: { es: '3. Skin de Ada Wong, Rebaja a 2,000 Monedas y Nuevos Aspectos', en: '3. Ada Wong Skin, 2,000 Coin Price Cut & New Skin Categories', ja: '3. エイダ衣装・2,000コイン値下げ＆新スキン枠' },
        image: '/portraits/HeroSkin_ADA_L01.webp',
        imageCaption: { es: 'Atuendo de Ada Wong — Activo desde el 17 de diciembre', en: 'Ada Wong Costume — Live December 17', ja: 'エイダ・ウォンのコスチューム（12月17日実装）' },
        items: {
          es: [
            'Todos los Atuendos de Héroe bajan de 5,000 → 2,000 Monedas de Atuendo (reembolso automático de 3,600 monedas si compraste antes).',
            'Nuevos Aspectos de Perfil (+1.5% PS Todas las Tropas) y Aspectos de Efecto de Mansión (+2.0% Penetración Todas las Tropas).',
            'Ruleta Real (VIP 12): cambia Puntos VIP 1:1 a Monedas VIP (2,000 por giro) para conseguir Terragrigia Panic y Regia SOLIS (100 piezas c/u).'
          ],
          en: [
            'Hero Costumes reduced from 5,000 → 2,000 Coins (3,600 Coins refunded by mail to previous buyers).',
            'New Profile Skins (+1.5% All Troop HP) and Mansion Effect Skins (+2.0% All Troop Penetration).',
            'Royal Wheel (VIP 12): exchange VIP Points 1:1 for VIP Coins (2,000/spin) to unlock Terragrigia Panic & Regia SOLIS (100 pieces each).'
          ],
          ja: [
            '全ヒーロー衣装が5,000→2,000コインに値下げ（購入済みユーザーへ3,600コイン返還）。',
            'プロフィールスキン（全部隊HP+1.5%）と邸宅エフェクトスキン（全部隊殺傷力+2.0%）を追加。',
            'VIP 12専用「ロイヤルルーレット」実装（テラグリージア・パニック／レギア・ソリス）。'
          ]
        }
      },
      {
        title: { es: '4. Cambios de Meta, Repel Mortem y Corrección de Errores', en: '4. Meta Changes, Repel Mortem & Bug Fixes', ja: '4. メタ変更・モルテム撃退改善・不具合修正' },
        image: '/recursos/Item_Hero_Epuip_B_13022.webp',
        imageCaption: { es: 'Subfusil LE 5 de HUNK · Nuevo estándar ofensivo en concentraciones', en: 'HUNK LE 5 SMG · New offensive benchmark for Rallies', ja: 'ハンク専用武器 LE 5' },
        items: {
          es: [
            'Regla Sin Duplicados (Arena Táctica / Defensa Total): ya no se puede llevar juntos a Leon Gen 1 + Agente Leon, Chris Gen 2 + BSAA Chris ni Ada Gen 1 + Ada RE:4.',
            'Rising Star’s Spirit: +15% Exploración y +30% Campo durante 42 días al lanzarse una nueva generación en tu Mundo.',
            'Repel Mortem renovado: las Cápsulas de Llavero del ranking pasan de Épicas a Legendarias (1.º ×3, 2.º ×2, 3.º–100.º ×1) + 30 niveles de recompensa por daño de Alianza.',
            'Helipuerto con Luminio ahora suma Velocidad de Marcha y Entrenamiento; Joyas de Operativo dividen niveles altos en sub-pasos sin cambiar el coste total.',
            'Bug Fix (Ada Wong RE:4): resuelto el fallo donde Grappling Gun no aplicaba correctamente sus efectos. Habilidad No Discount de Jake Muller clarificada a inmunidad contra Control de Masas.'
          ],
          en: [
            'No-Duplicate Rule (Tactical Arena / Total Defense): cannot pair Leon Gen 1 + Agent Leon, Chris Gen 2 + BSAA Chris, or Ada Gen 1 + Ada RE:4.',
            'Rising Star’s Spirit: up to +15% Exploration and +30% Field stats for 42 days when a new generation launches.',
            'Repel Mortem overhaul: Alliance Damage Ranking Keyring Capsules upgraded from Epic to Legendary (1st ×3, 2nd ×2, 3rd–100th ×1) + 30 Alliance Damage reward tiers.',
            'Helipad Luminio levels now grant March Speed & Training Speed; Operative Jewels split high tiers into sub-steps with identical total cost.',
            'Bug Fix (Ada Wong RE:4): fixed Grappling Gun not applying properly. Jake Muller No Discount clarified to Crowd Control immunity.'
          ],
          ja: [
            '同一英雄重複不可ルール：レオン、クリス、エイダの世代違いを同じ編成に入れられなくなりました。',
            '新バフ「ライジングスターの魂」：新世代解放から42日間、探索最大+15%・フィールド最大+30%。',
            'モルテム撃退改善：ランキング報酬カプセルがエピック→レジェンドに昇格＋同盟ダメージ報酬30段階追加。',
            'ヘリポートのルミニオ強化に行軍速度＆訓練速度を追加。宝石上位レベルを細分化。',
            '不具合修正：エイダ(RE:4)「グラップリングガン」の効果適用不具合を修正。ジェイクの「値引きなし」を行動妨害免疫に明確化。'
          ]
        }
      }
    ]
  },
  {
    id: 'actualizacion-herramientas-as-7d-skins-mitico',
    date: '12 DIC 2026',
    readTime: '5 min',
    author: 'Red Queen Intelligence',
    version: 'v1.12.2',
    category: 'tools',
    tag: {
      es: 'GUÍA DE NOVEDADES Y HERRAMIENTAS',
      en: 'NEW TOOLS & FEATURES GUIDE',
      ja: '新機能・ツール活用ガイド'
    },
    badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    title: {
      es: 'Gran Renovación de la Wiki: Calculadora de Puntos Cumbre de Ases (7 Días), Modo Mítico 7★+, Sección de Skins y Cómo Usar Cada Herramienta',
      en: 'Major Wiki Overhaul: 7-Day Ace Summit Points Calculator, Mythic 7★+ Mode, Hero Skins Hub & How Every Tool Works',
      ja: 'Wiki大型アップデート：エースサミット7日間ポイント計算機・神話7★+モード・スキン一覧と全ツール使い方ガイド'
    },
    excerpt: {
      es: 'Estrenamos la calculadora completa de 7 días para la Cumbre de Ases (y base SvS) con Asistente de CP y aceleradores con colores de rareza, límites reales P1–P5 en el Árbol de Luminio, fondos oficiales de rareza con Modo Mítico 7★+, sección dedicada de Skins, nuevo render de Albert Wesker y tutorial interactivo en /herramientas.',
      en: 'Introducing the full 7-day Ace Summit (& SvS) Points Calculator with Research CP Assistant and rarity-colored speedups, authentic P1–P5 Luminio Lab limits, official Mythic 7★+ card backgrounds, dedicated Hero Skins showcase & hero tab, full-body Albert Wesker render, and an interactive /herramientas tutorial.',
      ja: 'エースサミット7日間ポイント計算機（研究CPアシスタント・レアリティ色別加速付き）、ルミニウム研究所P1〜P5の実制限対応、公式レアリティ背景＆神話7★+切替、英雄スキン専用セクション＆個別タブ、ウェスカー全身ビジュアル、さらに/herramientas対話型チュートリアルを実装しました。'
    },
    intro: {
      es: 'Hemos desplegado una actualización masiva enfocada en ayudarte a planificar eventos y comparar héroes con máxima precisión. En este boletín te explicamos qué hay de nuevo y cómo sacar el máximo partido a cada herramienta paso a paso.',
      en: 'We have deployed a major update focused on helping you plan competitive events and compare operatives with zero guesswork. Here is everything new and a step-by-step guide on how each tool works.',
      ja: 'イベント計画と英雄比較をより正確かつ快適に行うための大型アップデートを実装しました。追加された全機能と、それぞれの具体的な使い方をわかりやすく解説します。'
    },
    image: '/noticias/Event_1st_2nd_BG_01.webp',
    gallery: [
      {
        src: '/noticias/Event_1st_2nd_BG_01.webp',
        caption: {
          es: 'Nueva Calculadora de Puntos de Eventos (Cumbre de Ases 7 Días + SvS) en /herramientas',
          en: 'New 7-Day Ace Summit & SvS Event Points Calculator inside /herramientas',
          ja: '/herramientas に新登場したエースサミット7日間＆SvSポイント計算機'
        }
      },
      {
        src: '/noticias/Lucky_Box_Wesker.webp',
        caption: {
          es: 'Albert Wesker, Agente Leon y Ada Wong (RE4) con visuales oficiales, armas exclusivas y Modo Mítico 7★+',
          en: 'Albert Wesker, Agent Leon & Ada Wong (RE4) with official renders, exclusive weapons & Mythic 7★+ Mode',
          ja: 'ウェスカー・エージェントレオン・エイダ(RE:4)の公式ビジュアル・専用武器・神話7★+表示'
        }
      }
    ],
    isFeatured: true,
    actionLink: {
      href: '/herramientas?tab=training',
      label: {
        es: 'Abrir Calculadora de Eventos',
        en: 'Open Event Points Calculator',
        ja: 'イベント計算機を開く'
      }
    },
    highlights: {
      es: [
        'Calculadora de Puntos Cumbre de Ases (7 Días) en /herramientas: introduce tu inventario real por día, usa el Asistente de CP de Investigaciones/Luminio y simula colas de tropas con aceleradores con colores de rareza u OCR.',
        'Árbol de Luminio con Requisitos Reales (P1–P5): el simulador respeta ahora el nivel real de tu Laboratorio de Luminio y solo exige el nivel mínimo parcial de cada nodo previo.',
        'Fondos Oficiales y Modo Mítico 7★+ en /heroes y /comparador: alterna entre Legendario (dorado) y Mítico 7★+ (rojo cristalizado) en la galería y el comparador, con estadísticas máximas directas a Nv. 100.',
        'Nueva Sección de Skins / Aspectos: pestaña dedicada en /heroes solo para operativos con skin (Claire y Ashley activas; Ada marcada como No Activada Aún) y pestaña propia Skin / Aspecto dentro de cada héroe.',
        'Gen 6 Pulido + Tutorial Interactivo: cuerpo completo oficial de Albert Wesker, iconos reales de armas exclusivas y habilidades de arma, Modo Rendimiento en el menú superior y tour guiado en /herramientas.'
      ],
      en: [
        '7-Day Ace Summit Points Calculator (/herramientas): enter your actual daily inventory, use the Research/Luminio CP Assistant, and simulate Day 3 troop training queues with rarity-colored speedups or OCR.',
        'Luminio Tree with Real Lab Caps (P1–P5): enforces authentic Luminio Lab prestige caps and exact partial prerequisite levels instead of forcing max level on parent nodes.',
        'Official Card Backgrounds & Mythic 7★+ Mode (/heroes & /comparador): switch between Legendary (gold) and Mythic 7★+ (crimson) visuals with direct Lv. 100 max stats.',
        'Dedicated Hero Skins Hub & Tab: browse only operatives with official skins inside /heroes (Claire & Ashley active; Ada flagged as Not Active Yet) plus a dedicated Skin tab inside each hero dossier.',
        'Gen 6 Polish & Interactive Tools Tutorial: full-body Albert Wesker render, official Gen 6 exclusive weapon & weapon-skill icons, Performance Mode toggle in the Navbar, and a step-by-step tour in /herramientas.'
      ],
      ja: [
        'エースサミット7日間ポイント計算機（/herramientas）：日ごとの手持ち資材から獲得ポイントを算出し、研究CPアシスタントやDay3訓練シミュレーター（レアリティ色別加速・OCR対応）で最適化。',
        'ルミニウム研究ツリーのP1〜P5実制限対応：研究所レベル上限と前提ノードの必要最小レベルを正確に反映し、無駄のない育成ルートを計画可能に。',
        '公式レアリティ背景＆神話7★+モード（/heroes・/comparador）：伝説（金）と神話7★+（紅）をワンタップ切替でき、Lv.100最大ステータスで直接比較可能。',
        '英雄スキン専用セクション＆個別タブ：スキン実装済み英雄のみを一覧表示（クレア・アシュリーは実装済み、エイダは未実装表示）し、各英雄画面に「スキン」タブを追加。',
        '第6世代ビジュアル刷新＆ツールチュートリアル：ウェスカー全身イラスト・専用武器＆武器スキルアイコン完備、ナビバーのパフォーマンス切替、/herramientas対話型ガイドを実装。'
      ]
    },
    sections: [
      {
        title: {
          es: '1. Cómo usar la Calculadora de Puntos Cumbre de Ases (7 Días)',
          en: '1. How to Use the 7-Day Ace Summit Points Calculator',
          ja: '1. エースサミット7日間ポイント計算機の使い方'
        },
        description: {
          es: 'Disponible en /herramientas dentro de la pestaña Puntos SvS / AS. Está diseñada para que sepas exactamente cuántos puntos puedes hacer con lo que tienes en tu mochila antes de gastar recursos:',
          en: 'Live inside /herramientas under the SvS / AS Points tab. Built so you know your exact achievable score from your real inventory before spending a single resource:',
          ja: '/herramientas の「SvS / ASポイント」タブから利用できます。資材を消費する前に実際の獲得予定ポイントを正確に把握できます：'
        },
        items: {
          es: [
            'Elige el Día del Evento (Días 1 al 7): cada día agrupa sus fuentes oficiales de puntos (Luminio, Aceleradores, Equipamiento, Joyas, Tesoros, Archivos de Héroe, Recolección y Aumento de Poder CP) con enlaces directos a nuestras otras calculadoras.',
            'Usa el Asistente de CP de Investigaciones: si no sabes cuánto Poder de Combate (CP) te dará subir tecnología, despliega el asistente para sumar nodos de Luminio o investigaciones base y pasarlo con un clic al cálculo del día.',
            'Simula el Día 3 (Entrenamiento de Tropas): carga tus Aceleradores Generales (1m a 8h) y de Entrenamiento (1m a 1h) —ahora con sus colores oficiales de rareza— o súbelos con Escanear OCR, configura tus colas de entrenamiento/ascenso y revisa tu total semanal frente a tu meta.'
          ],
          en: [
            'Pick any Event Day (Days 1–7): each day organizes its official point sources (Luminio, Speedups, Gear, Jewels, Treasures, Hero Files, Gathering, and CP Gains) with quick links to our companion calculators.',
            'Use the Research CP Assistant: unsure how much Combat Power a research upgrade grants? Open the assistant to sum Luminio or base tech CP presets and apply them directly to your daily score.',
            'Simulate Day 3 (Troop Training): enter your General (1m–8h) and Training (1m–1h) speedups—now styled with official rarity colors—or scan them via OCR, add training/promotion queues, and track your weekly total against your target goal.'
          ],
          ja: [
            'イベント日程（Day 1〜7）を選択：日ごとの公式ポイント項目（ルミニウム、加速、装備、ジュエル、秘宝、英雄ファイル、採集、戦力上昇）を整理し、関連計算機へすぐ移動できます。',
            '研究CPアシスタントを活用：研究で上がる戦力（CP）が分からない時は、アシスタントからルミニウムや基礎研究のプリセットを加算してワンクリック反映できます。',
            'Day 3（部隊訓練）シミュレーター：公式レアリティ色に刷新された汎用加速（1分〜8時間）と訓練加速（1分〜1時間）を入力（またはOCR読込）し、目標スコアとの差分を確認できます。'
          ]
        }
      },
      {
        title: {
          es: '2. Árbol de Luminio con Límites Reales (P1–P5) y 723 Investigaciones Base',
          en: '2. Luminio Tree with Authentic Lab Caps (P1–P5) & 723 Base Techs',
          ja: '2. ルミニウム研究所P1〜P5制限＆基礎研究723種エクスプローラー'
        },
        description: {
          es: 'En la pestaña Luminio (Árbol) de /herramientas actualizamos el simulador con las reglas exactas del juego:',
          en: 'Inside the Luminio (Tree) tab of /herramientas, the simulator now mirrors exact in-game progression rules:',
          ja: '/herramientas の「ルミニウム（ツリー）」タブをゲーム内の実仕様に完全準拠させました：'
        },
        items: {
          es: [
            'Selecciona tu Nivel de Laboratorio de Luminio (P1 a P5): los nodos bloqueados por nivel de edificio te indicarán exactamente qué Prestigio de Laboratorio requieren.',
            'Dependencias Parciales Reales: ya no necesitas llenar al máximo un nodo anterior para avanzar al siguiente; el árbol activa automáticamente solo el nivel mínimo exigido por el juego.',
            'Explorador de Investigaciones Base: justo debajo del árbol puedes consultar las 723 tecnologías del laboratorio normal (costes de recursos, Tierra Rara y CP ganado).'
          ],
          en: [
            'Set your Luminio Lab Level (P1 to P5): nodes gated by building level now display the exact Lab Prestige required.',
            'Real Partial Prerequisites: you no longer have to max a parent node to unlock the next tier—the tree auto-fills only the exact minimum prerequisite level required in-game.',
            'Base Research Explorer: directly below the Luminio tree, browse all 723 regular lab technologies including resource costs, Rare Earth, and Combat Power gains.'
          ],
          ja: [
            'ルミニウム研究所レベル（P1〜P5）を選択：施設レベル制限のあるノードには必要なプレステージ段階が明示されます。',
            '前提レベルの正確な自動設定：親ノードを最大にする必要はなく、ゲーム内で実際に必要な最小レベルのみが自動で確保されます。',
            '基礎研究723種エクスプローラー：ツリー下部から通常研究所の全723研究の必要資源・レアアース・獲得戦力を検索できます。'
          ]
        }
      },
      {
        title: {
          es: '3. Modo Mítico 7★+, Sección de Skins y Fichas Gen 6 a Nv. 100',
          en: '3. Mythic 7★+ Mode, Hero Skins Hub & Lv. 100 Gen 6 Dossiers',
          ja: '3. 神話7★+モード、スキン一覧＆第6世代Lv.100データ刷新'
        },
        description: {
          es: 'Renovamos /heroes, /heroes/:id y /comparador para reflejar fielmente cómo se ven y escalan los operativos en el juego:',
          en: 'We upgraded /heroes, /heroes/:id, and /comparador to match how operatives look and scale in-game:',
          ja: '/heroes・/heroes/:id・/comparador をゲーム内の表示と育成仕様に合わせて大幅にブラッシュアップしました：'
        },
        items: {
          es: [
            'Fondos Oficiales y Toggle Legendario 6★ ↔ Mítico 7★+: al activar la vista Mítica en /heroes o /comparador, todos los Legendarios (y Albert Wesker como Arch-Villano) cambian a su fondo rojo cristalizado oficial.',
            'Sección de Skins / Aspectos en /heroes y Pestaña Propia: consulta de un vistazo los operativos que tienen Aspecto (Claire y Ashley activas; Ada Wong marcada como No Activada Aún) y abre su calculadora de 100 niveles desde la nueva pestaña Skin / Aspecto dentro de cada héroe.',
            'Estadísticas Directas a Nv. 100 y Gen 6 Completo: eliminamos la vista redundante de Nv. 80 para comparar siempre a Nv. 100, estrenamos el render de cuerpo completo de Albert Wesker y conectamos los iconos oficiales de armas exclusivas y habilidades de arma para toda la Gen 6.'
          ],
          en: [
            'Official Card Backgrounds & Legend 6★ ↔ Mythic 7★+ Toggle: flip to Mythic view in /heroes or /comparador to see all Legendary heroes (and Arch-Villain Albert Wesker) switch to their official crimson Mythic card background.',
            'Hero Skins Section & Dedicated Hero Tab: view all operatives with official skins at a glance in /heroes (Claire & Ashley active; Ada Wong flagged as Not Active Yet) and jump straight into their 100-level Skin calculator tab inside each hero dossier.',
            'Direct Lv. 100 Max Stats & Complete Gen 6 Visuals: removed the redundant Lv. 80 toggle for cleaner Lv. 100 comparisons, added Albert Wesker’s full-body render, and wired official Gen 6 exclusive weapon & weapon-skill icons.'
          ],
          ja: [
            '公式カード背景＆伝説6★ ↔ 神話7★+切替：/heroes や /comparador で神話表示に切り替えると、全レジェンダリー英雄（およびウェスカー）が公式の紅い神話背景へ変化します。',
            'スキン一覧＆英雄個別「スキン」タブ：スキン対象英雄（クレア・アシュリー実装済み／エイダ未実装）を /heroes から一覧でき、各英雄ページの専用タブでLv.1〜100の必要素材を計算できます。',
            'Lv.100最大ステータス統一＆第6世代完全版：比較しやすいLv.100表示へ統一し、ウェスカー全身ビジュアルと第6世代の専用武器・武器スキル公式アイコンを反映しました。'
          ]
        }
      },
      {
        title: {
          es: '4. Tutorial Interactivo en /herramientas y Modo Rendimiento',
          en: '4. Interactive /herramientas Tutorial & Performance Mode',
          ja: '4. /herramientas 対話型チュートリアル＆パフォーマンスモード'
        },
        description: {
          es: 'Para que cualquier jugador pueda dominar la web en segundos y navegar fluido desde cualquier dispositivo:',
          en: 'Built so any commander can master every calculator in seconds with smooth 60 FPS navigation on any device:',
          ja: 'どの端末からでも快適に操作し、各計算機の使い方をすぐ把握できるよう改善しました：'
        },
        items: {
          es: [
            'Botón de Tutorial en /herramientas: haz clic en "Ver Tutorial" en la parte superior de /herramientas para recorrer paso a paso Mansión, Puntos SvS / AS, Tesoros/Joyas, Luminio, Villanos y Conversores.',
            'Modo Rendimiento en la Barra Superior: si usas un PC modesto o prefieres cero animaciones, puedes activar o desactivar los efectos Motion Graphics al instante desde el botón de rayo en el menú superior.'
          ],
          en: [
            'Guided Tutorial in /herramientas: click the Tutorial button at the top of /herramientas for a quick step-by-step tour covering Mansion, SvS/AS Points, Treasures/Jewels, Luminio, Villains, and Converters.',
            'Navbar Performance Mode Toggle: toggle Motion Graphics on or off at any time from the top navigation bar so the site stays smooth on every PC and mobile device.'
          ],
          ja: [
            '/herramientas チュートリアルボタン：ページ上部のチュートリアルから、拠点・イベント計算機・秘宝/ジュエル・ルミニウム・ヴィラン・変換機の使い方を順番に確認できます。',
            'ナビバーのパフォーマンス切替：お使いのPCやスマホに合わせて、画面上部のボタンからいつでもモーション演出のON/OFFを切り替えられます。'
          ]
        }
      }
    ]
  },
  {
    id: 'parche-v1-12-0-wesker-ruinas-llaveros',
    date: '26 NOV 2026',
    readTime: '6 min',
    author: 'Red Queen Intelligence',
    version: 'v1.12.0',
    category: 'patch',
    tag: {
      es: 'BOLETÍN DE PARCHE V1.12.0',
      en: 'PATCH v1.12.0 DISPATCH',
      ja: 'パッチ v1.12.0 速報'
    },
    badgeColor: 'bg-red-500/20 text-red-300 border-red-500/40',
    title: {
      es: 'Parche v1.12.0: Generación 6 (Albert Wesker), Ruinas y Villanos Maestros, Rebalanceo x3.3 de Llaveros y Nuevo Meta',
      en: 'Patch v1.12.0: Gen 6 Operatives (Albert Wesker), Ruins & Master Villains, Keyrings x3.3 Rebalance & Meta Update',
      ja: 'パッチ v1.12.0：第6世代英雄（ウェスカー）、遺跡＆ヴィラン覚醒、キーリング3.3倍改修＆最新メタ更新'
    },
    excerpt: {
      es: 'Análisis completo de la actualización v1.12.0 tras cruzar el datamine oficial con hojas verificadas: valores numéricos Nv.1–5 de Albert Wesker, Agente Leon S. Kennedy y Ada Wong (RE4), nueva guía de Ruinas y Villanos Maestros, rebalanceo de Llaveros a 3,049,306 EXP y 3,139,200 CP (+12.53%), recalibración de sub-stats, ajustes en Tier List (BSAA Chris y Sheva a S) y calibración exacta de Tesoros Míticos.',
      en: 'Full intelligence report on Patch v1.12.0 cross-verified against official game sheets: Lv.1–5 skill numbers for Albert Wesker, Agent Leon S. Kennedy & Ada Wong (RE4), Ruins & Master Villains guide, Keyrings Lv.11–30 rebalance to 3,049,306 EXP and 3,139,200 CP (+12.53%), substat recalibration tools, Tier List shift (BSAA Chris & Sheva to S) and Mythic Treasures calibration.',
      ja: 'v1.12.0大型アップデート完全解析：ウェスカー・エージェントレオン・エイダ(RE:4)のLv.1〜5実数値反映、遺跡＆ヴィラン強化・覚醒ガイド、キーリングLv.30曲線刷新（累計3,049,306 EXP・3,139,200 CP・+12.53%）、サブステ再調整機能、Tier List改定（BSAAクリス＆シェバをSへ）、神話秘宝コスト精密修正を一挙公開。'
    },
    intro: {
      es: 'La versión v1.12.0 marca el salto de poder más agresivo desde el lanzamiento de Resident Evil: Survival Unit. Hemos extraído todas las tablas actualizadas del cliente y las hemos cruzado contra datos verificados de jugadores para actualizar cada calculadora, ficha de operativo y composición meta en resudb.com.',
      en: 'Update v1.12.0 introduces the steepest power scaling leap since launch. We unpacked every updated client sheet and cross-checked it against verified player spreadsheets to bring exact numbers to every calculator, operative dossier, and meta squad across resudb.com.',
      ja: 'バージョンv1.12.0はリリース以来最大規模の戦力インフレをもたらしました。ゲームクライアントから全最新テーブルを抽出し、プレイヤー検証データと照合のうえ、resudb.comの全計算機・英雄データ・メタ編成を最新仕様へアップデートしました。'
    },
    image: '/noticias/Villain_BG_01_High.webp',
    gallery: [
      {
        src: '/noticias/Villain_BG_01_High.webp',
        caption: {
          es: 'Sistema de Ruinas y Villanos Maestros (Krauser, Excella y Albert Wesker) en v1.12.0',
          en: 'Ruins & Master Villains System (Krauser, Excella & Albert Wesker) in v1.12.0',
          ja: 'v1.12.0 新システム「遺跡＆マスターヴィラン」（クラウザー・エクセラ・ウェスカー）'
        }
      },
      {
        src: '/noticias/Lucky_Box_Wesker.webp',
        caption: {
          es: 'Caja Táctica y despliegue de Generación 6 liderada por Albert Wesker',
          en: 'Gen 6 Tactical Drop featuring Albert Wesker, Agent Leon & Ada Wong (RE4)',
          ja: 'アルバート・ウェスカーら第6世代レジェンダリー英雄参戦'
        }
      },
      {
        src: '/noticias/Event_1st_2nd_BG_01.webp',
        caption: {
          es: 'Celebración del 1er Aniversario y rebalanceo masivo de Llaveros a Nv.30 (3.14M CP)',
          en: '1st Anniversary Event Banner alongside the Keyring Lv.11–30 3.14M CP Overhaul',
          ja: '1周年記念イベント＆キーリングLv.30（最大313万CP）大規模バランス調整'
        }
      }
    ],
    isFeatured: false,
    actionLink: {
      href: '/guias/ruinas-y-villanos-maestros',
      label: {
        es: 'Ver Guía de Ruinas y Villanos',
        en: 'Open Ruins & Villains Guide',
        ja: '遺跡＆ヴィラン攻略ガイドを見る'
      }
    },
    highlights: {
      es: [
        'Operativos Gen 6 Completos: Albert Wesker, Agente Leon S. Kennedy y Ada Wong (RE4) ya muestran sus porcentajes reales Nv.1–Nv.5, fondos oficiales y voces interactivas (EN/JA).',
        'Nuevo Sistema Ruinas y Villanos Maestros: Publicada la guía táctica en /guias/ruinas-y-villanos-maestros con costes exactos de Mejoradores, Pociones I/II/III y tasas de Despertar.',
        'Rebalanceo Masivo de Llaveros (/llaveros): Nv.11–30 escalan a 3,049,306 EXP acumulada y 3,139,200 CP Legendario; los 12 buffs principales de combate suben a +12.13%–+12.53% (~3.3x).',
        'Recalibración y Reroll de Sub-stats: Actualizadas las 480 entradas (96 sub-estadísticas × 5 rarezas) e incorporada la mecánica oficial de Herramienta de Recalibración y Cupón de Reroll.',
        'Ajuste de Tier List y Equipos Meta 5v5: Trinidad Gen 6 entra en SS con nueva formación Meta #1 sinérgica, mientras BSAA Chris y Sheva pasan a Tier S en tablas competitivas.',
        'Auditoría de Tesoros Míticos (/herramientas): Corregidas las 16 filas de Mythic T1 a Mythic+++ T4 tras auditar el Excel maestro (total exacto ×6: 12.9M Frag., 145,920 Pulidor, 28,020 Planos, 2,640 Avanzados).'
      ],
      en: [
        'Complete Gen 6 Dossiers: Albert Wesker, Agent Leon S. Kennedy, and Ada Wong (RE4) now show authentic Lv.1–Lv.5 skill percentages, custom backgrounds, and voice lines.',
        'Ruins & Master Villains System: Published full tactical dossier at /guias/ruinas-y-villanos-maestros with verified Enhancer/Drug I-II-III costs and Awakening odds.',
        'Keyrings x3.3 Rebalance (/llaveros): Levels 11–30 scale to 3,049,306 cumulative EXP and 3,139,200 Legendary CP; all 12 main combat buffs surge to +12.13%–+12.53%.',
        'Substat Recalibration & Reroll: Updated all 480 entries (96 substats × 5 tiers) and added official Changer Tool and Reroll Ticket recalibration intel.',
        'Tier List & Real 5v5 Meta Teams: Gen 6 Trinity headlines Tier SS and replaces the Meta #1 showcase squad, while BSAA Chris and Sheva move to Tier S.',
        'Mythic Treasures Calibration (/herramientas): Fixed all 16 Mythic T1–T4 rows against verified sheet totals (×6 set: 12.9M Frags, 145,920 Polish, 28,020 Blueprints, 2,640 Adv. Polish).'
      ],
      ja: [
        '第6世代英雄データ完全版：アルバート・ウェスカー、エージェント・レオン、エイダ(RE:4)のLv.1〜5スキル実数値、専用背景、ボイス音声を実装。',
        '新システム「遺跡＆マスターヴィラン」：クラウザー、エクセラ、ウェスカーの必要強化素材数・ポーションI〜III・覚醒成功率を /guias/ruinas-y-villanos-maestros に公開。',
        'キーリングLv.11〜30大規模強化（/llaveros）：累計3,049,306 EXP・レジェンダリー最大3,139,200 CPへ拡張され、戦闘系12種の主要効果も+12.13%〜+12.53%（約3.3倍）に上昇。',
        'サブステ480種刷新＆再調整：全96種×5レアリティの数値をv1.12.0準拠に更新し、再調整ツール・リロールクーポンによる仕様を解説。',
        'Tier List＆実践5v5メタ編成更新：第6世代トリオがSSランク＆META #1編成に参戦し、BSAAクリス＆シェバをSランクへ調整。',
        '神話秘宝コスト精密修正（/herramientas）：Mythic T1〜Mythic+++ T4の16段階の丸め誤差を修正し、6部位合計（12.9M破片 / 145,920研磨剤 / 28,020設計図 / 2,640上級）を完全一致。'
      ]
    },
    sections: [
      {
        title: {
          es: '1. Operativos Gen 6 con Datos Numéricos y VIP Oficiales',
          en: '1. Gen 6 Operatives with Verified Lv.1–5 Values & VIP Skill',
          ja: '1. 第6世代オペレーターのLv.1〜5スキル数値・VIP効果実装'
        },
        description: {
          es: 'Eliminamos los marcadores sin resolver ({0}/{1}) en Albert Wesker, Agente Leon y Ada Wong (RE4), inyectando las escalas exactas de nivel 1 a nivel 5 directamente desde las tablas de combate:',
          en: 'All unresolved placeholders have been replaced for Albert Wesker, Agent Leon, and Ada Wong (RE4) using verified Lv.1 to Lv.5 scaling values:',
          ja: '未解決のプレースホルダーを全て解消し、公式データから抽出したLv.1〜Lv.5の実戦値を反映しました：'
        },
        image: '/noticias/Lucky_Box_Wesker.webp',
        imageCaption: {
          es: 'Despliegue Gen 6 liderado por Albert Wesker (Defensor SS+)',
          en: 'Gen 6 banner headlined by Albert Wesker (SS+ Defender)',
          ja: '第6世代ピックアップ：アルバート・ウェスカー（SS+ディフェンダー）'
        },
        items: {
          es: [
            'Albert Wesker (Defensor): Golpe potente alcanza 100%–304% de daño ignorando defensa; Impacto Crítico sube a 450%–810% (-6%–30% DEF) y se añade su habilidad VIP Gran Maestro (+3%–18% Penetración y Salud pasiva global).',
            'Agente Leon S. Kennedy (Atacante): Mira con biosensor escala de 510% a 900% eliminando escudos; Patada de contraataque inflige 300%–720% con inmunidad y Enseñanzas del instructor recorta -1s–5s de CD.',
            'Ada Wong (RE4) (Ranger): Pistola con gancho dispara 10 ráfagas de 30%–60% en el aire (invulnerable), activa escudo cruzado de 20%–40% junto a Agente Leon y otorga 4%–20% de evasión a Rangers aliados.'
          ],
          en: [
            'Albert Wesker (Defender): Power Strike scales 100%–304% ignoring Defense; Critical Impact hits 450%–810% (-6%–30% DEF), plus global passive VIP skill Grandmaster (+3%–18% Penetration & HP).',
            'Agent Leon S. Kennedy (Attacker): Biosensor Scope scales 510%–900% with shield removal; Counter Kick strikes for 300%–720% immune damage while cutting skill cooldown by 1s–5s.',
            'Ada Wong (RE4) (Ranger): Grappling Gun fires 10 airborne hits of 30%–60% AoE damage, triggers a 20%–40% cross-synergy shield with Agent Leon, and grants 4%–20% Ranger dodge.'
          ],
          ja: [
            'アルバート・ウェスカー（ディフェンダー）：掌打は防御無視で100%〜304%、クリティカルインパクトは450%〜810%（防御-6%〜30%）に成長。さらにVIPスキル「グランドマスター」（全体貫通＆HP+3%〜18%）も収録。',
            'エージェント・レオン（アタッカー）：特殊スコープが510%〜900%＋シールド解除、カウンターキック300%〜720%無敵、パッシブでCDを1〜5秒短縮。',
            'エイダ・ウォン(RE:4)（レンジャー）：フックショットで空中無敵の30%〜60%×10回攻撃、エージェント・レオンとの連携シールド（20%〜40%）、味方レンジャー回避+4%〜20%を付与。'
          ]
        }
      },
      {
        title: {
          es: '2. Nuevo Edificio Ruinas y Progresión de Villanos Maestros',
          en: '2. New Ruins Building & Master Villains Progression',
          ja: '2. 新拠点施設「遺跡」＆マスターヴィラン育成システム'
        },
        description: {
          es: 'El parche v1.12.0 desbloquea las Ruinas junto al árbol de habilidades de Villano para Krauser, Excella y Wesker. Consulta el desglose completo en nuestra nueva guía Ruinas y Villanos Maestros:',
          en: 'Update v1.12.0 introduces the Ruins building and dedicated Villain skill trees for Krauser, Excella, and Wesker. Full breakdown now live in our Ruins & Master Villains guide:',
          ja: 'v1.12.0で解禁された「遺跡」と3名のヴィラン専用強化ツリーの詳細コストを新規攻略ガイドとして公開しました：'
        },
        image: '/guias/T_Villain_Base_01.webp',
        imageCaption: {
          es: 'Edificio Ruinas para entrenamiento y despertar de Villanos Maestros',
          en: 'Ruins Facility for training and awakening Master Villains',
          ja: 'ヴィランのスキル強化・覚醒を行う新施設「遺跡」'
        },
        items: {
          es: [
            'Costes Exactos de Habilidad y Ruptura: Krauser (tope Nv.70) exige 541,815 Mejoradores y 1,993/425/128 Pociones I/II/III; Excella (Nv.80) sube a 840,135 y 2,873/625/248; Albert Wesker (Nv.100) consume 1,954,025 Mejoradores y 6,161/1,251/698 Pociones.',
            'Catalizadores Normal vs Avanzado: A partir de calidad Legendaria (Nv.50), el Catalizador Avanzado eleva la probabilidad de éxito inmediato del 15% al 35% para asegurar tu umbral de 1.00.'
          ],
          en: [
            'Exact Ability & Breakthrough Costs: Krauser (Lv.70 cap) needs 541,815 Enhancers and 1,993/425/128 Drugs I/II/III; Excella (Lv.80) takes 840,135 and 2,873/625/248; Albert Wesker (Lv.100) totals 1,954,025 Enhancers and 6,161/1,251/698 Drugs.',
            'Standard vs Advanced Awakening Catalyst: At Legendary grade (Lv.50 cap), the Advanced Catalyst boosts upgrade success rate from 15% up to 35%.'
          ],
          ja: [
            '能力強化＆突破コスト実測：クラウザー（上限Lv.70）は強化材541,815個・薬I/II/III 1,993/425/128個、エクセラ（Lv.80）は840,135個・2,873/625/248個、ウェスカー（Lv.100）は1,954,025個・6,161/1,251/698個が必要。',
            '覚醒触媒（通常 vs 上級）：レジェンダリー品質（上限Lv.50）では上級触媒の使用で上昇確率が15%から35%へと大幅に向上します。'
          ]
        }
      },
      {
        title: {
          es: '3. Rebalanceo Masivo de Llaveros (3.04M EXP / 3.13M CP) y Recalibración',
          en: '3. Massive Keyrings Overhaul (3.04M EXP / 3.13M CP) & Recalibration',
          ja: '3. キーリング大規模上方修正（304万EXP / 313万CP）＆再調整仕様'
        },
        description: {
          es: 'La antigua referencia de v1.10.1 quedó atrás: v1.12.0 multiplicó drásticamente el escalado de niveles 11 a 30 en Llaveros y corrigió la confusión del antiguo tooltip:',
          en: 'The v1.10.1 ceiling has been shattered: v1.12.0 heavily re-scaled Keyring levels 11 through 30 across CP, EXP, and combat stats:',
          ja: 'v1.10.1の旧上限から一変し、v1.12.0ではLv.11〜30の戦力・必要EXP・戦闘バフが大幅に引き上げられました：'
        },
        items: {
          es: [
            'Curva Real de EXP: Sumar niveles 1 a 10 sigue costando 27,000 EXP y hasta Nv.20 419,460 EXP, pero llevar un llavero a Nivel 30 completo requiere ahora 3,049,306 EXP acumuladas (418,862 EXP solo del 29 al 30).',
            'Salto a 3,139,200 CP y +12.53%: Los 12 llaveros principales de combate ahora alcanzan +12.13% a +12.53% en Legendario (+9.86%–+10.21% en Épico), junto con un salto x3.3 en las 96 sub-estadísticas de combate.',
            'Recalibración en /llaveros: Añadida la documentación oficial de Herramienta para cambiar potenciadores y Cupón de Reroll, además del Excel v1.12.0 actualizado.'
          ],
          en: [
            'True Cumulative EXP Curve: Levels 1–10 cost 27,000 EXP and Lv.20 totals 419,460 EXP, while reaching Level 30 now requires 3,049,306 cumulative EXP (418,862 EXP on Lv.29→30 alone).',
            'Leap to 3,139,200 CP & +12.53%: All 12 main combat Keyrings scale to +12.13%–+12.53% Legendary (+9.86%–+10.21% Epic), paired with a ~3.3x multiplier on all 96 combat substats.',
            'Recalibration Intel at /llaveros: Documented the new Substat Value Changer Tool and Type Reroll Ticket alongside the updated v1.12.0 Excel sheet.'
          ],
          ja: [
            '真の累計EXP曲線：Lv.1〜10は27,000 EXP、Lv.20は419,460 EXP、Lv.30完全育成には累計3,049,306 EXP（Lv.29→30のみで418,862 EXP）が必要となります。',
            '3,139,200 CP＆+12.53%への跳躍：戦闘系12種キーリングはレジェンダリー最大+12.13%〜+12.53%（エピック+9.86%〜+10.21%）へ強化され、96種サブステも約3.3倍に上昇。',
            '/llaveros に再調整情報を配備：効果値変更ツール・効果種別リロールクーポンの仕様解説とv1.12.0対応Excelを配信中。'
          ]
        }
      },
      {
        title: {
          es: '4. Tier List v1.12.0 y Corrección de Tesoros Míticos',
          en: '4. v1.12.0 Tier List Shift & Mythic Treasures Calibration',
          ja: '4. Tier List v1.12.0 改定＆神話秘宝データの精密補正'
        },
        description: {
          es: 'Completamos la actualización recalibrando el meta competitivo y auditando nuestra calculadora de Tesoros Míticos en /herramientas:',
          en: 'We wrapped this release by realigning competitive rankings and patching Mythic Treasure step totals inside /herramientas:',
          ja: '競技メタの再編と、/herramientas の神話秘宝計算データの完全検証を完了しました：'
        },
        items: {
          es: [
            'Reajuste en /tier-list: Albert Wesker, Agente Leon y Ada Wong (RE4) lideran la tabla SS (y S en Early Game) junto a dos formaciones reales Meta 5v5, mientras BSAA Chris Redfield y Sheva Alomar bajan a Tier S tras la llegada de Gen 6.',
            'Tesoros Míticos Exactos: Corregidas las 16 filas de Mythic T1 a Mythic+++ T4 según la auditoría del Excel oficial y LordTreasureSheet (total exacto para las 6 piezas: 12,900,000 Fragmentos, 145,920 Pulidor, 28,020 Planos y 2,640 Pulidor Avanzado).'
          ],
          en: [
            'Updated /tier-list: Albert Wesker, Agent Leon, and Ada Wong (RE4) debut in SS (S in Early Game) with two clickable 5v5 Meta formations, while BSAA Chris and Sheva move to Tier S.',
            'Calibrated Mythic Treasures: Rectified all 16 Mythic T1 to Mythic+++ T4 tiers to match LordTreasureSheet and the community Excel (full ×6 set: 12,900,000 Frags, 145,920 Polish, 28,020 Blueprints, 2,640 Adv. Polish).'
          ],
          ja: [
            '/tier-list 改定：ウェスカー・エージェントレオン・エイダ(RE:4)を暫定SS（序盤S）に配置し実践5v5編成2種を公開。BSAAクリス＆シェバをSランクへ調整しました。',
            '神話秘宝コスト精密化：Mythic T1〜Mythic+++ T4の16行を検証済みシート基準に是正（6部位合計：破片12,900,000 / 研磨剤145,920 / 設計図28,020 / 上級2,640）。'
          ]
        }
      }
    ]
  },
  {
    id: 'gran-actualizacion-3-fases-wiki',
    date: '09 OCT 2026',
    readTime: '6 min',
    author: 'Red Queen Intelligence',
    version: 'v1.10.1',
    category: 'tools',
    tag: {
      es: 'MEGA-ACTUALIZACIÓN & 3 FASES',
      en: 'MAJOR EXPANSION & 3 PHASES',
      ja: '超大型アップデート＆3大フェーズ'
    },
    badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    title: {
      es: 'Gran Despliegue de la Base de Datos: Las 3 Fases Tácticas (Mansión P1–P10, Conversores y Llaveros)',
      en: 'Major Database Expansion: The 3 Tactical Phases (Mansion P1–P10, Converters & Keyrings)',
      ja: '大型データベース配備：3大戦術フェーズの完全実装（邸宅P1〜P10、換算機、キーリング）'
    },
    excerpt: {
      es: 'Completada la integración de las 3 Fases del plan táctico: Fase 1 con calibración milimétrica de Calculadoras (Mansión P1–P10 con recursos comunes y tiempos base, Investigación de Luminio, Tesoros y Joyas Míticas), Fase 2 con el Centro de Conversores Tácticos (/conversores: Intercambio de Tesoros semanal, Optimizador de Aceleradores, Mochila Segura anti-saqueo), y Fase 3 con la enciclopedia interactiva de Llaveros (/llaveros: 42 modelos, 193,790 EXP a Nv.30, 255K CP y 96 sub-stats).',
      en: 'Full deployment concluded across all 3 Tactical Phases: Phase 1 brings calibrated Calculators (Mansion P1–P10 with common resources and build times, Luminio Research, Mythic Treasures & Jewels), Phase 2 introduces the Tactical Converters Hub (/conversores: Weekly Treasure Exchange, Speedup Optimizer, Safe Backpack anti-raid protection), and Phase 3 launches the Keyrings encyclopedia (/llaveros: 42 models, 193,790 EXP to Lv. 30, 255K CP & 96 sub-stats).',
      ja: '戦術計画の3大フェーズを完全実装：フェーズ1の高精度計算機群（邸宅P1〜P10の基本資材・所要時間、ルミニオ研究、神話秘宝＆宝石）、フェーズ2の新設・戦術換算ハブ（/conversores：週間秘宝交換、加速アイテム最適化、略奪保護セーフバックパック）、フェーズ3のキーリング大百科（/llaveros：全42種、Lv.30累計193,790 EXP、最大255K CP、96種サブステ）。'
    },
    intro: {
      es: 'Durante las últimas jornadas hemos ejecutado una reestructuración y calibración sin precedentes en toda la suite de herramientas y base de datos de Resident Evil: Survival Unit. Para responder a las exigencias estratégicas de los comandantes, desglosamos aquí en detalle las 3 Fases completadas que transforman la planificación de tu base, optimizan la conversión de tus recursos y dominan el equipamiento supremo del Maletín Attaché.',
      en: 'Over recent cycles, we executed an unprecedented overhaul and calibration across the entire database suite for Resident Evil: Survival Unit. To empower commanders with peak strategic planning, this comprehensive dispatch details all 3 completed phases, revamping base progression, resource conversion economics, and Attaché Case gear mastery.',
      ja: 'ここ数週間にわたり、『バイオハザード サバイバルユニット』のデータベースツール群に対して全面改修と精密較正を実施しました。指揮官の皆様の高度な戦術的要求に応えるべく、基地発展計画、資材換算経済、アタッシェケース装備の運用を一変させる完了済みの「3大フェーズ」の全容をここに公開します。'
    },
    image: '/llaveros/keyrings_upgrade_showcase.webp',
    gallery: [
      {
        src: '/llaveros/keyrings_upgrade_showcase.png',
        caption: {
          es: 'Fase 3: Calculadora táctica de EXP para subir Llaveros de Nivel 1 a 30 en /llaveros',
          en: 'Phase 3: Tactical Keyring EXP Calculator (Level 1 to 30) in /llaveros',
          ja: 'フェーズ3：/llaveros のキーリングLv.1〜30戦術EXP計算機'
        }
      },
      {
        src: '/noticias/Banner_Hottime_Troop_Main.webp',
        caption: {
          es: 'Fase 2: Centro de Conversores Tácticos, Aceleradores y Mochila Segura en /conversores',
          en: 'Phase 2: Tactical Converters Hub, Speedups & Safe Backpack in /conversores',
          ja: 'フェーズ2：/conversores の戦術換算ハブ、加速計算機、セーフバックパック'
        }
      },
      {
        src: '/noticias/Event_BingoSeason01_bg_C.webp',
        caption: {
          es: 'Fase 1: Calibración de Mansión P1–P10 y Guía Completa de Nivel 1 a 30 en /guias/mansion-nivel-1-a-30',
          en: 'Phase 1: Mansion P1–P10 Calibration and Comprehensive Lv. 1 to 30 Guide at /guias/mansion-nivel-1-a-30',
          ja: 'フェーズ1：邸宅P1〜P10較正および /guias/mansion-nivel-1-a-30 のLv.1〜30完全攻略ガイド'
        }
      }
    ],
    isFeatured: false,
    actionLink: {
      href: '/llaveros',
      label: {
        es: 'Explorar Sistema de Llaveros',
        en: 'Explore Keyrings System',
        ja: 'キーリングシステムを開く'
      }
    },
    highlights: {
      es: [
        'Fase 1: Mansión P1–P10 con recursos comunes (Comida, Madera, Hierro, Petróleo), tiempos de construcción base y Guía interactiva de Nivel 1 a 30 en /guias/mansion-nivel-1-a-30.',
        'Fase 1: Calibración oficial de Árbol de Luminio (ratio exacto 1.3 Polvo/Piedras), Tesoros Míticos (Mythic++++ calibrado) y Joyas Míticas (costos de gemas en bruto).',
        'Fase 2: Lanzamiento del Centro de Conversores Tácticos (/conversores) con Tienda de Intercambio de Tesoros (cupo semanal), Mochila de Recursos Seguros y Optimizador de Aceleradores.',
        'Fase 2: Estimador de puntos para Cumbre de Ases (~30 pts/min) y comprobador inverso de aceleración para construcciones e investigaciones.',
        'Fase 3: Base de Datos de Llaveros (/llaveros) con 42 modelos extraídos, calculadora de EXP Nivel 1 a 30 (193,790 EXP acumulada) y tabla de Poder de Combate hasta 255,420 CP.',
        'Fase 3: Catálogo interactivo de 96 Sub-Estadísticas con desglose del 20% para los 5 candidatos iniciales/finales y descarga oficial del Excel de 30 niveles.',
        '100% Internacionalización (i18n): Todas las calculadoras, conversores, fichas técnicas y compuertas de seguridad Umbrella verificadas en Español, Inglés y Japonés.'
      ],
      en: [
        'Phase 1: Mansion P1–P10 with common resources (Food, Wood, Iron, Oil), base build times, and comprehensive Lv. 1 to 30 Guide at /guias/mansion-nivel-1-a-30.',
        'Phase 1: Official calibration of Luminio Tree (exact 1.3 Powder/Stone ratio), Mythic Treasures (Mythic++++ benchmarks), and Mythic Jewels (rough gem costs).',
        'Phase 2: Launch of the Tactical Converters Hub (/conversores) featuring Treasure Exchange (weekly cap tracker), Safe Resource Backpack, and Speedup Optimizer.',
        'Phase 2: Ace Commander point scoring estimator (~30 pts/min) and reverse project speedup verifier for construction & research.',
        'Phase 3: Keyrings Database (/llaveros) with 42 extracted models, Level 1 to 30 EXP Calculator (193,790 cumulative EXP), and Combat Power table up to 255,420 CP.',
        'Phase 3: Interactive 96 Sub-Stats catalog breaking down 20% chances across 5 roll candidates, plus official 30-level Excel spreadsheet download.',
        '100% Internationalization (i18n): All calculators, converters, milestone dossiers, and Umbrella blast door transitions verified in Spanish, English, and Japanese.'
      ],
      ja: [
        'フェーズ1：邸宅P1〜P10の基本資材（食糧、木材、鉄、石油）、基礎所要時間、および /guias/mansion-nivel-1-a-30 のLv.1〜30完全攻略ガイド。',
        'フェーズ1：ルミニオ研究樹（粉末/原石 比率1.3）、神話秘宝（Mythic++++実測値）、神話宝石（原石コスト）の公式データ較正。',
        'フェーズ2：戦術換算ハブ（/conversores）の開設（週間秘宝交換上限チェック、略奪保護セーフバックパック、加速最適化ツール）。',
        'フェーズ2：エース司令官イベントの獲得ポイント試算（約30 pt/分）および建設・研究の逆算所要時間チェッカー。',
        'フェーズ3：キーリング完全DB（/llaveros）の公開（全42モデル、Lv.1〜30累計193,790 EXP計算機、最大255,420 CP表）。',
        'フェーズ3：各20%の5候補抽選を網羅した96種サブステータスカタログ、および公式30レベルExcel直接ダウンロード。',
        '100%多言語対応（i18n）：全計算ツール、換算機、詳細解説、アンブレラ防壁ドア演出が日本語・英語・スペイン語で完全動作。'
      ]
    },
    sections: [
      {
        title: {
          es: '1. Fase 1: Calibración Milimétrica de Calculadoras (Mansión P1–P10, Luminio, Tesoros y Joyas)',
          en: '1. Phase 1: Millimetric Calculator Calibration (Mansion P1–P10, Luminio, Treasures & Jewels)',
          ja: '1. フェーズ1：高精度計算機群の較正（邸宅P1〜P10、ルミニオ、秘宝、宝石）'
        },
        description: {
          es: 'Eliminamos cualquier placeholder o estimación en las herramientas actuales, calibrando los valores con datos 100% verificados del juego:',
          en: 'We eliminated all placeholders and estimates from existing tools, recalibrating values with 100% verified in-game mechanics:',
          ja: '既存ツール内のプレースホルダーや推測値を全廃し、100%検証済みのゲーム内数値で再較正しました：'
        },
        image: '/noticias/Event_BingoSeason01_bg_C.webp',
        imageCaption: {
          es: 'Calibración de Mansión P1–P10 y Guía Nivel 1 a 30 en /herramientas',
          en: 'Mansion P1–P10 calibration and Lv. 1 to 30 Guide in /herramientas',
          ja: '/herramientas の邸宅P1〜P10較正およびLv.1〜30ガイド'
        },
        items: {
          es: [
            'Mansión P1–P10 con Recursos Comunes y Tiempos Base: La calculadora de Mansión en /herramientas ahora suma en tiempo real Comida, Madera, Hierro, Petróleo y Tiempo Base de Construcción en cada paso y fase.',
            'Corrección del Algoritmo de Requisitos: Al calcular Mansión Nivel N (ej. P3 a P4), los requisitos asumen por defecto el nivel anterior (P3), mostrando únicamente los edificios faltantes (Centro de Alianza y Taller Pesado) sin arrastrar pasos innecesarios de P1 o P2.',
            'Guía Completa de Mansión Nivel 1 a 30: Publicada la guía táctica en /guias/mansion-nivel-1-a-30 con buscador interactivo, filtros por rango (1-10, 11-20, 21-30) y tabla comparativa de Poder de Combate.',
            'Árbol de Investigación de Luminio: Sustituidos valores preliminares por las curvas oficiales (Recuperación 102-1500, Tratamiento 51-765, Entrenamiento 102-1500) y cálculo en vivo de Piedras con el ratio exacto (Polvo / 1.3).',
            'Tesoros Míticos y Joyas Míticas: Calibración de rarezas superiores (Mythic+++ y Mythic++++) y costos reales de gemas en bruto (hasta 650 Rough Jewels en Mythic++++).'
          ],
          en: [
            'Mansion P1–P10 with Common Resources & Base Build Times: The Mansion Calculator at /herramientas now tracks Food, Wood, Iron, Oil, and Base Construction Time live across all phases.',
            'Dependency Algorithm Rectification: Upgrading to Mansion Level N (e.g. P3 to P4) correctly defaults missing buildings to Level N-1 (P3), displaying only immediate requirements (Alliance Center & Heavy Workshop) without dragging unnecessary legacy steps.',
            'Comprehensive Mansion Level 1 to 30 Guide: Published the complete tactical dossier at /guias/mansion-nivel-1-a-30 featuring interactive search, milestone filters (1-10, 11-20, 21-30), and Combat Power charts.',
            'Luminio Research Tree: Replaced preliminary numbers with verified curves (Recovery 102-1500, Treatment 51-765, Training 102-1500) and live Stone conversion using the exact 1.3 ratio (Powder / 1.3).',
            'Mythic Treasures & Mythic Jewels: Recalibrated top-tier milestones (Mythic+++ and Mythic++++) alongside authentic rough gem costs (up to 650 Rough Jewels for Mythic++++).'
          ],
          ja: [
            '邸宅P1〜P10の基本資材＆基礎所要時間：/herramientas の邸宅計算機が、食糧・木材・鉄・石油および基礎建設時間を全フェーズでリアルタイム算出。',
            '前提条件アルゴリズムの是正：邸宅Lv.N（例：P3→P4）への強化時、未指定施設は前レベル（P3）を自動適用し、必須となる同盟センターや重機工場のみを正確に抽出。',
            '邸宅Lv.1〜30完全攻略ガイド：/guias/mansion-nivel-1-a-30 にリアルタイム検索、ランクフィルター（1-10、11-20、21-30）、戦力（CP）一覧表を備えた特設ガイドを公開。',
            'ルミニオ研究樹の精密化：回収（102-1500）、治療（51-765）、訓練（102-1500）の公式成長曲線を反映し、比率1.3（粉末/1.3）による原石リアルタイム換算を実装。',
            '神話秘宝＆神話宝石：上位ランク（Mythic+++、Mythic++++）の正確な数値と、Mythic++++に必要な最大650個の原石コストを精密較正。'
          ]
        }
      },
      {
        title: {
          es: '2. Fase 2: Nuevo Centro de Conversores Tácticos (/conversores)',
          en: '2. Phase 2: New Tactical Converters Hub (/conversores)',
          ja: '2. フェーズ2：新設・戦術換算ハブ（/conversores）'
        },
        description: {
          es: 'Creamos una suite integral de conversores tácticos para optimizar tus decisiones de inventario y compras semanales:',
          en: 'We established an all-in-one tactical conversion suite to optimize inventory decisions and weekly shop investments:',
          ja: 'インベントリ管理や週間ショップ購入の意思決定を最適化するため、包括的な戦術換算ハブを開設しました：'
        },
        image: '/noticias/Banner_Hottime_Troop_Main.webp',
        imageCaption: {
          es: 'Suite de Conversores Tácticos, Intercambio de Tesoros y Aceleradores en /conversores',
          en: 'Tactical Converters Suite, Treasure Exchange & Speedups at /conversores',
          ja: '/conversores の戦術換算ハブ、秘宝交換、加速最適化'
        },
        items: {
          es: [
            'Tienda de Intercambio de Tesoros Míticos: Conversión bidireccional ("Tengo" vs "Necesito") con ratios oficiales (Cheat Sheet R23-R30), comprobador de cupo semanal (Weekly Cap), semanas de reseteo requeridas y evaluación de eficiencia Red Queen.',
            'Calculadora y Optimizador de Aceleradores: Cuantificación en 10 denominaciones (1m a 3d) y 5 categorías (Construcción, Investigación, Entrenamiento, Curación, Universal), cálculo en Días/Horas/Minutos y estimador de puntos para el evento Cumbre de Ases (~30 pts/min).',
            'Comprobador Inverso de Aceleradores: Ingresa los días y horas de un proyecto pendiente para verificar al instante si tus reservas de aceleradores cubren la totalidad de la obra.',
            'Mochila de Recursos Seguros (Safe Resource Packs): Cuantificador de cajas cerradas (1K a 5M) para Comida, Madera, Hierro, Petróleo y Maletines de Selección, comparativa con Mansión P1–P10 y alerta de blindaje anti-saqueos (recursos protegidos de incursiones enemigas hasta el momento de construir).',
            'Conversor de Luminio: Conversor bidireccional instantáneo entre Polvo de Luminio y Piedras de Luminio (ratio exacto 1.3).',
            'Acceso a Equipamiento y Armas Exclusivas (+1 a +20): Integrada tarjeta de acceso directo a la calculadora de equipo exclusivo de operativos.'
          ],
          en: [
            'Mythic Treasure Exchange Shop: Bidirectional conversion ("I Have" vs "I Need") using official cheat sheet ratios, weekly cap tracker, reset weeks counter, and Red Queen efficiency ratings.',
            'Speedup Calculator & Optimizer: Breakdown across 10 denominations (1m to 3d) and 5 categories (Building, Research, Training, Healing, Universal), total Days/Hours/Minutes calculation, and Ace Commander event scoring estimation (~30 pts/min).',
            'Reverse Speedup Verifier: Enter the remaining days and hours of any project to immediately check whether your speedup stockpile covers the entire upgrade.',
            'Safe Resource Backpack (Packs): Quantifies sealed resource boxes (1K to 5M) for Food, Wood, Iron, Oil, and Selection Chests, compares reserves against Mansion P1–P10 costs, and provides anti-raid shielding advisories (resources remain completely safe from enemy scouts until opened).',
            'Luminio Converter: Instant bidirectional calculation between Luminio Powder and Luminio Stones (exact 1.3 ratio).',
            'Hero Exclusive Gear & Weapons (+1 to +20): Direct link and preview card for operative exclusive gear progression.'
          ],
          ja: [
            '神話秘宝交換ショップ：公式交換比率に基づく双方向換算（「所持」vs「必要」）、週間交換上限（Weekly Cap）追跡、リセット週数カウンター、Red Queen効率判定。',
            '加速アイテム計算機＆最適化ツール：10種類の期間区分（1分〜3日）と5分類（建設、研究、訓練、治療、共通）を集計し、総日数・時間・分を算出。エース司令官イベントのポイント試算（約30 pt/分）にも対応。',
            '逆算所要時間チェッカー：建設や研究の残り所要時間を入力するだけで、手持ちの加速アイテムで即時完了可能かを一発判定。',
            '略奪保護セーフバックパック：食糧・木材・鉄・石油・選択箱（1K〜5M）の未開封ボックスを集計し、邸宅P1〜P10の必要資材と比較。着工直前まで開封しない鉄壁の略奪対策を支援。',
            'ルミニオ換算機：ルミニオ粉末とルミニオ原石の双方向即時換算（精密比率1.3）。',
            '英雄専用装備＆武器（+1〜+20）：専用装備育成計算機へのダイレクトリンクと解説カードを統合。'
          ]
        }
      },
      {
        title: {
          es: '3. Fase 3: Expansión de Llaveros, EXP Nivel 1 a 30 y 96 Sub-Estadísticas (/llaveros)',
          en: '3. Phase 3: Keyrings Expansion, Level 1 to 30 EXP & 96 Sub-Stats (/llaveros)',
          ja: '3. フェーズ3：キーリング大百科、Lv.1〜30 EXP計算機＆96種サブステ（/llaveros）'
        },
        description: {
          es: 'El sistema de Llaveros del Maletín Attaché representa uno de los mayores saltos de poder en v1.10.1. Integramos su enciclopedia completa:',
          en: 'The Attaché Case Keyring system delivers one of the most substantial combat power leaps in v1.10.1. We integrated its definitive encyclopedia:',
          ja: 'アタッシェケースのキーリングシステムは、v1.10.1において最大級の戦力強化をもたらします。その完全百科を構築しました：'
        },
        image: '/llaveros/keyrings_upgrade_showcase.webp',
        imageCaption: {
          es: 'Catálogo de Llaveros y Calculadora de EXP a Nivel 30 en /llaveros',
          en: 'Keyrings Catalog & Level 30 EXP Calculator in /llaveros',
          ja: '/llaveros のキーリングカタログおよびLv.30 EXP計算機'
        },
        items: {
          es: [
            'Catálogo Completo de 42 Llaveros: Efectos pasivos en posesión (las piezas Épicas y Legendarias aplican sus bonificaciones desde el inventario sin equipar), rangos de combate verificados y filtros tácticos por Combate, Defensa y Economía.',
            'Aclaración del Bug Visual In-Game (v1.10.1): El juego infla erróneamente los números del tooltip sumando sub-stats (ej. +12,13% en vez de +3,90% a +4,30%). Nuestra base de datos expone los valores reales de combate.',
            'Calculadora Interactiva de EXP de Nivel 1 a 30: Curva oficial de 193,790 EXP acumulada (6,480 a Nv.10, 43,600 a Nv.20, y 150,190 adicionales para Nv.30) con selectores de nivel rápidos y porcentaje de avance.',
            'Tabla Oficial de Poder de Combate (CP): Hitos de poder para las 5 rarezas, alcanzando hasta 255,420 CP por llavero Legendario a Nivel 30.',
            'Catálogo de 96 Sub-Estadísticas Equipables: Desglose matemático de los 5 candidatos iniciales y finales (V1 a V5 con 20% de probabilidad fija cada uno), filtros por eventos (Rally, Ataque a base, Guerra de Hierbas, Lab. Vacunas, Saint Vale) y copiado rápido al portapapeles.',
            'Descarga Oficial en Excel: Enlace en cabecera para descargar la matriz completa "Llaveros_EXP_Poder_30_Niveles.xlsx".'
          ],
          en: [
            'Complete 42 Keyrings Catalog: Passive in-possession effects (Epic and Legendary items apply bonuses straight from inventory without equipping), verified combat ranges, and quick filters for Combat, Defense, and Economy.',
            'In-Game Tooltip Visual Bug Explained: The internal client mistakenly displays inflated values due to sub-stats being added to the popup. Our database provides verified in-game combat numbers.',
            'Interactive Level 1 to 30 EXP Calculator: Calibrated with the official 193,790 cumulative EXP curve (6,480 at Lv.10, 43,600 at Lv.20, and 150,190 additional for Lv.30) with quick presets and progress trackers.',
            'Official Combat Power (CP) Table: Power benchmarks across all 5 rarities, topping out at 255,420 CP for a Level 30 Legendary keyring.',
            '96 Equippable Sub-Stats Catalog: Mathematical breakdown of all 5 candidate rolls (V1 to V5 with fixed 20% probability each), event filters (Rally, Base Attack, Herb War, Vaccine Lab, Saint Vale), and instant clipboard copying.',
            'Official Excel Spreadsheet Download: Header direct download for "Llaveros_EXP_Poder_30_Niveles.xlsx".'
          ],
          ja: [
            '全42種キーリング完全カタログ：所持パッシブ効果（エピックおよびレジェンダリーは未装備でもインベントリから自動発動）、検証済み戦闘数値、戦闘・防衛・経済フィルター。',
            'ゲーム内ポップアップ表示バグの解明：ゲーム内ツールチップがサブステを加算して数値を誤表示（+3.90%〜+4.30%の代わりに+12.13%）。当DBでは検証済みの実戦闘数値を掲載。',
            '対話型Lv.1〜30 EXP計算機：総累積193,790 EXPの公式成長曲線（Lv.10で6,480、Lv.20で43,600、Lv.30で追加150,190 EXP）に対応し、クイック選択と進捗ゲージを搭載。',
            '公式戦闘力（CP）一覧表：全5レアリティの節目別戦闘力を網羅し、Lv.30レジェンダリーで最大255,420 CPに到達。',
            '装備可能サブステータス96種カタログ：各ロール20%固定確率の初期・最終5候補（V1〜V5）の完全展開、イベント別フィルター、ワンクリッククリップボードコピー。',
            '公式Excelダウンロード：ヘッダーから「Llaveros_EXP_Poder_30_Niveles.xlsx」をワンクリックでダウンロード可能。'
          ]
        }
      },
      {
        title: {
          es: '4. Compuertas de Seguridad Umbrella e Internacionalización Global (ES / EN / JA)',
          en: '4. Umbrella Security Blast Doors & Global Trilingual Experience (ES / EN / JA)',
          ja: '4. アンブレラ防壁セキュリティ演出＆3言語完全対応（日・英・西）'
        },
        description: {
          es: 'La experiencia de navegación ha sido elevada con estética cinematográfica y soporte idiomático total:',
          en: 'The browsing experience has been elevated with cinematic aesthetics and flawless multilingual fidelity:',
          ja: '重厚な世界観を表現する演出と、妥協のない多言語サポートによって閲覧体験を刷新しました：'
        },
        items: {
          es: [
            'Transición Física de Compuertas Umbrella: Animación táctica de doble compuerta de acero de Umbrella que se cierra y se abre al alternar entre páginas y módulos de la base de datos.',
            'Localización Trilingüe 100%: Cada herramienta, conversor, tooltip, hito de EXP y ficha operativa ha sido auditada y traducida con precisión militar en Español, Inglés y Japonés.',
            'Hipervínculos Inteligentes (SmartText): Enlace dinámico automático en los boletines de noticias para términos clave como Llaveros, Mansión, Conversores, Aceleradores, Luminio, Tesoros y Joyas.'
          ],
          en: [
            'Umbrella Physical Blast Door Transition: High-tech dual steel security blast doors closing and parting smoothly during page navigation across the database.',
            '100% Trilingual Localization: Every tool, converter, tooltip, EXP milestone, and technical card has been rigorously audited and translated in Spanish, English, and Japanese.',
            'Intelligent SmartText Auto-Linking: Dynamic automatic cross-links across news dispatches for key game concepts such as Keyrings, Mansion, Converters, Speedups, Luminio, Treasures, and Jewels.'
          ],
          ja: [
            'アンブレラ防壁ドアによる画面遷移：データベース各ページやツールの移動時に、二重鋼鉄セキュリティ防壁がスムーズに開閉する戦術的アニメーションを導入。',
            '3言語100%完全ローカライズ：全ツール、換算機、ツールチップ、EXP節目、解説カードを日本語・英語・スペイン語で徹底検証・実装。',
            'SmartTextスマートリンク：ニュース記事内の「キーリング」「邸宅」「換算機」「加速アイテム」「ルミニオ」「神話秘宝」「宝石」などの重要語句を自動で相互リンク。'
          ]
        }
      }
    ]
  },
  {
    id: 'patch-1-10-1-datamine',
    date: '26 SEP 2026',
    readTime: '4 min',
    author: 'Red Queen Intelligence',
    version: 'v1.10.1',
    category: 'patch',
    tag: {
      es: 'BOLETÍN DE PARCHE & DATAMINE',
      en: 'PATCH & DATAMINE DISPATCH',
      ja: 'パッチ＆解析ニュースレター'
    },
    badgeColor: 'bg-red-500/20 text-red-300 border-red-500/40',
    title: {
      es: 'Parche v1.10.1: Nuevas Skins de Base, Evento Bingo y Archivos Extraídos',
      en: 'Patch v1.10.1: New HQ Skins, Bingo Event & Extracted Game Assets',
      ja: 'パッチ v1.10.1：新本部スキン、ビンゴイベント、抽出アセット解析'
    },
    excerpt: {
      es: 'Boletín completo de los 507 nuevos archivos de la versión 1.10.1: diseños de Cuartel General #34 y #35, Bingo Temporada 1 y 2, Pase de Batalla renovado y mejoras para Leon S. Kennedy y Billy Coen.',
      en: 'Full newsletter covering the 507 new assets in version 1.10.1: HQ Skins #34 and #35, Season 1 & 2 Bingo, revamped Battle Pass UI, and updated models for Leon S. Kennedy and Billy Coen.',
      ja: 'バージョン1.10.1で追加された507個の新アセットを完全解説：本部スキン#34・#35、シーズン1＆2ビンゴ、バトルパスUI刷新、レオンとビリーのモデル更新。'
    },
    intro: {
      es: 'Hemos completado la extracción y análisis de los archivos internos de la actualización v1.10.1 de Resident Evil: Survival Unit. A continuación te explicamos qué significa cada novedad para tu progresión, cómo prepararte para los eventos que vienen y qué cambios visuales ya están dentro del cliente.',
      en: 'We have completed our extraction and analysis of the internal files from Resident Evil: Survival Unit update v1.10.1. Below we explain what each addition means for your progression, how to prepare for upcoming events, and which visual upgrades are now live in the client.',
      ja: '『バイオハザード サバイバルユニット』アップデートv1.10.1の内部ファイル解析が完了しました。各新要素が育成やイベント攻略にどう影響するか詳しく解説します。'
    },
    image: '/noticias/Event_BingoSeason01_bg_C.webp',
    gallery: [
      {
        src: '/noticias/SKIN_HQ_34.webp',
        caption: {
          es: 'Diseño de Cuartel General #34 (SKIN_HQ_34)',
          en: 'Headquarters Skin #34 (SKIN_HQ_34)',
          ja: '新本部スキン #34 (SKIN_HQ_34)'
        }
      },
      {
        src: '/noticias/SKIN_HQ_35.webp',
        caption: {
          es: 'Diseño de Cuartel General #35 (SKIN_HQ_35)',
          en: 'Headquarters Skin #35 (SKIN_HQ_35)',
          ja: '新本部スキン #35 (SKIN_HQ_35)'
        }
      },
      {
        src: '/noticias/Banner_Hottime_Troop_Main.webp',
        caption: {
          es: 'Banner Oficial Hot Time: Entrenamiento de Tropas',
          en: 'Official Hot Time Banner: Troop Training',
          ja: 'ホットタイム公式バナー：部隊訓練'
        }
      }
    ],
    isFeatured: false,
    actionLink: {
      href: '/heroes',
      label: {
        es: 'Explorar Base de Datos de Operativos',
        en: 'Explore Operatives Database',
        ja: 'オペレーターデータベースを見る'
      }
    },
    highlights: {
      es: [
        '507 nuevos archivos gráficos y 24 efectos de audio extraídos directamente del cliente v1.10.1.',
        'Nuevos Aspectos de Cuartel General (HQ #34 y #35) con efectos de marcha y marcos que potencian tus estadísticas igual que los Llaveros.',
        'Nuevo evento "Bingo de Temporada" (Season 01 y Season 02) ideal para conseguir Aceleradores, Joyas y fragmentos de Tesoros Míticos.',
        'Actualización de modelos 3D/LOD para Billy Coen, Leon S. Kennedy, Nemesis T2, Escopeta W870 y el Visualizador EMF.'
      ],
      en: [
        '507 brand-new graphic assets and 24 audio clips extracted directly from client v1.10.1.',
        'New Headquarters Skins (HQ #34 & #35) with matching March Skins and Frames that boost squad stats alongside your Keychains.',
        'New "Seasonal Bingo" event (Season 01 & 02) ideal for farming Speedups, Jewels, and Mythic Treasures.',
        'Updated 3D/LOD textures for Billy Coen, Leon S. Kennedy, Nemesis T2, W870 Shotgun, and EMF Visualizer.'
      ],
      ja: [
        'クライアントv1.10.1から507個の新規画像アセットと24個の音声ファイルを抽出。',
        '新本部スキン（HQ #34＆#35）および対応する行軍スキン・フレームを追加。キーホルダーと合わせて戦力を強化。',
        '新イベント「シーズンビンゴ（シーズン1＆2）」で加速アイテムやジュエルを獲得可能。',
        'ビリー・コーエン、レオン、ネメシスT2、W870ショットガン、EMFビジュアライザーのモデルを更新。'
      ]
    },
    sections: [
      {
        title: {
          es: '1. Nuevos Eventos de Temporada: Bingo y Hot Time',
          en: '1. New Seasonal Events: Bingo & Hot Time',
          ja: '1. 新シーズンイベント：ビンゴ＆ホットタイム'
        },
        description: {
          es: 'Los eventos de temporada son la fuente principal de recursos gratuitos para jugadores F2P y competitivos. En este parche se introducen dos mecánicas clave para ahorrar Aceleradores antes de Cumbre de Ases:',
          en: 'Seasonal events are the primary source of free progression items. This patch introduces two key mechanics to help you save Speedups before Ace Summit:',
          ja: 'シーズンイベントは無課金・微課金プレイヤーにとって重要な資源獲得源です。エースサミットに向けて加速アイテムを温存できる2つの新要素が追加されました。'
        },
        image: '/noticias/Banner_Hottime_Troop_Main.webp',
        imageCaption: {
          es: 'Aprovecha los eventos Hot Time para usar la Calculadora de Aceleradores en /herramientas',
          en: 'Use Hot Time windows alongside our Speedup Calculator in /herramientas',
          ja: 'ホットタイム期間中は戦術ツールの加速計算機を活用しましょう'
        },
        items: {
          es: [
            'Bingo de Temporada (Season 01 & 02): Completa líneas en el tablero temático para desbloquear cofres con Polvo de Luminio, materiales de Joyas y contratos de operativos.',
            'Eventos Hot Time (Construcción, Investigación y Tropas): Ventanas de bonificación global donde el tiempo de cola se reduce. Combínalo con nuestras Calculadoras para maximizar tus puntos en Cumbre de Ases.',
            'Pase de Batalla y Recarga de Temporada: Se añadió el botón "Reclamar Todo" (Claim All) y nuevos medidores de progreso.',
            'Link Store: Se detectó el nuevo Boleto Dorado de Ruleta (Gold Roulette Ticket) para sorteos especiales.'
          ],
          en: [
            'Seasonal Bingo (Season 01 & 02): Complete board lines to unlock chests containing Loyminium Dust, Jewel materials, and operative contracts.',
            'Hot Time Events (Construction, Research & Troops): Global buff windows that reduce queue times. Pair them with our Calculators to maximize Ace Summit points.',
            'Battle Pass & Season Recharge: Added "Claim All" functionality and revamped free/paid progress gauges.',
            'Link Store: Detected the new Gold Roulette Ticket for upcoming promotional draws.'
          ],
          ja: [
            'シーズンビンゴ（シーズン1＆2）：ラインを揃えてルミニウムやジュエル素材を獲得。',
            'ホットタイムイベント（建設・研究・部隊訓練）：訓練時間を短縮し、エースサミットのポイントを最大化。',
            'バトルパス＆シーズンチャージ：一括受取（Claim All）ボタンと新ゲージを実装。',
            'リンクストア：特別抽選用のゴールドルーレットチケットを追加。'
          ]
        }
      },
      {
        title: {
          es: '2. Cosméticos de Cuartel General, Operativos y Armamento',
          en: '2. Headquarters Cosmetics, Operatives & Weapons',
          ja: '2. 本部スキン、オペレーター、武器モデルの更新'
        },
        description: {
          es: 'Además de los eventos, el parche actualiza las texturas de varios operativos clave de la Tier List y añade dos aspectos completos de base:',
          en: 'Beyond events, the patch upgrades textures for several key Tier List operatives and introduces two full base cosmetics:',
          ja: 'イベントだけでなく、ティアリスト主要オペレーターのテクスチャ更新と2種類の新本部スキンが追加されています。'
        },
        items: {
          es: [
            'Skins de Cuartel General #34 y #35: Incluyen variantes evolucionadas, efectos de marcha (Skin_March_34/35), marcos y títulos que complementan tus bonificaciones de Llaveros y Tesoros Míticos.',
            'Optimización Visual de Operativos: Nuevos modelos LOD2 para Leon S. Kennedy (Tier SS en Meta PvP y Meta PvE) y Billy Coen, además del jefe Nemesis T2.',
            'Armas Icónicas en Alta Definición: Texturas renovadas para el Visualizador EMF de Leon y la escopeta táctica W870.'
          ],
          en: [
            'HQ Skins #34 & #35: Include evolved variants, March Skins (Skin_March_34/35), frames, and titles that stack with your Keychains and Mythic Treasures.',
            'Operative Visual Upgrades: Updated LOD2 models for Leon S. Kennedy (SS Tier in Meta PvP & PvE) and Billy Coen, plus boss Nemesis T2.',
            'High-Definition Iconic Weapons: Refreshed texture maps for Leon’s EMF Visualizer and the W870 tactical shotgun.'
          ],
          ja: [
            '本部スキン #34＆#35：進化バリエーション、行軍スキン、専用フレームを収録。キーホルダーのバフと重複して効果を発揮。',
            'オペレーターモデル更新：ティアリストSSのレオンとビリー・コーエン、ボス「ネメシスT2」のLOD2モデルを改善。',
            '高解像度武器アセット：EMFビジュアライザーとW870ショットガンのテクスチャを刷新。'
          ]
        }
      }
    ]
  },
  {
    id: 'tierlist-meta-pvp-pve-update',
    date: '24 SEP 2026',
    readTime: '3 min',
    author: 'Tactical Meta Team',
    version: 'Web v2.5',
    category: 'meta',
    tag: {
      es: 'ANÁLISIS DE META & TIER LIST',
      en: 'META & TIER LIST REPORT',
      ja: 'メタ＆ティアリスト分析'
    },
    badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    title: {
      es: 'Gran Actualización de Tier List: PvP Arena y Campaña PvE (Early, Mid & Late Game)',
      en: 'Major Tier List Update: PvP Arena & PvE Campaign (Early, Mid & Late Game)',
      ja: 'ティアリスト大型更新：PvPアリーナ＆PvEキャンペーン（序盤・中盤・終盤）'
    },
    excerpt: {
      es: 'Rediseñamos la Tier List separando el rendimiento de los 31 operativos según la fase del servidor (Early, Mid y Late Game) tanto en Arena PvP como en Campaña PvE.',
      en: 'We redesigned the Tier List to separate all 31 operatives by server progression phase (Early, Mid, and Late Game) across both PvP Arena and PvE Campaign.',
      ja: '全31名のオペレーター評価をサーバー進行度（序盤・中盤・終盤）およびPvP/PvEモード別に完全リニューアルしました。'
    },
    intro: {
      es: 'Uno de los errores más frecuentes al invertir contratos y libros de habilidad es subir un héroe pensando que rinde igual el día 1 que en el día 90 del servidor. Con esta actualización de la Tier List, ahora puedes filtrar exactamente qué operativos dominan en cada etapa y compararlos en el Comparador de Héroes.',
      en: 'One of the most common mistakes when investing contracts and skill books is assuming an operative performs the same on Day 1 as on Day 90. With this Tier List update, you can filter exactly who dominates each phase and test matchups in the Compare tool.',
      ja: '契約書やスキルブックを投資する際、序盤と終盤の性能差を把握することが重要です。新しいティアリストでは進行度別の最強編成を確認できます。'
    },
    image: '/noticias/Event_Ranking_Season01_C.webp',
    actionLink: {
      href: '/tier-list',
      label: {
        es: 'Consultar Tier List Interactiva',
        en: 'Open Interactive Tier List',
        ja: '最新ティアリストを見る'
      }
    },
    highlights: {
      es: [
        'Nuevos filtros por fase de servidor: Early Game, Mid Game y Late Game dentro de la Tier List.',
        'Clasificaciones independientes para Arena PvP y Campaña/Exploración PvE.',
        'Acceso directo a la ficha de cada operativo (como Leon S. Kennedy, Sheva Alomar o Jack Krauser) haciendo clic en su retrato.'
      ],
      en: [
        'New server-phase filters: Early Game, Mid Game, and Late Game inside the Tier List.',
        'Independent rankings for PvP Arena and PvE Campaign/Exploration.',
        'Direct links to every operative profile (such as Leon S. Kennedy, Sheva Alomar, or Jack Krauser) by clicking their portrait.'
      ],
      ja: [
        '進行度フィルター（Early / Mid / Late Game）をティアリストに実装。',
        'PvPアリーナとPvEキャンペーンの評価を完全に分離。',
        '各アイコンからレオン、シェバ、クラウザーなどの詳細ステータス画面へ直接移動可能。'
      ]
    },
    sections: [
      {
        title: {
          es: '1. Evolución del Meta en PvP Arena',
          en: '1. PvP Arena Meta Evolution',
          ja: '1. PvPアリーナのメタ変遷'
        },
        description: {
          es: 'En Arena PvP la velocidad de activación y la supervivencia de la vanguardia determinan quién gana el intercambio inicial:',
          en: 'In PvP Arena, skill activation speed and frontline durability dictate who wins the opening trade:',
          ja: 'PvPアリーナではスキル発動速度と前衛の耐久力が勝敗を左右します。'
        },
        items: {
          es: [
            'Early Game PvP: Sheva Alomar, Barry Burton, Mark Wilkins y BSAA Chris Redfield lideran el Tier S porque requieren menos fragmentos de arma exclusiva para brillar.',
            'Mid Game PvP: Leon S. Kennedy, Jake Muller, Piers Nivans, BSAA Chris Redfield, Sheva Alomar y Excella Gionne toman el control del Tier SS.',
            'Late Game PvP: Jack Krauser, Ashley Graham y Chris Redfield escalan a Tier SS una vez completadas tus Joyas, Tesoros Míticos y Llaveros legendarios.'
          ],
          en: [
            'Early Game PvP: Sheva Alomar, Barry Burton, Mark Wilkins, and BSAA Chris Redfield lead S Tier due to strong base stats.',
            'Mid Game PvP: Leon S. Kennedy, Jake Muller, Piers Nivans, BSAA Chris Redfield, Sheva Alomar, and Excella Gionne take over SS Tier.',
            'Late Game PvP: Jack Krauser, Ashley Graham, and Chris Redfield reach SS Tier once paired with maxed Jewels, Mythic Treasures, and Keychains.'
          ],
          ja: [
            '序盤PvP：シェバ、バリー、マーク、BSAAクリスが初期ステータスの高さでSティアを牽引。',
            '中盤PvP：レオン、ジェイク、ピアーズ、BSAAクリス、シェバ、エクセラがSSティアに君臨。',
            '終盤PvP：ジュエルやキーホルダーが完成すると、クラウザーやアシュリーがSSティアへ昇格。'
          ]
        }
      },
      {
        title: {
          es: '2. Dominio en Campaña PvE y Jefes como Mortem',
          en: '2. PvE Campaign & World Bosses like Mortem',
          ja: '2. PvEキャンペーン＆ボス「モルテム」対策'
        },
        description: {
          es: 'Para exploración y eventos de jefe como Repeler a Mortem, el daño en área (AoE) y los bufos de escuadrón cambian las prioridades:',
          en: 'For exploration and boss events like Repel Mortem, AoE damage and squad-wide buffs shift the priorities:',
          ja: 'PvE探索やワールドボス「モルテム」戦では、範囲火力と部隊バフを持つヒーローが最優先となります。'
        },
        items: {
          es: [
            'Tier SS en PvE: Carlos Oliveira, Piers Nivans, Sheva Alomar, Leon S. Kennedy, Ashley Graham, Rebecca Chambers, Luis Serra y Excella Gionne son indispensables.',
            'Usa el Comparador de Héroes para evaluar qué atacante o defensor se adapta mejor a tus Llaveros actuales.'
          ],
          en: [
            'PvE SS Tier: Carlos Oliveira, Piers Nivans, Sheva Alomar, Leon S. Kennedy, Ashley Graham, Rebecca Chambers, Luis Serra, and Excella Gionne are top priorities.',
            'Use the Compare tool to check which attacker or defender best fits your active Keychains.'
          ],
          ja: [
            'PvE SSティア：カルロス、ピアーズ、シェバ、レオン、アシュリー、レベッカ、ルイス、エクセラが必須級。',
            '比較ツールを使って手持ちのキーホルダーに最適な編成を確認しましょう。'
          ]
        }
      }
    ]
  },
  {
    id: 'guias-dossiers-mortem-cumbre',
    date: '18 SEP 2026',
    readTime: '4 min',
    author: 'Umbrella Tactical Academy',
    version: 'Web v2.3',
    category: 'guides',
    tag: {
      es: 'DOSSIERS & GUÍAS DE EVENTO',
      en: 'EVENT DOSSIERS & GUIDES',
      ja: 'イベント攻略＆戦術ガイド'
    },
    badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    title: {
      es: 'Nuevos Dossiers Tácticos: Repeler a Mortem, Cumbre de Ases y Guerra de Hierbas',
      en: 'New Tactical Dossiers: Repel Mortem, Ace Summit & Herb War Guides',
      ja: '新戦術ドシエ公開：モルテム撃退、エースサミット、ハーブ戦争ガイド'
    },
    excerpt: {
      es: 'Publicamos las guías interactivas paso a paso para dominar Repeler a Mortem, planificar tus Aceleradores en Cumbre de Ases y optimizar tus Llaveros.',
      en: 'We published interactive step-by-step guides to master Repel Mortem, plan your Speedups in Ace Summit, and optimize your Keychains.',
      ja: 'モルテム撃退、エースサミットの加速計画、キーホルダー最適化を網羅したインタラクティブガイドを公開しました。'
    },
    intro: {
      es: 'El Centro de Guías ahora cuenta con expedientes interactivos donde puedes marcar tu lista de tareas (Checklist), consultar las fases diarias de cada evento y evitar los errores más costosos de recursos.',
      en: 'The Tactical Guides Hub now features interactive dossiers with persistent checklists, daily event breakdowns, and resource optimization tips.',
      ja: '戦術ガイドセンターに、チェックリスト機能付きの詳細イベント攻略ドシエを追加しました。'
    },
    image: '/guias/Event_WorldBoss_Mortem.webp',
    actionLink: {
      href: '/guias',
      label: {
        es: 'Abrir Centro de Guías Tácticas',
        en: 'Open Tactical Guides Hub',
        ja: '戦術ガイドセンターを開く'
      }
    },
    highlights: {
      es: [
        'Estrategia completa para Repeler a Mortem: cuándo usar Rallies para romper el escudo y cuándo lanzar marchas individuales en el aturdimiento.',
        'Calendario día por día de Cumbre de Ases conectado con las Calculadoras de entrenamiento y Luminio.',
        'Guía especializada para dominar los Llaveros y los Primeros 7 Días de servidor.'
      ],
      en: [
        'Full strategy for Repel Mortem: when to rally to break the shield vs. when to spam solo marches during stun.',
        'Day-by-day Ace Summit schedule linked with our Troop Training and Loyminium Calculators.',
        'Dedicated guides for mastering Keychains and your First 7 Days on a new server.'
      ],
      ja: [
        'モルテム撃退の完全攻略：集結でシールドを削り、スタン中に単騎攻撃を叩き込むタイミングを解説。',
        'エースサミットの日別スケジュールとルミニウム・加速計算機の連携。',
        'キーホルダー厳選ガイドと初心者向け序盤7日間チャートを収録。'
      ]
    },
    sections: [
      {
        title: {
          es: '1. Qué Encontrarás en Cada Dossier Táctico',
          en: '1. What Is Inside Each Tactical Dossier',
          ja: '1. 各戦術ドシエの収録内容'
        },
        description: {
          es: 'Cada guía ha sido diseñada con herramientas interactivas integradas para que no tengas que salir de la página mientras diriges a tu alianza:',
          en: 'Every guide includes built-in interactive widgets so you can coordinate your alliance effortlessly:',
          ja: '同盟の指揮を取りながらその場で確認できるインタラクティブ機能を備えています。'
        },
        items: {
          es: [
            'Repeler a Mortem: Simulador de fase de Escudo vs Aturdimiento y formación recomendada con héroes de la Tier List como Jill Valentine y Rebecca Chambers.',
            'Cumbre de Ases: Selector interactivo por día para saber exactamente cuándo gastar Polvo de Luminio, Aceleradores, Joyas y Tesoros Míticos.',
            'Guerra de Hierbas: Mapa mental de rotación y control de zonas para maximizar las recompensas de alianza.'
          ],
          en: [
            'Repel Mortem: Shield vs. Stun phase toggle and recommended lineups featuring Tier List heroes like Jill Valentine and Rebecca Chambers.',
            'Ace Summit: Interactive day selector showing exactly when to spend Loyminium Dust, Speedups, Jewels, and Mythic Treasures.',
            'Herb War: Zone control and rotation tactics to secure maximum alliance rewards.'
          ],
          ja: [
            'モルテム撃退：シールド期とスタン期の切り替え解説およびジルやレベッカを使った推奨編成。',
            'エースサミット：ルミニウム、加速アイテム、ジュエルを消費すべき曜日がすぐ分かる日別セレクター。',
            'ハーブ戦争：エリア制圧とローテーションの戦術解説。'
          ]
        }
      }
    ]
  },
  {
    id: 'nuevas-herramientas-tesoros-joyas',
    date: '12 AGO 2026',
    readTime: '3 min',
    author: 'Red Queen Engineering',
    version: 'Web v2.1',
    category: 'tools',
    tag: {
      es: 'HERRAMIENTAS & CALCULADORAS',
      en: 'TOOLS & CALCULATORS',
      ja: '新ツール＆計算機'
    },
    badgeColor: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
    title: {
      es: 'Nuevas Herramientas: Calculadora de Tesoros Míticos, Joyas y Llaveros',
      en: 'New Tools: Mythic Treasures, Jewels & Keychains Calculators',
      ja: '新ツール実装：神話級トレジャー、ジュエル、キーホルダー計算機'
    },
    excerpt: {
      es: 'Descubre cómo optimizar tus materiales de mejora con las nuevas calculadoras de Joyas y Tesoros Míticos en el apartado de Herramientas Tácticas.',
      en: 'Optimize your upgrade materials with our new Jewels and Mythic Treasures calculators in the Tactical Tools hub.',
      ja: '戦術ツールセクションにて、ジュエルと神話級トレジャーの強化素材を正確に算出できる計算機を公開しました。'
    },
    intro: {
      es: 'Subir tus Tesoros Míticos y Joyas sin calcular antes los materiales suele dejarte a medias justo en medio de eventos como Cumbre de Ases. Hemos creado estas calculadoras para que sepas al milímetro cuántos fragmentos y herramientas necesitas.',
      en: 'Upgrading Mythic Treasures and Jewels without calculating costs beforehand can leave you short during Ace Summit. Use these tools to plan every single material.',
      ja: 'エースサミットなどのイベント前に、必要な強化素材を1つの無駄もなく計算できる専用ツールです。'
    },
    actionLink: {
      href: '/herramientas',
      label: {
        es: 'Abrir Calculadoras de Tesoros y Joyas',
        en: 'Open Treasures & Jewels Calculators',
        ja: 'トレジャー＆ジュエル計算機を開く'
      }
    },
    highlights: {
      es: [
        'Cálculo exacto de Fragmentos Dorados, Polish, Blueprints y Advance Polish para Tesoros Míticos.',
        'Desglose completo de Joyas en Bruto y Herramientas de Tallado hasta rango Mythic++++.',
        'Integración directa con el catálogo de Llaveros para planificar todo tu equipamiento.'
      ],
      en: [
        'Exact calculation of Gold Frags, Polish, Blueprints, and Advance Polish for Mythic Treasures.',
        'Full breakdown of Rough Jewels and Carving Tools up to Mythic++++.',
        'Direct integration with the Keychains catalog to plan your entire loadout.'
      ],
      ja: [
        '神話級トレジャーに必要なゴールドフラグメント、ポリッシュ、設計図を自動計算。',
        'Mythic++++までの原石と彫刻ツールの必要数を一覧表示。',
        'キーホルダー図鑑と合わせて装備全体の強化計画が可能。'
      ]
    },
    sections: [
      {
        title: {
          es: '1. Cómo Funciona la Calculadora de Tesoros y Joyas',
          en: '1. How the Treasures & Jewels Calculators Work',
          ja: '1. トレジャー＆ジュエル計算機の使い方'
        },
        description: {
          es: 'Dentro de la página de Herramientas Tácticas encontrarás pestañas dedicadas para cada sistema de progresión:',
          en: 'Inside the Tactical Tools page you will find dedicated tabs for each progression system:',
          ja: '戦術ツールページ内の専用タブから各計算機にアクセスできます。'
        },
        items: {
          es: [
            'Calculadora de Tesoros Míticos: Elige tu tier actual y el tier objetivo para ver el total acumulado de recursos y cuántos niveles subirás.',
            'Calculadora de Joyas: Filtra por rango y conoce cuántas Joyas en Bruto necesitas ahorrar antes del día de equipamiento en Cumbre de Ases.',
            'Base de Datos de Llaveros: Revisa qué Llaveros legendarios o épicos potencian mejor a tus héroes de la Tier List.'
          ],
          en: [
            'Mythic Treasures Calculator: Pick your current and target tier to see cumulative costs and total levels gained.',
            'Jewels Calculator: Filter by rank to see how many Rough Jewels to save for Ace Summit gear day.',
            'Keychains Database: Check which Legendary or Epic Keychains best boost your Tier List heroes.'
          ],
          ja: [
            'トレジャー計算機：現在ランクと目標ランクを選ぶだけで累計素材数を表示。',
            'ジュエル計算機：エースサミットの装備強化日に向けて必要な原石数を確認。',
            'キーホルダー図鑑：ティアリスト上位ヒーローに最適なキーホルダーを検索。'
          ]
        }
      }
    ]
  },
  {
    id: 'simulador-investigacion-luminio',
    date: '12 AGO 2026',
    readTime: '3 min',
    author: 'Red Queen Engineering',
    version: 'Web v2.0',
    category: 'tools',
    tag: {
      es: 'SIMULADOR & IA OCR',
      en: 'SIMULATOR & AI OCR',
      ja: 'シミュレーター＆AI認識'
    },
    badgeColor: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
    title: {
      es: 'Simulador de Investigación de Luminio y Escáner de Aceleradores con IA',
      en: 'Loyminium Research Simulator & AI Speedup Scanner',
      ja: 'ルミニウム研究シミュレーター＆AI加速アイテムスキャナー'
    },
    excerpt: {
      es: 'Planifica el árbol de tus investigadores calculando el Polvo de Luminio exacto y escanea capturas de tus Aceleradores automáticamente con IA.',
      en: 'Plan your researcher skill tree with exact Loyminium Dust costs and scan screenshots of your Speedups automatically using AI.',
      ja: '研究ツリーに必要なルミニウムダストを正確に計算し、スクショから加速アイテムをAIで自動読み取りします。'
    },
    intro: {
      es: 'Contar a mano cuántos minutos y horas de Aceleradores tienes en la mochila antes de un evento SvS o Cumbre de Ases es cosa del pasado. Ahora puedes subir una captura de tu inventario o simular tu árbol de Luminio en segundos.',
      en: 'Manually counting your speedup minutes and hours before SvS or Ace Summit is a thing of the past. Upload a screenshot of your inventory or simulate your Loyminium tree in seconds.',
      ja: 'イベント前にバッグ内の加速アイテムを手計算する必要はもうありません。スクショをアップロードするだけでAIが自動集計します。'
    },
    actionLink: {
      href: '/herramientas',
      label: {
        es: 'Probar Simulador de Luminio y Aceleradores',
        en: 'Try Loyminium & Speedup Simulator',
        ja: 'ルミニウム＆加速シミュレーターを試す'
      }
    },
    highlights: {
      es: [
        'Simulador interactivo de Investigación de Luminio con cálculo exacto de Polvo de Luminio por nodo.',
        'Lector visual con IA que extrae automáticamente tus Aceleradores generales y de entrenamiento desde una captura de pantalla.',
        'Proyección de tropas generadas y puntos máximos para Cumbre de Ases y SvS.'
      ],
      en: [
        'Interactive Loyminium Research simulator with exact Loyminium Dust costs per node.',
        'AI visual scanner that extracts your general and training Speedups directly from a screenshot.',
        'Projection of total troops trained and maximum points for Ace Summit and SvS.'
      ],
      ja: [
        'ノードごとのルミニウムダスト消費量を正確に算出する研究シミュレーター。',
        'スクリーンショットから汎用・訓練加速アイテムの所持数をAIが自動抽出。',
        'エースサミットやSvSで獲得できる最大ポイントと兵士数を自動予測。'
      ]
    },
    sections: [
      {
        title: {
          es: '1. Dos Herramientas Esenciales en Un Solo Lugar',
          en: '1. Two Essential Tools in One Hub',
          ja: '1. 2つの必須ツールを1箇所に集約'
        },
        description: {
          es: 'Ambas utilidades están disponibles de forma gratuita dentro de Herramientas Tácticas:',
          en: 'Both utilities are available for free inside the Tactical Tools page:',
          ja: 'どちらの機能も戦術ツールページから無料で利用できます。'
        },
        items: {
          es: [
            'Árbol de Luminio: Configura el nivel actual de tus nodos de investigación y descubre cuánto Polvo de Luminio necesitas para llegar al final de la rama.',
            'Optimizador de Aceleradores: Sube tus capturas, elige el tier de tropa (T1 a T10) y calcula cuántas tandas puedes completar.'
          ],
          en: [
            'Loyminium Tree: Set your current research node levels and see how much Loyminium Dust is required to max out the branch.',
            'Speedup Optimizer: Upload your screenshots, select your troop tier (T1–T10), and see how many batches you can finish.'
          ],
          ja: [
            'ルミニウムツリー：現在の研究レベルを入力し、ツリー完遂までの必要ダスト量を確認。',
            '加速オプティマイザー：スクショをアップロードして兵種ティア（T1〜T10）を選び、訓練可能な部隊数を算出。'
          ]
        }
      }
    ]
  }
];
