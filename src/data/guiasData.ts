import type { GuideSceneId } from '../components/GuideMotionVisuals';

export interface GuideSection {
  title: string;
  narrative?: string;
  sceneId?: GuideSceneId;
  callout?: {
    label: string;
    text: string;
    tone?: 'tip' | 'warn' | 'metric';
  };
  points: string[];
}

export interface GuideDossier {
  id: number;
  slug: string;
  category: 'beginner' | 'combat' | 'economy' | 'optimization' | 'events';
  categoryLabel: string;
  badge: string;
  badgeColor: string;
  title: string;
  desc: string;
  image?: string;
  readTime: string;
  difficulty: string;
  difficultyLevel: 'Recluta' | 'Avanzado' | 'Experto';
  color: string;
  borderColor: string;
  glowColor: string;
  iconBg: string;
  iconName: string;
  gridSpan: string;
  isHero?: boolean;
  takeaways: string[];
  sections: GuideSection[];
  mistakes: string[];
}

export const GUIAS_DATA: GuideDossier[] = [
  {
    id: 7,
    slug: 'repeler-a-mortem',
    category: 'events',
    categoryLabel: 'Eventos de Alianza',
    badge: 'REMODELADO v1.13.1',
    badgeColor: 'bg-red-500/20 text-red-400 border-red-500/40',
    title: 'Repeler a Mortem: Guía Visual de Daño y Tiempos',
    desc: 'Entiende en minutos la remodelación de Mortem: cómo llegar a Buff Nv. 10 (×9.5) sin gastar gemas, romper el escudo con 2% de hospital y multiplicar ×4.5 tu daño en Groggy.',
    image: '/guias/Event_WorldBoss_Mortem.webp',
    readTime: '4 min',
    difficulty: 'Avanzado',
    difficultyLevel: 'Avanzado',
    color: 'from-red-950/60 via-[#100a0a] to-[#050505]',
    borderColor: 'border-red-600/40 hover:border-red-500',
    glowColor: 'group-hover:shadow-[0_0_35px_rgba(239,68,68,0.2)]',
    iconBg: 'bg-red-500/20 text-red-400 border-red-500/40',
    iconName: 'Skull',
    gridSpan: 'col-span-12 lg:col-span-8 min-h-[320px]',
    isHero: true,
    takeaways: [
      'Preparación (2 Días) — Ojo con el Reinicio a 0: Cada paso de misión se reinicia a cero al completarse. Cerrar 8/8 al día exige 79.7M de Recursos (0⚡), 160 B.O.W. (¡unirte a rallies de tu alianza cuenta gratis sin gastar tú los 25⚡!) o 222 Infectados (2,220⚡).',
      'Invocación, Zona 8×8 y 30 Minutos: Evento exclusivo de tu alianza (evita activarlo junto con otro evento). Invócalo en un claro sin torres ni nodos cerca: deja 5 casillas mínimas alrededor (cuadro prohibido ~8×8 ➔ viaje mínimo ~24–25s). Preparación de 3:00 y pelea de 30:00 exactos.',
      '0 Estamina y Fatiga Exacta (+25 vs +12): Atacar NO gasta estamina, pero en Escudo o Rally suma +25 de fatiga (4 golpes = bloqueo de 2 min), mientras que atacar solo en Groggy suma solo +12 (8 golpes antes de fatigarte, ¡la mitad!). Puedes usar 4 de tus 6 marchas.',
      'Groggy Exacto (2:00 ➔ 1:15) + Curación Gratis: El aturdimiento dura 2:00 la 1.ª vez y baja -15s cada ciclo (2:00 ➔ 1:45 ➔ 1:30 ➔ 1:15 mín.). Activa Capacidad (+10%/+25%: 140K ➔ 170K) + Excella (+30% vel.), y cura en lotes de ~1h con ayudas de alianza.'
    ],
    sections: [
      {
        title: '1. Preparación (2 Días): Misiones que se Reinician a 0 y Energía Real',
        narrative:
          'Durante los 2 días de Preparación Previa tu alianza sube el daño contra Mortem desde ×1.1 hasta ×9.5 (+850%). Pero hay una trampa que casi nadie explica: cada vez que completas un paso de misión, el contador vuelve a 0. Es decir, para llegar al paso 8/8 en un día NO son 40M de recursos ni 60 infectados, sino la suma acumulada de los 8 pasos: 79.7M de Recursos (0⚡), 160 B.O.W. y 222 Infectados (2,220⚡ a 10⚡ c/u). ¡Gran ventaja en B.O.W.!: solo quien inicia la rally paga los 25⚡, pero unirte a las rallies de B.O.W. de tus compañeros también cuenta para tu misión, así que entre toda la alianza pueden sacar los 160 sin quemar tanta energía.',
        sceneId: 'mortem-prep-convoy',
        callout: {
          label: 'Regla de Oro: Tope 240⚡ + Rallies de B.O.W. Compartidas',
          text: 'Recibes 290⚡ fijos al día (120 + 120 botes + 50 libro) más hasta +288⚡ de regeneración (1⚡ cada 5 min si no la dejas trabarse en 240). Únete siempre a todas las rallies de B.O.W. del clan para avanzar los 160 sin gastar tú los 25⚡.',
          tone: 'metric'
        },
        points: [
          'Totales reales acumulados por día (8/8 = 840 pts): Recolección = 79.7M (0⚡) | B.O.W. = 160 (25⚡ el líder, 0⚡ al unirte a rallies de la alianza) | Infectados = 222 (2,220⚡).',
          'Los pasos 6, 7 y 8 dan el 57% de los puntos (480 de 840 pts): prioriza cerrar Recolección (0⚡), únete a todas las rallies de B.O.W. del clan y usa tu energía diaria en Infectados.',
          'Cada punto reclamado te da además 1 Moneda de Alianza gratis, incluso después de que el buff llegue a los 160,000 pts (Nivel 10).'
        ]
      },
      {
        title: '2. Mapa de Invocación: Zona Roja (~14×14) y Anillo de Rally',
        narrative:
          'Antes de que empiece la cuenta regresiva de 3 minutos, el R4/R5 debe invocar el cuadro verde 4×4 de Mortem en un terreno despejado (sin torres, fábricas ni nodos alrededor). Al aparecer, Mortem bloquea un rombo rojo prohibido de ~14×14 casillas (5 casillas de margen). El lugar perfecto para trasladar tu base es justo tocando el borde exterior de la línea roja — y pegado a los líderes de rally más poderosos — para lograr el viaje mínimo de ~24–25 segundos y que las rallies salgan sin esperar a nadie.',
        sceneId: 'mortem-spawn-zone',
        callout: {
          label: 'Efecto "Esperar al amigo" en Rally',
          text: 'Aunque la rally llene su capacidad en segundos, el líder NO puede salir hasta que la última marcha unida llegue físicamente a su base. Agruparse pegados al líder ahorra minutos enteros en los 30 min de pelea.',
          tone: 'warn'
        },
        points: [
          'Toca los 3 pasos del mapa interactivo de arriba para ver el cuadro 4×4 de invocación, la zona roja prohibida y cómo formar el anillo alrededor del líder.',
          'Recuerda que Mortem es exclusivo de tu clan: solo evita activarlo a la vez que otro evento de alianza.'
        ]
      },
      {
        title: '3. El Bucle Escudo ⇄ Groggy (Fatiga +25 vs +12 y Tiempos Exactos)',
        narrative:
          'Atacar a Mortem NO gasta estamina, pero la fatiga cambia por completo según la fase: pegar solo en Escudo o en Rally suma +25 puntos de fatiga (en 4 golpes bloqueas al héroe 2 minutos), mientras que atacar solo en Aturdimiento (Groggy) suma apenas +12 puntos (¡te da 8 golpes completos antes de llegar a 100!). Por eso en Escudo la alianza rompe la barra únicamente con Rally usando Equipo B (2% heridos): aunque marca 5 minutos, en cuanto se llena la capacidad (ej. 1M–1.2M, tope 15 personas; 6–8 cuentas altas de ~140K tropas la llenan rápido) Y llegan a la base del líder todas las marchas unidas, sale al instante. Al caer el escudo comienza Groggy: dura 2:00 el 1.er derribo y baja -15s en cada ciclo (2:00 ➔ 1:45 ➔ 1:30 ➔ mínimo 1:15, máx. 10 roturas).',
        sceneId: 'mortem-shield-groggy',
        callout: {
          label: 'Zona 8×8, 4 de 6 Marchas y Curación sin Aceleradores',
          text: 'Solo puedes mandar 4 de tus 6 marchas contra Mortem. Pegado al borde de las 5 casillas de margen el viaje mínimo es ~24–25s. No gastes aceleradores de curación: cura en lotes de ~1 hora pidiendo ayuda a la alianza (con ~10–15 ayudas sale casi instantáneo mientras sigues atacando).',
          tone: 'tip'
        },
        points: [
          'Llenar la rally + estar cerca del líder = salida inmediata: aunque se complete el cupo (6–8 cuentas altas llenan ~1.2M; máx. 15 personas), el líder debe esperar a que todos los que se unieron lleguen a su base antes de salir. Agrupense junto a los líderes de rally en el borde del cuadro 8×8.',
          'Ritmo continuo de curación: manda marcha/rally ➔ cura un lote de ~1h con ayudas de alianza ➔ vuelve a mandar. Así evitas quedarte sin tropas ni quemar aceleradores durante los 30 minutos.',
          'Fatiga exacta (+25 Escudo/Rally vs +12 Groggy ➔ 2:00 min de descanso): la fatiga solo se suma al terminar el combate, nunca esperando en rally. Usa Equipo B en Rally y guarda tu Equipo A intacto para meter hasta 8 golpes seguidos en Groggy.'
        ]
      },
      {
        title: '4. Presets de Tropa: La Regla 70/15/15 (Evita el 100% Puro)',
        narrative:
          'Al entrar en Aturdimiento, Mortem muestra un icono con su punto débil (Atacante, Ranger o Defensor) que otorga +50% extra de daño (×1.5). Mucha gente comete el error de enviar 100% de esa sola tropa, pero el propio juego penaliza las marchas puras porque pierdes línea frontal y sinergias. Guarda 3 presets antes de empezar y toca el correcto en cuanto veas el icono:',
        sceneId: 'mortem-troop-ratio',
        callout: {
          label: 'Tiers altos primero',
          text: 'Envía siempre tus tropas de mayor Tier (T10/T11). Mezclar Tiers bajos de relleno baja tu daño por marcha y llena el hospital el doble de rápido.',
          tone: 'warn'
        },
        points: [
          'De tus 4 marchas permitidas contra Mortem, puedes usar 3 en ataque individual (×2.25) y reservar la 4.ª para unirte a la Rally durante Groggy (0.9× de daño pero solo 2% de heridos graves) si cuidas tu hospital.',
          'Recompensas compartidas de alianza: con solo atacar 1 vez, recibes el grado más alto alcanzado por toda tu alianza (30 grados, desde 500K hasta 60B) y Cápsulas Legendarias de Llavero.'
        ]
      },
      {
        title: '5. Ritual de los 5 Minutos Antes (Villanos + Capacidad + Estuche Umbrella)',
        narrative:
          'Cinco minutos antes de que termine la cuenta regresiva de invocación, enciende tus buffs de golpe. Además de los 4 Villanos y el Estuche de Umbrella, activar el buff de Capacidad de Despliegue (+10% o +25%, con ítem o gemas) te sube una marcha típica de ~140,000 a ~170,000 tropas: haces mucho más daño por golpe y llenas las rallies aún más rápido. Súmale Mando de la Reina de Excella (+30% velocidad) estando pegado a Mortem (~24–25s ida y vuelta) para exprimir cada segundo antes de que se acorte la ventana de Groggy.',
        sceneId: 'mortem-villains-combo',
        callout: {
          label: 'Checklist exprés T-5 min',
          text: '4 Villanos (HUNK + Wesker + Excella + Krauser) + Buff de Capacidad (+10%/+25%: 140K ➔ 170K tropas) + Llavero Estuche de Umbrella (+90.35% ATQ) + Teletransporte pegado a Mortem.',
          tone: 'tip'
        },
        points: [
          'HUNK con su arma exclusiva (LE 5) aporta además +25% ATQ en concentraciones: es el líder de rally ideal para la fase de rotura de escudo.',
          'Nunca salgas de la alianza antes de que termine el recuento final del evento o perderás las recompensas compartidas y de ranking.'
        ]
      }
    ],
    mistakes: [
      'Atacar en individual durante Estado de Defensa (0.5× daño, 0 al escudo, 36.8% de hospital y fatigas a tu Equipo A antes de Groggy).',
      'Activar Mortem al mismo tiempo que otro evento de alianza (divide marchas y hace perder coordinación y tiempo).',
      'Unirse a una rally desde muy lejos: aunque la rally se llene rápido, el líder no puede salir hasta que tu marcha llegue físicamente a su base, frenando a toda la alianza.',
      'Enviar 100% de la tropa vulnerable sin el 15% de Defensores al frente (penalización real de daño) o pelear lejos sin teletransportarte pegado (~24–25s ida y vuelta).'
    ]
  },
  {
    id: 12,
    slug: 'motor-de-combate-100-turnos',
    category: 'combat',
    categoryLabel: 'Tips de Combate',
    badge: 'GUÍA TÁCTICA v1.13.1',
    badgeColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
    title: 'Secretos de Combate: Cómo Ganar Más Batallas',
    desc: 'Lo que el juego no te explica: el triángulo +20%/-10%, por qué el doble de tropas no hace el doble de daño y qué 4 habilidades de héroe sí se suman en una Rally.',
    image: '/operativos/character-HUNK-visual.webp',
    readTime: '4 min',
    difficulty: 'Experto',
    difficultyLevel: 'Experto',
    color: 'from-cyan-950/60 via-[#070d14] to-[#050505]',
    borderColor: 'border-cyan-500/40 hover:border-cyan-400',
    glowColor: 'group-hover:shadow-[0_0_35px_rgba(6,182,212,0.22)]',
    iconBg: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
    iconName: 'Crosshair',
    gridSpan: 'col-span-12 lg:col-span-4 min-h-[320px]',
    takeaways: [
      'Triángulo Oficial (+20% / -10%): Defensor vence a Ranger (+20%), Ranger vence a Atacante (+20%) y Atacante vence a Defensor (+20%). Contra tu counter pierdes -10%.',
      'Fórmula de Tropas (N^0.6): Duplicar el tamaño de tu marcha NO duplica tu daño (2^0.6 = 1.52×). Por eso las tropas de Tier alto (T10/T11) y tus porcentajes de ATQ/Penetración pesan más que rellenar con Tiers bajos.',
      'Regla Secreta de Rallies (Top 4 Joiners): Al unirte a una Rally, el juego SOLO activa la 1.ª habilidad de campo (Slot 0) de los 4 miembros con mayor nivel de habilidad. Además, la rally espera a que todos lleguen físicamente a la base del líder.',
      'Muertes Reales por Modo: Atacar en PvP tiene 35% de muertes definitivas (10% heridos), mientras que Defender en PvP, Lab. de Vacunas y Guerra de Hierbas tienen 0% de muertes (mientras tu hospital no se llene).'
    ],
    sections: [
      {
        title: '1. El Triángulo de Ventaja (+20% / -10%), Críticos y Evasión',
        narrative:
          'Cada batalla en el mapa mundial dura un máximo de 100 turnos. En cada intercambio, el motor aplica primero el triángulo de clases: tener ventaja otorga +20% de daño y luchar en desventaja penaliza -10%. Además, los golpes críticos tienen un tope oficial de ×2.0 de daño, la evasión tiene un tope de 20% (máximo 3 esquivas) y los contraataques infligen un 50% del daño base.',
        sceneId: 'combat-triangle-sim',
        callout: {
          label: 'Por qué 1% de counter pesa tanto',
          text: 'Un diferencial de +20% a favor frente a -10% en contra supone una brecha de 30 puntos porcentuales en cada uno de los 100 turnos de intercambio.',
          tone: 'metric'
        },
        points: [
          'Defensor (Infantería) protege tu frente y castiga a los Rangers (+20%), pero sufre contra Atacantes (-10%).',
          'Ranger (Rifle) destroza a los Atacantes (+20%), pero cae rápido si los Defensores enemigos aguantan.',
          'Atacante (Armamento Pesado) rompe a los Defensores enemigos (+20%), abriendo paso al resto de tu formación.'
        ]
      },
      {
        title: '2. La Fórmula N^0.6: Por Qué el Tier y los Stats Ganan al Volumen',
        narrative:
          'Muchos jugadores creen que mandar el doble de tropas hace exactamente el doble de daño, pero el motor real usa un exponente de 0.6 (N^0.6 × coeficiente 1.8) con peso simétrico 1:1:1:1 entre Ataque, Defensa, Salud y Penetración. Esto significa que duplicar tropas solo multiplica tu potencia por ×1.52. Mezclar tropas de Tier bajo de relleno apenas suma daño y además llena tu hospital antes.',
        sceneId: 'combat-n06-curve',
        callout: {
          label: 'Equilibrio 1:1:1:1',
          text: 'Como ATQ, DEF, HP y Penetración tienen corrección 1.0 exacta en la fórmula, subir un stat rezagado (ej. Penetración o Salud) da más rendimiento real que acumular solo Ataque.',
          tone: 'tip'
        },
        points: [
          'Usa el slider interactivo de arriba para comprobar cómo 2× tropas = ×1.52 de daño, mientras que subir Tier + Stats escala de forma directa.',
          'En eventos como Mortem o SvS, prioriza siempre marchas limpias de tus Tiers más altos (T10/T11) antes que mezclar T8/T9.'
        ]
      },
      {
        title: '3. Regla Top-4 Joiners en Rallies y Heridos/Muertes por Modo',
        narrative:
          'Cuando 15 jugadores se unen a una Rally, el juego no suma las habilidades de los 15: solo toma la 1.ª habilidad de campo (Slot 0) de los 4 participantes con el nivel de habilidad más alto. Y recuerda la mecánica de salida: aunque la rally se llene rápido, el líder no puede salir hasta que lleguen físicamente a su base todas las marchas unidas. Por último, conoce las bajas reales de cada modo antes de atacar:',
        sceneId: 'combat-rally-top4',
        callout: {
          label: 'Cuidado al atacar en PvP',
          text: 'Atacar una base enemiga en PvP convierte el 35% de tus bajas en muertes definitivas (10% heridos). En cambio, defender (35% heridos), Lab. de Vacunas y Guerra de Hierbas tienen 0% muertes mientras tu hospital tenga espacio.',
          tone: 'warn'
        },
        points: [
          'Para unirte a una Rally, pon en el 1.er puesto de héroe (Slot 0) al operativo que mejor buff de campo aporte al nivel más alto posible.',
          'En PvE y Defensa de Alianza solo sufres 0.2% de heridos graves y 0% muertes.'
        ]
      }
    ],
    mistakes: [
      'Unirse a una Rally con un héroe de recolección o nivel 1 en el 1.er slot (puedes desplazar un buff bueno o aportar 0 al Top 4).',
      'Rellenar una marcha de T10/T11 con tropas T7/T8 pensando que "más cantidad siempre es mejor" (la curva N^0.6 da poco daño extra y satura el hospital).',
      'Atacar bases enemigas en PvP sin saber que el atacante sufre 35% de muertes definitivas frente al 0% del defensor.',
      'Ignorar el triángulo +20% / -10% al espiar la composición rival antes de un choque.'
    ]
  },
  {
    id: 8,
    slug: 'cumbre-de-ases',
    category: 'events',
    categoryLabel: 'Eventos Semanales',
    badge: 'EVENTO SEMANAL',
    badgeColor: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/40',
    title: 'Cumbre de Ases (Ace Commander): Las 6 Fases',
    desc: 'Plan semanal para dominar el evento competitivo: cómo acumular recursos, preparación del domingo y optimización de aceleradores.',
    image: '/og-image.png',
    readTime: '6 min',
    difficulty: 'Experto',
    difficultyLevel: 'Experto',
    color: 'from-amber-950/50 via-[#0e0a05] to-[#050505]',
    borderColor: 'border-yellow-500/30 hover:border-yellow-500/70',
    glowColor: 'group-hover:shadow-[0_0_35px_rgba(234,179,8,0.2)]',
    iconBg: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/40',
    iconName: 'Trophy',
    gridSpan: 'col-span-12 lg:col-span-4 min-h-[320px]',
    takeaways: [
      'El Truco del Domingo: Envía tus tropas a recolectar a nodos Nv. 6/7 el domingo para que regresen tras el reset del lunes.',
      'Ahorro estricto: Nunca uses fragmentos de héroe, boletos dorados ni aceleradores de tropa fuera de su día correspondiente.',
      'Ascenso de Tropas: Ascender tropas de T8 a T9 el viernes da más puntos por minuto de acelerador que entrenar desde cero.',
      'Guerra PvP (Fin de semana): Mantén burbuja de 24h activa si no vas a luchar activamente para proteger tus reservas.'
    ],
    sections: [
      {
        title: 'Calendario Semanal de Fases',
        points: [
          'Lunes (Fase 1): Recolección masiva de Petróleo, Hierro y Madera en el mapa con bufo de 50% velocidad.',
          'Martes (Fase 2): Finalización de edificios clave y tecnologías largas consumiendo aceleradores de desarrollo.',
          'Miércoles (Fase 3): Gasto de estamina contra mutantes en el mapa y concentraciones de Armas Biológicas B.O.W.',
          'Jueves (Fase 4): Consumo de boletos de reclutamiento avanzados y subida de estrellas de héroes con fragmentos.',
          'Viernes (Fase 5): Entrenamiento y ascenso de tropas al máximo tier disponible.',
          'Sábado / Domingo (Fase 6): Eliminación de unidades enemigas (Kill Event) en el mapa y guerra de servidores.'
        ]
      }
    ],
    mistakes: [
      'Gastar aceleradores de tropa o boletos de héroe entre semana sin evento activo.',
      'Olvidar poner escudo de paz el sábado por la noche y perder todo el ejército en asaltos.'
    ]
  },
  {
    id: 9,
    slug: 'asalto-laboratorio-vacunas',
    category: 'events',
    categoryLabel: 'Eventos de Alianza',
    badge: 'GvG DE ALIANZA',
    badgeColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40',
    title: 'Asalto al Laboratorio de Vacunas (Vaccine Lab Raid)',
    desc: 'Guía de combate GvG entre dos alianzas: control del Laboratorio Central, captura de protovacunas y distribución de roles.',
    image: '/guias/herb/UI_Herb_Lab.webp',
    readTime: '5 min',
    difficulty: 'Avanzado',
    difficultyLevel: 'Avanzado',
    color: 'from-emerald-950/50 via-[#06100a] to-[#050505]',
    borderColor: 'border-emerald-500/40 hover:border-emerald-400',
    glowColor: 'group-hover:shadow-[0_0_35px_rgba(16,185,129,0.2)]',
    iconBg: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40',
    iconName: 'Zap',
    gridSpan: 'col-span-12 lg:col-span-6 min-h-[300px]',
    takeaways: [
      'Requisito de entrada: Hospital curado a cero y ninguna marcha activa en el mapa exterior.',
      'El Laboratorio Central es el edificio con mayor generación pasiva de puntos de victoria.',
      'Los Depósitos de Protovacunas otorgan picos masivos de puntos individuales; manda tropas rápidas.',
      'Usa el traslado de base táctico para ubicarte inmediatamente junto a los objetivos en disputa.'
    ],
    sections: [
      {
        title: 'Estrategia de Escuadrones (3 Grupos)',
        points: [
          'Grupo de Asalto: Jugadores de mayor poder chocan y retienen el Laboratorio Central.',
          'Grupo de Flanqueo: Marchas rápidas patrullan y capturan los depósitos de protovacunas al aparecer.',
          'Grupo de Control: Aseguran Helipuerto y Centros de Energía para dar bufos pasivos al clan.'
        ]
      }
    ],
    mistakes: [
      'Entrar con heridos en el hospital o tropas marchando en el mapa exterior.',
      'Abandonar el Laboratorio Central para perseguir objetivos secundarios sin dejar relevos de guarnición.'
    ]
  },
  {
    id: 10,
    slug: 'defensa-de-la-alianza',
    category: 'events',
    categoryLabel: 'Eventos de Alianza',
    badge: 'DEFENSA COOPERATIVA',
    badgeColor: 'bg-blue-500/20 text-blue-400 border-blue-500/40',
    title: 'Defensa de la Alianza: Proyecto Wesker: Legión',
    desc: 'Sobrevive a las 20 oleadas de mutantes que atacan las bases de los miembros y defiende el Cuartel General de la Alianza en rondas 10 y 20.',
    image: '/guias/ally_defence/Event_AllyMissionbg.webp',
    readTime: '5 min',
    difficulty: 'Avanzado',
    difficultyLevel: 'Avanzado',
    color: 'from-blue-950/50 via-[#060a10] to-[#050505]',
    borderColor: 'border-blue-500/40 hover:border-blue-400',
    glowColor: 'group-hover:shadow-[0_0_35px_rgba(59,130,246,0.2)]',
    iconBg: 'bg-blue-500/20 text-blue-400 border-blue-500/40',
    iconName: 'Shield',
    gridSpan: 'col-span-12 lg:col-span-6 min-h-[300px]',
    takeaways: [
      'El Cuartel General de la Alianza es atacado en las rondas 10 y 20; todos deben enviar tropas.',
      'Truco de Puntuación: Enviar refuerzos a compañeros da hasta el doble de puntos que defenderte a ti mismo.',
      'Límite de 2 derrotas: Si te queman dos veces, no te atacan más, pero aún puedes ganar puntos reforzando a otros.',
      'No muevas tu base durante el evento o las criaturas cancelarán las marchas hacia ti.'
    ],
    sections: [
      {
        title: 'Protocolo de las 20 Rondas',
        points: [
          'Rondas 1-9: Asalto a bases de miembros conectados. Aplica el sistema de parejas de refuerzo.',
          'Ronda 10: Asalto al Cuartel General de la Alianza. Toda la alianza debe llenar el cuartel.',
          'Rondas 11-19: Oleadas con mutantes de élite contra bases individuales.',
          'Ronda 20: Oleada final contra el Cuartel General. Reúne a todos los defensores disponibles.'
        ]
      }
    ],
    mistakes: [
      'Quedarse con todas las tropas en tu propia base sin reforzar a compañeros.',
      'Dejar el Cuartel General sin tropas de apoyo antes del inicio de la ronda 10.'
    ]
  },
  {
    id: 11,
    slug: 'en-busca-de-hierbas',
    category: 'events',
    categoryLabel: 'Eventos Competitivos',
    badge: 'BATALLA TÁCTICA',
    badgeColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40',
    title: 'En Busca de Hierbas & Laboratorio Central',
    desc: 'Campo de batalla especial: sin bajas de tropas permanentes, árbol de talentos in-game, captura de plantaciones y asalto al Laboratorio de Umbrella.',
    image: '/guias/herb/Event_HerbWar.webp',
    readTime: '5 min',
    difficulty: 'Avanzado',
    difficultyLevel: 'Avanzado',
    color: 'from-emerald-950/60 via-[#09150e] to-[#050505]',
    borderColor: 'border-emerald-600/40 hover:border-emerald-500',
    glowColor: 'group-hover:shadow-[0_0_35px_rgba(16,185,129,0.2)]',
    iconBg: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40',
    iconName: 'Compass',
    gridSpan: 'col-span-12 lg:col-span-6 min-h-[300px]',
    takeaways: [
      'Sin Bajas Permanentes: Tus tropas no mueren en combate y se actualizan al nivel más alto que puedas entrenar.',
      'Árbol de Talentos: Mata mutantes para subir de nivel y elegir entre Amplificación de Daño (+66%) o Recolección Rápida (+50%).',
      'Depósitos Temporales: Brotan aleatoriamente durante 5 minutos y se extraen a 200/s (¡máxima prioridad!).',
      'Salto de Base Táctico: Tienes un teletransporte de base gratis cada 360 segundos (6 minutos).'
    ],
    sections: [
      {
        title: 'Jerarquía de Plantaciones y Puntos de Extracción',
        points: [
          'Plantación Nv. 1: 8/s (capacidad 8,640). Defendida por hiedras débiles, ideal para conseguir EXP inicial sin riesgo.',
          'Plantación Nv. 2: 16/s (capacidad 17,280). Excelente balance de rendimiento para oficiales de nivel medio.',
          'Plantación Nv. 3: 32/s (capacidad 34,560). Custodiada por hiedras pesadas, clave para asegurar puntos antes del laboratorio.',
          'Depósito de Hierbas: 200/s (capacidad 4,000). Surge de improviso por 5 min. Agótalo con marchas veloces antes que los rivales.',
          'Laboratorio Central: 600/s (+1,080/min). Se abre a mitad de la sesión. Solo 1 tropa por oficial; quien lo retenga domina el podio.'
        ]
      },
      {
        title: 'Árbol de Habilidades In-Game Recomendado',
        points: [
          'Nivel 1: Elige "Recolección Rápida" (+50% velocidad x 60s) para juego pacífico/rápido, o "Amplificación de Ataque" (+66% daño x 60s) si vas a disputar el núcleo.',
          'Nivel 2: Selecciona "Capacidad de Marcha (+12,000)" para aumentar tu volumen defensivo frente a ataques rivales.',
          'Nivel 3: Elige "Botín de Hiedra" (+1,500 hierbas inmediatas por hiedra derrotada) para mantener la puntuación en ascenso constante.'
        ]
      }
    ],
    mistakes: [
      'Marchar a pie a través de todo el mapa en vez de aprovechar el traslado de base gratuito de 360 segundos.',
      'Ignorar los avisos del sistema cuando un Depósito Temporal brota en el cuadrante.',
      'Dejar tropas inactivas en la base por temor a bajas; en este modo las tropas no mueren.'
    ]
  },
  {
    id: 1,
    slug: 'protocolo-primeros-7-dias',
    category: 'beginner',
    categoryLabel: 'Principiante',
    badge: 'PRIORIDAD VITAL',
    badgeColor: 'bg-blood-red/20 text-neon-red border-blood-red/40',
    title: 'Protocolo de Inicio: Los Primeros 7 Días',
    desc: 'Cómo maximizar el crecimiento de tu base, evitar errores costosos y dominar la economía desde el primer minuto.',
    image: '/guias/ally_defence/FM_AllyHQ_01.webp',
    readTime: '6 min',
    difficulty: 'Recluta',
    difficultyLevel: 'Recluta',
    color: 'from-red-950/40 via-[#0a0a0a] to-[#050505]',
    borderColor: 'border-blood-red/30 hover:border-blood-red/70',
    glowColor: 'group-hover:shadow-[0_0_30px_rgba(255,42,42,0.15)]',
    iconBg: 'bg-blood-red/20 text-neon-red border-blood-red/40',
    iconName: 'Flame',
    gridSpan: 'col-span-12 sm:col-span-6 lg:col-span-6 min-h-[240px]',
    takeaways: [
      'Día 1 a 3: Enfócate en subir el Cuartel General y desbloquear slots de tropas.',
      'No distribuyas experiencia entre más de 5 héroes principales al inicio.',
      'Ahorra aceleradores para eventos con recompensas por uso de velocidad.',
      'Completa todas las misiones diarias antes del reset para maximizar pases.'
    ],
    sections: [
      {
        title: 'Plan de Arranque',
        points: [
          'Día 1-2: Concéntrate en la campaña principal hasta desbloquear la Torre y la Arena.',
          'Día 3-4: Únete a una Alianza activa para recibir ayudas de construcción y bonus de recursos.',
          'Día 5-7: Estabiliza tu producción de Hierro y Comida, y refina el equipo de tus 2 mejores atacantes.'
        ]
      }
    ],
    mistakes: [
      'Gastar libros dorados en héroes de rareza inferior a Épica/Legendaria.',
      'Dejar construcciones inactivas durante la noche sin planificar tiempos largos.'
    ]
  },
  {
    id: 2,
    slug: 'optimizacion-equipamiento',
    category: 'combat',
    categoryLabel: 'Combate',
    badge: 'META GEAR',
    badgeColor: 'bg-purple-500/20 text-purple-400 border-purple-500/40',
    title: 'Optimización de Equipamiento y Sets de Combate',
    desc: 'Jerarquía de estadísticas secundarias, combinaciones de sets de 4 piezas y prioridades de mejora.',
    image: '/hero_bg.webp',
    readTime: '4 min',
    difficulty: 'Avanzado',
    difficultyLevel: 'Avanzado',
    color: 'from-purple-950/40 via-[#0a0a0a] to-[#050505]',
    borderColor: 'border-purple-500/30 hover:border-purple-500/70',
    glowColor: 'group-hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]',
    iconBg: 'bg-purple-500/20 text-purple-400 border-purple-500/40',
    iconName: 'Target',
    gridSpan: 'col-span-12 sm:col-span-6 lg:col-span-6 min-h-[240px]',
    takeaways: [
      'Prioriza Ataque % en Rangers y Especialistas de daño.',
      'Los sets de 4 piezas otorgan bonificaciones de sinergia superiores a piezas sueltas.',
      'La Reducción de Daño en Tanques escala mejor que la Defensa plana en late-game.'
    ],
    sections: [
      {
        title: 'Jerarquía de Atributos',
        points: [
          'Tier S: Ataque %, Probabilidad Crítica %, Daño Crítico %.',
          'Tier A: Penetración de Armadura, Reducción de Daño %.',
          'Tier B: Salud plana, Defensa plana.'
        ]
      }
    ],
    mistakes: [
      'Mejorar accesorios grises o verdes más allá de nivel 5.',
      'Romper un set de 4 piezas por una pieza individual con stats ligeramente mejores.'
    ]
  }
  ,
  {
    id: 12,
    slug: 'guia-maestra-llaveros',
    category: 'optimization',
    categoryLabel: 'Optimización y Equipo',
    badge: 'KEYRINGS V1.12.0',
    badgeColor: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/40',
    title: 'Guía Maestra: Sistema de Llaveros (Keyrings v1.12.0)',
    desc: 'Domina el rebalanceo v1.12.0: curva real de 3,049,306 EXP a Nv.30, salto a 3,139,200 CP (+12.53%), ranuras activas y herramientas de recalibración.',
    image: '/llaveros/Item_KeyRing_42.webp',
    readTime: '6 min',
    difficulty: 'Avanzado',
    difficultyLevel: 'Avanzado',
    color: 'from-yellow-950/40 via-[#0e0a05] to-[#050505]',
    borderColor: 'border-yellow-500/30 hover:border-yellow-500/70',
    glowColor: 'group-hover:shadow-[0_0_30px_rgba(234,179,8,0.15)]',
    iconBg: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/40',
    iconName: 'Key',
    gridSpan: 'col-span-12 sm:col-span-6 lg:col-span-6 min-h-[240px]',
    takeaways: [
      'Los efectos principales Épicos y Legendarios aplican pasivamente sin equipar (solo cuenta el valor más alto entre repetidos).',
      'Solo los 3 llaveros equipados activan sus sub-estadísticas (110 totales: 96 de combate x3.3 en v1.12.0 + 14 de economía).',
      'Nivel 30 requiere 3,049,306 EXP acumulada y otorga hasta 3,139,200 CP en rareza Legendaria.',
      'Recalibra valores porcentuales con la Herramienta de Recalibración o cambia el tipo de buff con el Cupón de Reroll.'
    ],
    sections: [
      {
        title: '1. Desbloqueo de Ranuras (Slots) y Duplicados',
        points: [
          '**Ranura 1:** Se desbloquea automáticamente al completar el primer nivel del modo oleadas 5v5 (2 equipos de 5 operativos).',
          '**Ranura 2:** Se desbloquea al superar el nivel 200 en las mecánicas principales.',
          '**Ranura 3:** Es premium. Se desbloquea al adquirir el paquete específico de $5 USD en la tienda del juego.',
          '**Regla Oficial de Duplicados:** En tu inventario, si posees varios llaveros idénticos, **solo aplica el 1 potenciador con el valor más alto** entre los que tengan el mismo nombre.'
        ]
      },
      {
        title: '2. Efectos Principales vs Sub-estadísticas (Parche v1.12.0)',
        points: [
          '**Efectos Principales (Pasivos):** Exclusivos de Épicos y Legendarios; se activan desde el inventario sin equiparlos. Tras el rebalanceo **v1.12.0**, los 12 buffs principales de combate subieron de +4.30% hasta **+12.13% – +12.53% en Legendario** (+9.86%–+10.21% en Épico).',
          '**Curva de EXP y CP Nv.1–30:** Los niveles 1–10 mantienen 27,000 EXP acumuladas y Nv.20 alcanza 419,460 EXP, pero Nv.11–30 escaló a **3,049,306 EXP totales** (418,862 EXP en el paso 29➔30), premiando con **3,139,200 CP** (Legendario) y **2,628,731 CP** (Épico).',
          '**Sub-estadísticas (Activas):** Son las ÚNICAS que exigen llevar el llavero equipado. Las 96 sub-stats de combate escalaron ~3.3x (ej. hasta +48.20% en ataques/defensas de base), mientras que las 14 de economía conservaron su escala base.'
        ]
      },
      {
        title: '3. Sistema de Recalibración y Estrategia',
        points: [
          '**Herramienta para cambiar potenciadores de llavero:** Recalibra únicamente el **valor numérico** de una sub-estadística sorteada dentro de sus 5 candidatos oficiales (20% c/u) sin perder el tipo de buff.',
          '**Cupón para cambiar el valor de los Potenciadores:** Realiza un **reroll completo** cambiando el tipo de sub-potenciador equipado (ideal para reemplazar stats situacionales por bonos de Rally o Daño de Tropas).',
          'Planifica tu inversión exacta de EXP y compara los 5 rolls en nuestra **Base de Datos de Llaveros** en /llaveros.'
        ]
      }
    ],
    mistakes: [
      'Equipar un llavero solo por su efecto principal en posesión en lugar de priorizar sus sub-estadísticas activas.',
      'Usar la guía antigua de v1.10.1 (1.56M EXP) creyendo que el umbral a Nv.30 cuesta menos que los 3,049,306 EXP reales de v1.12.0.',
      'Gastar Cupones Reroll cuando ya tenías el tipo de sub-stat correcto y solo necesitabas mejorar su roll con la Herramienta de Recalibración.'
    ]
  },
  {
    id: 13,
    slug: 'mansion-nivel-1-a-30',
    category: 'economy',
    categoryLabel: 'Economía & Asentamiento',
    badge: 'HOJA DE RUTA',
    badgeColor: 'bg-amber-500/20 text-amber-400 border-amber-500/40',
    title: 'Guía Maestra: Mansión Nivel 1 a 30 y Salto al Prestigio',
    desc: 'Requisitos de edificios troncales, rotación militar previa, costes exactos de comida, madera, hierro, petróleo, tiempos base y transición al Luminio (P1–P10).',
    image: '/edificios/UI_L_Headquarter_01.webp',
    readTime: '6 min',
    difficulty: 'Recluta',
    difficultyLevel: 'Recluta',
    color: 'from-amber-950/40 via-[#0e0a05] to-[#050505]',
    borderColor: 'border-amber-500/30 hover:border-amber-500/70',
    glowColor: 'group-hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]',
    iconBg: 'bg-amber-500/20 text-amber-400 border-amber-500/40',
    iconName: 'Castle',
    gridSpan: 'col-span-12 sm:col-span-6 lg:col-span-6 min-h-[240px]',
    takeaways: [
      'El Centro de Alianza es el requisito troncal: a partir de Nivel 9 se repite en cada nivel de Mansión.',
      'Rotación militar en niveles altos: el segundo requisito alterna entre Cuartel de Infantería, Taller Pesado, Campo de Tiro y Laboratorio.',
      'El salto a Nivel 30 requiere Centro de Alianza Nv.29 y Taller Pesado Nv.29.',
      'La Mansión P1 (Prestigio 1) pide tener Mansión Nv.30, Centro de Alianza Nv.30 y Laboratorio Nv.30 con 660 Piedras de Luminio.'
    ],
    sections: [
      {
        title: '1. Regla Troncal: El Centro de Alianza (Alliance Center)',
        points: [
          'Desde el nivel 9 hasta el 30, **el Centro de Alianza siempre debe subirse primero**, exactamente a un nivel por debajo del objetivo de la Mansión (ej. Mansión Nv.25 requiere Alianza Nv.24).',
          'Tener el Centro de Alianza al máximo además aumenta la cantidad y efectividad de las ayudas de alianza recibidas, recortando drásticamente el tiempo de todas tus obras.',
          'Regla de oro: Nunca inicies la mejora de la Mansión sin tener el Centro de Alianza en marcha o finalizado.'
        ]
      },
      {
        title: '2. El Patrón Cíclico de Rotación Militar y Laboratorio',
        points: [
          'Junto al Centro de Alianza, el juego te exige un segundo edificio obligatorio que va rotando de forma cíclica y predecible:',
          '• **Cuartel de Infantería (Barracks):** Requerido en Mansión Niveles 8, 13, 17, 21, 25 y 29.',
          '• **Taller Pesado (Garage):** Requerido en Mansión Niveles 10, 14, 18, 22, 26 y 30.',
          '• **Campo de Tiro (Shooting Range):** Requerido en Mansión Niveles 11, 15, 19, 23 y 27.',
          '• **Laboratorio de Investigación (Research Lab):** Requerido en Mansión Niveles 10, 16, 20, 24, 28, y finalmente Nv.30 para desbloquear el Prestigio 1 (P1).'
        ]
      },
      {
        title: '3. Transición al Sistema de Prestigio (Lumi Level P1 a P10)',
        points: [
          'Al completar Mansión Nivel 30, se desbloquea el árbol de Luminio y los niveles de Prestigio (P1–P10).',
          'Cada nivel de Prestigio se compone de 5 sub-etapas (20% por etapa) y requiere **Piedras de Luminio** acumuladas mediante misiones, radar y eventos.',
          'A partir de Mansión P6, además de Luminio se requiere **Luminium Composite** refinado.',
          'Utiliza nuestra **Calculadora de Mansión de Luminio** en /herramientas para planificar tus rutas por fases con el plano táctico interactivo.'
        ]
      }
    ],
    mistakes: [
      'Subir edificios secundarios aleatorios antes de asegurar el Centro de Alianza del nivel correspondiente.',
      'No acumular reservas masivas de Hierro y Petróleo a partir de Nivel 22, donde el coste en decenas de millones de recursos se dispara exponencialmente.',
      'Gastar aceleradores universales en edificios que no son requisitos previos directos para el siguiente nivel de Mansión.'
    ]
  },
  {
    id: 14,
    slug: 'ruinas-y-villanos-maestros',
    category: 'optimization',
    categoryLabel: 'Sistemas Avanzados & Villanos',
    badge: 'PARCHE V1.13.1',
    badgeColor: 'bg-purple-500/20 text-purple-400 border-purple-500/40',
    title: 'Guía Maestra: Sistema de Ruinas y Villanos Maestros',
    desc: 'Tabla exacta de costes en Mejoradores, Pociones de Avance I/II/III para Krauser, Excella, Albert Wesker y HUNK, además de las probabilidades oficiales de Despertar.',
    image: '/guias/T_Villain_Base_01.webp',
    readTime: '6 min',
    difficulty: 'Experto',
    difficultyLevel: 'Experto',
    color: 'from-purple-950/50 via-[#0d0810] to-[#050505]',
    borderColor: 'border-purple-500/40 hover:border-purple-400',
    glowColor: 'group-hover:shadow-[0_0_35px_rgba(168,85,247,0.22)]',
    iconBg: 'bg-purple-500/20 text-purple-400 border-purple-500/40',
    iconName: 'Skull',
    gridSpan: 'col-span-12 lg:col-span-12 min-h-[260px]',
    isHero: true,
    takeaways: [
      'Las Ruinas habilitan el progreso de Villanos Maestros para Jack Krauser (Nv.70), Excella Gionne (Nv.80), Albert Wesker (Nv.100) y HUNK (Nv.100 — v1.13.1).',
      'Maxear a Albert Wesker o HUNK al Nv. 100 consume 1,954,025 Mejoradores y 6,161 / 1,251 / 698 Pociones I, II y III.',
      'Cada rango de Despertar tiene un tope de multiplicador (0.15 Común hasta 1.00 Legendario en Nv.50).',
      'El Catalizador Avanzado más que duplica la probabilidad de éxito inmediato en rareza Legendaria (35% vs 15%).'
    ],
    sections: [
      {
        title: '1. Costes Exactos de Habilidades y Ruptura por Villano (v1.13.1)',
        points: [
          '**Jack Krauser (Villano Tipo 1 — Tope Nv.70 / Skill 7):** Requiere **541,815** *Mejoradores de habilidad*, **1,993** *Poción de avance I*, **425** *Poción de avance II* y **128** *Poción de avance III*.',
          '**Excella Gionne (Villano Tipo 1 — Tope Nv.80 / Skill 8):** Requiere **840,135** *Mejoradores de habilidad*, **2,873** *Poción I*, **625** *Poción II* y **248** *Poción III*.',
          '**Albert Wesker y HUNK (Arch-Villanos Maestros Tipo 2 — Tope Nv.100 / Skill 10):** Ambos comparten el techo máximo del juego: **1,954,025** *Mejoradores de habilidad*, **6,161** *Poción I*, **1,251** *Poción II* y **698** *Poción III*. Los Archivos de HUNK se obtienen en la Ruleta Especial de HUNK, el evento *El 4.º Superviviente* y la Tienda del Laboratorio de Vacunas.'
        ]
      },
      {
        title: '2. Mecánica de Despertar y Catalizadores (Estándar vs Avanzado)',
        points: [
          'El Despertar mejora el multiplicador de calidad desde Grado 1 (*Común*, tope **0.15** en Nv.1) hasta Grado 5 (*Legendario*, tope **1.00** en Nv.50).',
          'En cada intento con *Catalizador de despertar normal* vs *Catalizador de despertar avanzado*, las probabilidades oficiales (**Sube / Igual / Baja**) son:',
          '• **Común (Tope 0.15 / Nv.1):** Normal `70% / 25% / 5%` — Avanzado `90% / 5% / 5%`.',
          '• **Poco Común (Tope 0.30 / Nv.20):** Normal `55% / 40% / 5%` — Avanzado `80% / 15% / 5%`.',
          '• **Raro (Tope 0.50 / Nv.30):** Normal `40% / 55% / 5%` — Avanzado `65% / 30% / 5%`.',
          '• **Épico (Tope 0.75 / Nv.40):** Normal `25% / 70% / 5%` — Avanzado `50% / 45% / 5%`.',
          '• **Legendario (Tope 1.00 / Nv.50):** Normal `15% / 80% / 5%` — Avanzado `35% / 60% / 5%`.'
        ]
      },
      {
        title: '3. Prioridad Táctica de Inversión',
        points: [
          '**Prioriza a Albert Wesker como Arch-Villano:** Su techo a Nv.100 y su habilidad VIP global *Gran Maestro* ofrecen el retorno más duradero en PvP de guarnición y campo abierto.',
          '**Guarda Catalizadores Avanzados para Raro–Legendario:** Usar catalizadores avanzados en Común o Poco Común desperdicia su bono de éxito cuando el catalizador normal ya tiene 55%–70%. Resérvalos para cruzar el umbral de **Épico (50%)** y **Legendario (35%)**.',
          '**Gestión de Pociones II y III:** Las Pociones III son el cuello de botella real a partir de Nv.70; planifica eventos y tiendas semanales antes de saltar al umbral Nv.80–100 de Albert Wesker.'
        ]
      }
    ],
    mistakes: [
      'Gastar Catalizadores de despertar avanzado en niveles iniciales (Común o Poco Común) en vez de guardarlos para Épico/Legendario.',
      'Invertir Pociones II y III repartidas por igual entre Krauser y Excella antes de asegurar los tramos críticos de Albert Wesker.',
      'Intentar alcanzar Nv.50 de Despertar sin tener reservas suficientes para absorber el 60%–80% de tiradas sin subida en rango Legendario.'
    ]
  }
];