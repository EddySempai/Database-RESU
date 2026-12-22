import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { v4 as uuidv4 } from 'uuid';
import {
  Trophy,
  Calculator,
  UploadCloud,
  Loader2,
  Plus,
  Trash2,
  ArrowUpRight,
  Copy,
  Check,
  RotateCcw,
  Target,
  BarChart3,
  Clock,
  Swords,
  Sparkles,
  Search,
  ChevronDown,
  ChevronUp,
  Info,
} from 'lucide-react';
import {
  ACE_SUMMIT_DAYS,
  SVS_PREP_DAYS,
  AS_TROOP_POINTS_PER_UNIT,
  SVS_TROOP_POINTS_PER_UNIT,
  type EventPointRule,
} from '../data/eventPointsData';
import { RESEARCH_TREES_DATA } from '../data/researchTreesData';
import {
  BUILDING_CP_DATA,
  BUILDING_CP_MAP,
  formatBuildingRawLevel,
  getBuildingCpDelta,
} from '../data/buildingCpData';
import {
  LUMINIO_T11_BRANCH_CP,
  LUMINIO_BRANCH_MAX_CP,
  LUMINIO_ALL_BRANCHES_MAX_CP,
  LUMINIO_CP_CURVES,
} from '../data/luminioCpData';
import { analyzeScreenshot } from '../services/geminiService';
import { useSound } from '../contexts/SoundContext';
import { TACTICAL_EASE, TACTICAL_SPRING } from './MotionPrimitives';
import {
  EVENT_POINTS_STORAGE_KEY,
  EVENT_POINTS_SYNC_EVENT,
} from '../utils/eventPointsBridge';

const STORAGE_KEY = EVENT_POINTS_STORAGE_KEY;

interface QueueItem {
  id: string;
  type: 'train' | 'upgrade';
  fromLevel: number;
  toLevel: number;
  batchQty: number;
  batchTime: { days: number; hours: number; minutes: number; seconds: number };
  limit: number;
}

interface SpeedupBag {
  gen1m: number;
  gen5m: number;
  gen1h: number;
  gen3h: number;
  gen8h: number;
  trp1m: number;
  trp5m: number;
  trp1h: number;
}

const DEFAULT_QUEUES: QueueItem[] = [
  {
    id: 'default-q1',
    type: 'train',
    fromLevel: 8,
    toLevel: 10,
    batchQty: 1000,
    batchTime: { days: 0, hours: 2, minutes: 30, seconds: 0 },
    limit: 50000,
  },
];

const DEFAULT_BAG: SpeedupBag = {
  gen1m: 0,
  gen5m: 0,
  gen1h: 0,
  gen3h: 0,
  gen8h: 0,
  trp1m: 0,
  trp5m: 0,
  trp1h: 0,
};

const CATEGORY_LABELS: Record<EventPointRule['category'], { es: string; en: string; ja: string }> = {
  luminio: { es: 'Luminio', en: 'Luminio', ja: 'ルミニオ' },
  power: { es: 'Aumento de Poder (CP)', en: 'Combat Power (CP)', ja: '戦闘力アップ (CP)' },
  heroes: { es: 'Héroes y Ruleta', en: 'Heroes & Wheel', ja: 'ヒーロー＆ルーレット' },
  gear: { es: 'Equipamiento, Joyas y Tesoros', en: 'Gear, Jewels & Treasures', ja: '装備・宝石・宝物' },
  villains: { es: 'Villanos y Ruinas', en: 'Villains & Ruins', ja: 'ヴィラン＆遺跡' },
  pve: { es: 'Mapa Mundial (PvE)', en: 'World Map (PvE)', ja: 'ワールドマップ (PvE)' },
  gathering: { es: 'Recolección de Recursos', en: 'Resource Gathering', ja: '資源採集' },
  speedup: { es: 'Aceleradores (30 pts / min)', en: 'Speedups (30 pts / min)', ja: '加速アイテム (30pt/分)' },
};

const CATEGORY_STYLES: Record<
  EventPointRule['category'],
  {
    panel: string;
    headerText: string;
    topLine: string;
    iconGlow: string;
    activeRow: string;
  }
> = {
  luminio: {
    panel: 'bg-gradient-to-br from-amber-950/35 via-[#0c0a06] to-[#08080b] border-amber-500/25 shadow-[0_0_24px_rgba(245,158,11,0.08)]',
    headerText: 'text-amber-300',
    topLine: 'from-transparent via-amber-400/60 to-transparent',
    iconGlow: 'drop-shadow-[0_0_12px_rgba(245,158,11,0.65)]',
    activeRow: 'bg-amber-500/[0.08]',
  },
  power: {
    panel: 'bg-gradient-to-br from-cyan-950/30 via-[#070b10] to-[#08080b] border-cyan-500/25 shadow-[0_0_24px_rgba(6,182,212,0.08)]',
    headerText: 'text-cyan-300',
    topLine: 'from-transparent via-cyan-400/60 to-transparent',
    iconGlow: 'drop-shadow-[0_0_12px_rgba(34,211,238,0.6)]',
    activeRow: 'bg-cyan-500/[0.08]',
  },
  heroes: {
    panel: 'bg-gradient-to-br from-purple-950/35 via-[#0d0712] to-[#08080b] border-purple-500/25 shadow-[0_0_24px_rgba(168,85,247,0.09)]',
    headerText: 'text-purple-300',
    topLine: 'from-transparent via-purple-400/60 to-transparent',
    iconGlow: 'drop-shadow-[0_0_12px_rgba(192,132,252,0.65)]',
    activeRow: 'bg-purple-500/[0.08]',
  },
  gear: {
    panel: 'bg-gradient-to-br from-yellow-950/35 via-[#100d05] to-[#08080b] border-yellow-500/25 shadow-[0_0_24px_rgba(234,179,8,0.09)]',
    headerText: 'text-yellow-300',
    topLine: 'from-transparent via-yellow-400/60 to-transparent',
    iconGlow: 'drop-shadow-[0_0_12px_rgba(250,204,21,0.65)]',
    activeRow: 'bg-yellow-500/[0.08]',
  },
  villains: {
    panel: 'bg-gradient-to-br from-red-950/40 via-[#120608] to-[#08080b] border-red-500/30 shadow-[0_0_26px_rgba(239,68,68,0.1)]',
    headerText: 'text-red-300',
    topLine: 'from-transparent via-red-500/70 to-transparent',
    iconGlow: 'drop-shadow-[0_0_12px_rgba(248,113,113,0.7)]',
    activeRow: 'bg-red-500/[0.09]',
  },
  pve: {
    panel: 'bg-gradient-to-br from-rose-950/30 via-[#100709] to-[#08080b] border-rose-500/25 shadow-[0_0_22px_rgba(244,63,94,0.08)]',
    headerText: 'text-rose-300',
    topLine: 'from-transparent via-rose-400/60 to-transparent',
    iconGlow: 'drop-shadow-[0_0_12px_rgba(251,113,133,0.6)]',
    activeRow: 'bg-rose-500/[0.08]',
  },
  gathering: {
    panel: 'bg-gradient-to-br from-emerald-950/30 via-[#060f0b] to-[#08080b] border-emerald-500/25 shadow-[0_0_24px_rgba(16,185,129,0.08)]',
    headerText: 'text-emerald-300',
    topLine: 'from-transparent via-emerald-400/60 to-transparent',
    iconGlow: 'drop-shadow-[0_0_12px_rgba(52,211,153,0.65)]',
    activeRow: 'bg-emerald-500/[0.08]',
  },
  speedup: {
    panel: 'bg-gradient-to-br from-sky-950/35 via-[#060b12] to-[#08080b] border-sky-500/25 shadow-[0_0_24px_rgba(14,165,233,0.09)]',
    headerText: 'text-sky-300',
    topLine: 'from-transparent via-sky-400/60 to-transparent',
    iconGlow: 'drop-shadow-[0_0_12px_rgba(56,189,248,0.65)]',
    activeRow: 'bg-sky-500/[0.08]',
  },
};

const LUMINIO_CP_PRESETS = [
  { label: 'Desbloquear T11 (1 nodo)', cp: LUMINIO_CP_CURVES.t11[0] },
  { label: 'Rama Luminio hasta T11', cp: LUMINIO_T11_BRANCH_CP },
  { label: '1 Rama Luminio Completa', cp: LUMINIO_BRANCH_MAX_CP },
  { label: '3 Ramas Luminio (Máx)', cp: LUMINIO_ALL_BRANCHES_MAX_CP },
];

function formatCompact(n: number): string {
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(2)}B`;
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return n.toLocaleString();
}

function calcRulePoints(rule: EventPointRule, qty: number): number {
  if (!qty || qty <= 0) return 0;
  const unitSize = rule.unitSize || 1;
  return Math.floor((qty / unitSize) * rule.pointsPerUnit);
}

type SpeedupRarity = 'gray' | 'green' | 'blue' | 'purple' | 'gold';

const SPEEDUP_RARITY_STYLES: Record<
  SpeedupRarity,
  { card: string; badge: string; glow: string; input: string }
> = {
  gray: {
    card: 'bg-gradient-to-br from-slate-700/45 via-slate-900/75 to-[#090a0f] border-slate-500/40 hover:border-slate-400/70 focus-within:border-slate-300',
    badge: 'text-slate-300',
    glow: 'drop-shadow-[0_0_8px_rgba(148,163,184,0.45)]',
    input: 'text-slate-100 placeholder-slate-500',
  },
  green: {
    card: 'bg-gradient-to-br from-emerald-800/55 via-emerald-950/75 to-[#07100c] border-emerald-500/45 hover:border-emerald-400/80 focus-within:border-emerald-300',
    badge: 'text-emerald-300',
    glow: 'drop-shadow-[0_0_10px_rgba(16,185,129,0.55)]',
    input: 'text-emerald-50 placeholder-emerald-600/70',
  },
  blue: {
    card: 'bg-gradient-to-br from-blue-800/55 via-blue-950/75 to-[#070b14] border-blue-500/45 hover:border-blue-400/80 focus-within:border-blue-300',
    badge: 'text-blue-300',
    glow: 'drop-shadow-[0_0_10px_rgba(59,130,246,0.55)]',
    input: 'text-blue-50 placeholder-blue-500/60',
  },
  purple: {
    card: 'bg-gradient-to-br from-purple-800/55 via-purple-950/75 to-[#0e0714] border-purple-500/45 hover:border-purple-400/80 focus-within:border-purple-300',
    badge: 'text-purple-300',
    glow: 'drop-shadow-[0_0_10px_rgba(168,85,247,0.55)]',
    input: 'text-purple-50 placeholder-purple-500/60',
  },
  gold: {
    card: 'bg-gradient-to-br from-amber-700/55 via-amber-950/75 to-[#140e05] border-amber-500/50 hover:border-amber-400/85 focus-within:border-amber-300',
    badge: 'text-amber-300',
    glow: 'drop-shadow-[0_0_12px_rgba(245,158,11,0.65)]',
    input: 'text-amber-50 placeholder-amber-500/60',
  },
};

const SpeedupPillInput: React.FC<{
  label: string;
  value: number;
  onChange: (val: number) => void;
  isTroop: boolean;
  rarity: SpeedupRarity;
}> = ({ label, value, onChange, isTroop, rarity }) => {
  const [editing, setEditing] = useState(false);
  const iconSrc = isTroop ? '/recursos/Item_USB_02.webp' : '/recursos/Item_USB_06.webp';
  const style = SPEEDUP_RARITY_STYLES[rarity];

  if (editing) {
    return (
      <div
        className={`flex items-center gap-1.5 border rounded-lg px-2.5 py-2 transition-all ring-1 ring-white/25 ${style.card}`}
      >
        <span className={`font-mono text-[10px] font-bold shrink-0 ${style.badge}`}>{label}</span>
        <input
          type="number"
          min="0"
          autoFocus
          value={value || ''}
          onChange={(e) => onChange(Math.max(0, parseInt(e.target.value, 10) || 0))}
          onBlur={() => setEditing(false)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === 'Escape') {
              setEditing(false);
            }
          }}
          placeholder="0"
          className={`w-full min-w-0 bg-transparent text-right font-mono text-sm font-bold tabular-nums outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none ${style.input}`}
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setEditing(true)}
      title={`Editar aceleradores de ${label}`}
      className={`flex items-center justify-between gap-1.5 border rounded-lg px-2.5 py-2 cursor-pointer transition-all hover:brightness-125 active:scale-[0.98] min-w-0 ${style.card}`}
    >
      <div className="flex items-center gap-2 min-w-0">
        <img
          src={iconSrc}
          alt={label}
          className={`w-7 h-7 object-contain shrink-0 ${style.glow}`}
        />
        <span className={`font-mono text-xs font-bold shrink-0 ${style.badge}`}>{label}</span>
      </div>
      {value > 0 && (
        <span
          className={`font-mono text-xs font-bold tabular-nums truncate ${style.input}`}
          title={value.toLocaleString()}
        >
          {value.toLocaleString()}
        </span>
      )}
    </button>
  );
};

const EventPointsCalculator: React.FC = () => {
  const { i18n } = useTranslation();
  const { playHover, playClick } = useSound();
  const [searchParams] = useSearchParams();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const lang = useMemo(() => {
    const code = i18n.language?.slice(0, 2).toLowerCase();
    if (code === 'en' || code === 'ja') return code;
    return 'es';
  }, [i18n.language]);

  const [eventMode, setEventMode] = useState<'as' | 'svs'>(() =>
    searchParams.get('mode') === 'svs' ? 'svs' : 'as'
  );
  const [selectedDay, setSelectedDay] = useState<number | 'summary'>(() => {
    const rawDay = searchParams.get('day');
    if (rawDay === 'summary') return 'summary';
    const parsed = Number(rawDay);
    const maxDay = searchParams.get('mode') === 'svs' ? 5 : 7;
    if (Number.isInteger(parsed) && parsed >= 1 && parsed <= maxDay) return parsed;
    return 1;
  });
  const [isUploading, setIsUploading] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const modeParam = searchParams.get('mode');
    const dayParam = searchParams.get('day');
    if (modeParam === 'as' || modeParam === 'svs') {
      setEventMode(modeParam);
    }
    if (dayParam === 'summary') {
      setSelectedDay('summary');
    } else if (dayParam) {
      const parsed = Number(dayParam);
      const maxDay = (modeParam || eventMode) === 'svs' ? 5 : 7;
      if (Number.isInteger(parsed) && parsed >= 1 && parsed <= maxDay) {
        setSelectedDay(parsed);
      }
    }
  }, [searchParams]);

  // Asistente de CP (Poder de Combate: Construcciones + Investigaciones)
  const [showCpHelper, setShowCpHelper] = useState(false);
  const [cpHelperTab, setCpHelperTab] = useState<'build' | 'research'>('build');
  const [selBuildId, setSelBuildId] = useState<string>('mansion');
  const [selBuildFrom, setSelBuildFrom] = useState<number>(30);
  const [selBuildTo, setSelBuildTo] = useState<number>(35);
  const [cpSearch, setCpSearch] = useState('');
  const [cpTreeFilter, setCpTreeFilter] = useState<'ALL' | 'WAR' | 'DEVELOPMENT' | 'ECONOMY'>('ALL');

  // Estado persistente
  const [quantities, setQuantities] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved).quantities || {};
    } catch {
      // ignore
    }
    return {};
  });

  const [targetGoals, setTargetGoals] = useState<{ as: number; svs: number }>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.targetGoals && typeof parsed.targetGoals === 'object') {
          return {
            as: typeof parsed.targetGoals.as === 'number' ? parsed.targetGoals.as : 0,
            svs: typeof parsed.targetGoals.svs === 'number' ? parsed.targetGoals.svs : 0,
          };
        }
        if (typeof parsed.targetGoal === 'number') {
          return { as: parsed.targetGoal, svs: 0 };
        }
      }
    } catch {
      // ignore
    }
    return { as: 0, svs: 0 };
  });

  const targetGoal = targetGoals[eventMode];
  const setTargetGoal = (val: number) => {
    setTargetGoals((prev) => ({ ...prev, [eventMode]: Math.max(0, val) }));
  };

  const [queues, setQueues] = useState<QueueItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.queues) && parsed.queues.length > 0) return parsed.queues;
      }
    } catch {
      // ignore
    }
    return DEFAULT_QUEUES;
  });

  const [bag, setBag] = useState<SpeedupBag>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.bag) return { ...DEFAULT_BAG, ...parsed.bag };
      }
    } catch {
      // ignore
    }
    return DEFAULT_BAG;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ quantities, targetGoals, queues, bag }));
    } catch {
      // ignore
    }
  }, [quantities, targetGoals, queues, bag]);

  // Sincronizar en vivo si otra calculadora (Mansión, Luminio, Villanos, Héroes, Conversores) envía recursos
  useEffect(() => {
    const handleExternalSync = () => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed && typeof parsed.quantities === 'object' && parsed.quantities !== null) {
            setQuantities(parsed.quantities);
          }
        }
      } catch {
        // ignore
      }
    };
    window.addEventListener(EVENT_POINTS_SYNC_EVENT, handleExternalSync);
    return () => window.removeEventListener(EVENT_POINTS_SYNC_EVENT, handleExternalSync);
  }, []);

  // Simulador de tropas (Día 3 AS o SvS)
  const computeTroopSimulation = (pointsTable: Record<number, number>) => {
    const genSeconds =
      (bag.gen1m * 1 + bag.gen5m * 5 + bag.gen1h * 60 + bag.gen3h * 180 + bag.gen8h * 480) * 60;
    const trpSeconds = (bag.trp1m * 1 + bag.trp5m * 5 + bag.trp1h * 60) * 60;
    let remainingSeconds = genSeconds + trpSeconds;
    const initialSeconds = remainingSeconds;

    let totalPoints = 0;
    let totalTroops = 0;

    const queueResults = queues.map((q) => {
      const batchSec =
        q.batchTime.days * 86400 +
        q.batchTime.hours * 3600 +
        q.batchTime.minutes * 60 +
        q.batchTime.seconds;

      const ptsPerUnit =
        q.type === 'train'
          ? pointsTable[q.toLevel] || 0
          : Math.max(0, (pointsTable[q.toLevel] || 0) - (pointsTable[q.fromLevel] || 0));

      if (batchSec <= 0 || q.batchQty <= 0) {
        return { id: q.id, troops: 0, points: 0, secUsed: 0, ptsPerUnit };
      }

      const secPerUnit = batchSec / q.batchQty;
      let troopsProduced = 0;
      let secUsed = 0;

      if (remainingSeconds > 0) {
        const maxPossible = Math.floor(remainingSeconds / secPerUnit);
        troopsProduced = q.limit > 0 ? Math.min(maxPossible, q.limit) : maxPossible;
        secUsed = troopsProduced * secPerUnit;
        remainingSeconds = Math.max(0, remainingSeconds - secUsed);
      }

      const pointsEarned = troopsProduced * ptsPerUnit;
      totalPoints += pointsEarned;
      totalTroops += troopsProduced;

      return { id: q.id, troops: troopsProduced, points: pointsEarned, secUsed, ptsPerUnit };
    });

    return { totalPoints, totalTroops, initialSeconds, remainingSeconds, queueResults };
  };

  const asTroopSim = useMemo(() => computeTroopSimulation(AS_TROOP_POINTS_PER_UNIT), [queues, bag]);
  const svsTroopSim = useMemo(() => computeTroopSimulation(SVS_TROOP_POINTS_PER_UNIT), [queues, bag]);

  const activeDays = eventMode === 'as' ? ACE_SUMMIT_DAYS : SVS_PREP_DAYS;
  const activeTroopSim = eventMode === 'as' ? asTroopSim : svsTroopSim;
  const activeTroopTable = eventMode === 'as' ? AS_TROOP_POINTS_PER_UNIT : SVS_TROOP_POINTS_PER_UNIT;

  // Totales por día (soporta días que combinan reglas + simulador de tropas como SvS Día 4)
  const dayTotals = useMemo(() => {
    return activeDays.map((dayCfg) => {
      const rulesPts = dayCfg.rules.reduce(
        (sum, rule) => sum + calcRulePoints(rule, quantities[rule.id] || 0),
        0
      );
      const troopPts = dayCfg.hasTroopSimulator ? activeTroopSim.totalPoints : 0;
      return {
        day: dayCfg.day,
        title: lang === 'en' ? dayCfg.titleEn : lang === 'ja' ? dayCfg.titleJa : dayCfg.title,
        points: rulesPts + troopPts,
      };
    });
  }, [activeDays, quantities, activeTroopSim.totalPoints, lang]);

  const weeklyTotalPoints = useMemo(() => dayTotals.reduce((acc, d) => acc + d.points, 0), [dayTotals]);

  const activeDayConfig = useMemo(
    () => activeDays.find((d) => d.day === selectedDay) || activeDays[0],
    [activeDays, selectedDay]
  );

  const activeDayPoints = useMemo(() => {
    if (selectedDay === 'summary') return weeklyTotalPoints;
    return dayTotals.find((d) => d.day === selectedDay)?.points || 0;
  }, [selectedDay, dayTotals, weeklyTotalPoints]);

  // Agrupar reglas del día activo por categoría para una lectura ultra limpia
  const groupedRules = useMemo(() => {
    const groups: { category: EventPointRule['category']; items: EventPointRule[] }[] = [];
    activeDayConfig.rules.forEach((rule) => {
      let grp = groups.find((g) => g.category === rule.category);
      if (!grp) {
        grp = { category: rule.category, items: [] };
        groups.push(grp);
      }
      grp.items.push(rule);
    });
    return groups;
  }, [activeDayConfig]);

  // Detectar si el día activo tiene regla de CP de investigación o construcción (para inyectar CP en 1 clic)
  const researchCpRuleId = useMemo(
    () => activeDayConfig.rules.find((r) => r.id.includes('power_research'))?.id || null,
    [activeDayConfig]
  );
  const buildCpRuleId = useMemo(
    () => activeDayConfig.rules.find((r) => r.id.includes('power_build'))?.id || null,
    [activeDayConfig]
  );

  const selectedBuildCfg = BUILDING_CP_MAP[selBuildId] || BUILDING_CP_DATA[0];
  const buildingCpDeltaPreview = useMemo(
    () => getBuildingCpDelta(selectedBuildCfg.id, selBuildFrom, selBuildTo),
    [selectedBuildCfg.id, selBuildFrom, selBuildTo]
  );

  const filteredResearchCp = useMemo(() => {
    const q = cpSearch.trim().toLowerCase();
    return RESEARCH_TREES_DATA.filter((item) => {
      if (cpTreeFilter !== 'ALL' && item.tree !== cpTreeFilter) return false;
      if (q && !item.name.toLowerCase().includes(q)) return false;
      return item.cp > 0;
    }).slice(0, 18);
  }, [cpSearch, cpTreeFilter]);

  const setRuleQty = (ruleId: string, val: number) => {
    setQuantities((prev) => ({ ...prev, [ruleId]: Math.max(0, val) }));
  };

  const addRuleQty = (ruleId: string, delta: number) => {
    playClick();
    setQuantities((prev) => ({ ...prev, [ruleId]: Math.max(0, (prev[ruleId] || 0) + delta) }));
  };

  const handleSpeedupPartsChange = (ruleId: string, days: number, hours: number, mins: number) => {
    const totalMinutes = Math.max(0, days * 1440 + hours * 60 + mins);
    setRuleQty(ruleId, totalMinutes);
  };

  const resetActiveDay = () => {
    playClick();
    if (selectedDay === 'summary') {
      resetAllWeek();
      return;
    }
    const dayCfg = activeDays.find((d) => d.day === selectedDay);
    if (!dayCfg) return;
    if (dayCfg.hasTroopSimulator) {
      setBag(DEFAULT_BAG);
      setQueues(DEFAULT_QUEUES);
    }
    if (dayCfg.rules.length > 0) {
      setQuantities((prev) => {
        const next = { ...prev };
        dayCfg.rules.forEach((r) => delete next[r.id]);
        return next;
      });
    }
  };

  const resetAllWeek = () => {
    playClick();
    setQuantities((prev) => {
      const next = { ...prev };
      activeDays.forEach((d) => d.rules.forEach((r) => delete next[r.id]));
      return next;
    });
    setBag(DEFAULT_BAG);
    setQueues(DEFAULT_QUEUES);
    setTargetGoal(0);
  };

  const handleCopySummary = () => {
    playClick();
    const header =
      eventMode === 'as'
        ? `🏆 CUMBRE DE ASES (AS 7 DÍAS) — PLAN DE PUNTOS (resudb.com)`
        : `⚔️ SvS · PREPARACIÓN (5 DÍAS) — PLAN DE PUNTOS (resudb.com)`;
    const totalLabel = eventMode === 'as' ? 'TOTAL 7 DÍAS' : 'TOTAL 5 DÍAS PREP.';
    const lines = [
      header,
      `━━━━━━━━━━━━━━━━━━━━`,
      ...dayTotals.map((d) => `• Día ${d.day} (${d.title}): ${d.points.toLocaleString()} pts`),
      `━━━━━━━━━━━━━━━━━━━━`,
      `🔥 ${totalLabel}: ${weeklyTotalPoints.toLocaleString()} pts`,
    ];
    if (targetGoal > 0) {
      const diff = weeklyTotalPoints - targetGoal;
      lines.push(
        diff >= 0
          ? `✅ Meta (${targetGoal.toLocaleString()}): Superada por +${diff.toLocaleString()} pts`
          : `⚠️ Meta (${targetGoal.toLocaleString()}): Faltan ${Math.abs(diff).toLocaleString()} pts`
      );
    }
    navigator.clipboard.writeText(lines.join('\n')).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    });
  };

  const handleScreenshotUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64data = reader.result as string;
        try {
          const json = await analyzeScreenshot(base64data, file.type);
          setBag((prev) => ({
            gen1m: json.general?.['1m'] ?? prev.gen1m,
            gen5m: json.general?.['5m'] ?? prev.gen5m,
            gen1h: json.general?.['1h'] ?? prev.gen1h,
            gen3h: json.general?.['3h'] ?? prev.gen3h,
            gen8h: json.general?.['8h'] ?? prev.gen8h,
            trp1m: json.training?.['1m'] ?? prev.trp1m,
            trp5m: json.training?.['5m'] ?? prev.trp5m,
            trp1h: json.training?.['1h'] ?? prev.trp1h,
          }));
        } catch (err) {
          console.error('OCR Error:', err);
        } finally {
          setIsUploading(false);
        }
      };
      reader.readAsDataURL(file);
    } catch {
      setIsUploading(false);
    }
  };

  const updateQueue = (id: string, field: keyof QueueItem, value: any) => {
    setQueues((q) => q.map((item) => (item.id === id ? { ...item, [field]: value } : item)));
  };

  const updateQueueTime = (id: string, timeObj: QueueItem['batchTime']) => {
    setQueues((q) => q.map((item) => (item.id === id ? { ...item, batchTime: timeObj } : item)));
  };

  const addQueue = () => {
    playClick();
    const last = queues[queues.length - 1];
    setQueues((prev) => [
      ...prev,
      last
        ? { ...last, id: uuidv4(), batchTime: { ...last.batchTime } }
        : { ...DEFAULT_QUEUES[0], id: uuidv4() },
    ]);
  };

  const removeQueue = (id: string) => {
    if (queues.length > 1) {
      playClick();
      setQueues((prev) => prev.filter((q) => q.id !== id));
    }
  };

  const goalPct = targetGoal > 0 ? Math.min(100, Math.round((weeklyTotalPoints / targetGoal) * 100)) : 0;

  const renderTroopSimulator = (
    sim: ReturnType<typeof computeTroopSimulation>,
    pointsTable: Record<number, number>,
    modeLabel: string
  ) => (
    <div className="space-y-5">
      {/* Mochila de Aceleradores + OCR */}
      <div className="rounded-xl bg-[#0a0a0e] border border-white/[0.08] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h4 className="font-inter text-sm font-semibold text-white flex items-center gap-2">
              <Clock size={16} className="text-neon-red" />
              <span>Aceleradores en Mochila</span>
            </h4>
            <p className="font-mono text-[11px] text-gray-400 mt-0.5">
              Disponible: <span className="text-white">{(sim.initialSeconds / 3600).toFixed(1)}h</span> · Usado:{' '}
              <span className="text-emerald-400">{((sim.initialSeconds - sim.remainingSeconds) / 3600).toFixed(1)}h</span>
            </p>
          </div>
          <div>
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleScreenshotUpload} className="hidden" />
            <button
              type="button"
              disabled={isUploading}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-blood-red/90 hover:bg-neon-red disabled:opacity-50 text-white font-mono text-xs uppercase tracking-wider cursor-pointer transition-colors"
            >
              {isUploading ? <Loader2 size={14} className="animate-spin" /> : <UploadCloud size={14} />}
              <span>{isUploading ? 'Escaneando...' : 'Escanear OCR'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
          {/* Aceleradores Generales */}
          <div className="lg:col-span-7 space-y-2">
            <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-amber-300/80">
              Aceleradores Generales
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              <SpeedupPillInput label="1m" rarity="gray" value={bag.gen1m} onChange={(v) => setBag((b) => ({ ...b, gen1m: v }))} isTroop={false} />
              <SpeedupPillInput label="5m" rarity="green" value={bag.gen5m} onChange={(v) => setBag((b) => ({ ...b, gen5m: v }))} isTroop={false} />
              <SpeedupPillInput label="1h" rarity="blue" value={bag.gen1h} onChange={(v) => setBag((b) => ({ ...b, gen1h: v }))} isTroop={false} />
              <SpeedupPillInput label="3h" rarity="purple" value={bag.gen3h} onChange={(v) => setBag((b) => ({ ...b, gen3h: v }))} isTroop={false} />
              <SpeedupPillInput label="8h" rarity="gold" value={bag.gen8h} onChange={(v) => setBag((b) => ({ ...b, gen8h: v }))} isTroop={false} />
            </div>
          </div>

          {/* Aceleradores de Entrenamiento */}
          <div className="lg:col-span-5 space-y-2">
            <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-rose-300/80">
              Aceleradores de Entrenamiento
            </span>
            <div className="grid grid-cols-3 gap-2">
              <SpeedupPillInput label="1m" rarity="gray" value={bag.trp1m} onChange={(v) => setBag((b) => ({ ...b, trp1m: v }))} isTroop={true} />
              <SpeedupPillInput label="5m" rarity="green" value={bag.trp5m} onChange={(v) => setBag((b) => ({ ...b, trp5m: v }))} isTroop={true} />
              <SpeedupPillInput label="1h" rarity="blue" value={bag.trp1h} onChange={(v) => setBag((b) => ({ ...b, trp1h: v }))} isTroop={true} />
            </div>
          </div>
        </div>
      </div>

      {/* Colas de Entrenamiento / Ascenso */}
      <div className="rounded-xl bg-[#0a0a0e] border border-white/[0.08] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h4 className="font-inter text-sm font-semibold text-white">
              Colas de Entrenamiento / Ascenso ({modeLabel})
            </h4>
            <p className="font-mono text-[11px] text-gray-500">
              T8={pointsTable[8]} · T9={pointsTable[9]} · T10={pointsTable[10]} · T11={pointsTable[11]} pts/unidad
            </p>
          </div>
          <button
            type="button"
            onClick={addQueue}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-white font-mono text-xs cursor-pointer transition-colors"
          >
            <Plus size={14} /> Añadir Cola
          </button>
        </div>

        <div className="divide-y divide-white/[0.06]">
          {queues.map((q, idx) => {
            const qRes = sim.queueResults.find((r) => r.id === q.id);
            return (
              <div key={q.id} className="py-4 first:pt-1 last:pb-0 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-gray-500">#{idx + 1}</span>
                    <div className="inline-flex rounded-lg bg-black/70 border border-white/[0.08] p-0.5">
                      <button
                        type="button"
                        onClick={() => updateQueue(q.id, 'type', 'train')}
                        className={`px-2.5 py-1 rounded-md font-mono text-[10px] uppercase cursor-pointer transition-colors ${
                          q.type === 'train' ? 'bg-blood-red text-white' : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        Entrenar
                      </button>
                      <button
                        type="button"
                        onClick={() => updateQueue(q.id, 'type', 'upgrade')}
                        className={`px-2.5 py-1 rounded-md font-mono text-[10px] uppercase cursor-pointer transition-colors ${
                          q.type === 'upgrade' ? 'bg-amber-600 text-white' : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        Ascender
                      </button>
                    </div>
                    <span className="font-mono text-[11px] text-amber-400">+{qRes?.ptsPerUnit || 0} pts/ud</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-emerald-400 font-semibold">
                      +{(qRes?.points || 0).toLocaleString()} pts ({(qRes?.troops || 0).toLocaleString()} uds)
                    </span>
                    {queues.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeQueue(q.id)}
                        className="text-gray-500 hover:text-neon-red p-1 cursor-pointer"
                        title="Eliminar cola"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-2.5">
                  {q.type === 'upgrade' && (
                    <div>
                      <label className="block font-mono text-[10px] text-gray-500 mb-1">Desde</label>
                      <select
                        value={q.fromLevel}
                        onChange={(e) => updateQueue(q.id, 'fromLevel', Number(e.target.value))}
                        className="w-full rounded-lg bg-black/70 border border-white/[0.1] text-white font-mono text-xs px-2.5 py-2 outline-none focus:border-neon-red"
                      >
                        {Object.keys(pointsTable).map((lvl) => (
                          <option key={lvl} value={lvl}>
                            T{lvl} ({pointsTable[Number(lvl)]})
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div>
                    <label className="block font-mono text-[10px] text-gray-500 mb-1">
                      {q.type === 'upgrade' ? 'Hasta' : 'Categoría'}
                    </label>
                    <select
                      value={q.toLevel}
                      onChange={(e) => updateQueue(q.id, 'toLevel', Number(e.target.value))}
                      className="w-full rounded-lg bg-black/70 border border-white/[0.1] text-white font-mono text-xs px-2.5 py-2 outline-none focus:border-neon-red"
                    >
                      {Object.keys(pointsTable).map((lvl) => (
                        <option key={lvl} value={lvl}>
                          T{lvl} ({pointsTable[Number(lvl)]})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] text-gray-500 mb-1">Tropas / Lote</label>
                    <input
                      type="number"
                      min="1"
                      value={q.batchQty || ''}
                      onChange={(e) => updateQueue(q.id, 'batchQty', Math.max(0, Number(e.target.value)))}
                      className="w-full rounded-lg bg-black/70 border border-white/[0.1] text-white font-mono text-xs px-2.5 py-2 outline-none focus:border-neon-red"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] text-gray-500 mb-1">Tiempo (h / m)</label>
                    <div className="grid grid-cols-2 gap-1.5">
                      <input
                        type="number"
                        min="0"
                        value={q.batchTime.hours || ''}
                        onChange={(e) =>
                          updateQueueTime(q.id, { ...q.batchTime, hours: Math.max(0, Number(e.target.value)) })
                        }
                        placeholder="h"
                        className="w-full rounded-lg bg-black/70 border border-white/[0.1] text-white font-mono text-xs px-2 py-2 outline-none focus:border-neon-red"
                      />
                      <input
                        type="number"
                        min="0"
                        value={q.batchTime.minutes || ''}
                        onChange={(e) =>
                          updateQueueTime(q.id, { ...q.batchTime, minutes: Math.max(0, Number(e.target.value)) })
                        }
                        placeholder="m"
                        className="w-full rounded-lg bg-black/70 border border-white/[0.1] text-white font-mono text-xs px-2 py-2 outline-none focus:border-neon-red"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[10px] text-gray-500 mb-1">Límite (0=∞)</label>
                    <input
                      type="number"
                      min="0"
                      value={q.limit || ''}
                      onChange={(e) => updateQueue(q.id, 'limit', Math.max(0, Number(e.target.value)))}
                      className="w-full rounded-lg bg-black/70 border border-white/[0.1] text-white font-mono text-xs px-2.5 py-2 outline-none focus:border-neon-red"
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-20 space-y-5">
      {/* 1. CABECERA LIMPIA + SELECTOR DE EVENTO */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
        <div>
          <div className={`flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest mb-1 ${eventMode === 'as' ? 'text-neon-red' : 'text-amber-400'}`}>
            {eventMode === 'as' ? <Trophy size={14} /> : <Swords size={14} />}
            <span>Planificador Oficial de Eventos</span>
          </div>
          <h2 className="font-bebas text-3xl sm:text-4xl text-white tracking-wider leading-none">
            {eventMode === 'as' ? 'Cumbre de Ases (AS · 7 Días)' : 'SvS · Preparación (5 Días)'}
          </h2>
        </div>

        <div className="relative isolate inline-flex rounded-xl bg-[#0a0a0e] border border-white/[0.1] p-1 self-start sm:self-auto shadow-inner">
          <button
            type="button"
            onClick={() => {
              playClick();
              setEventMode('as');
            }}
            className={`relative px-4 py-2 rounded-lg font-mono text-xs uppercase tracking-wider cursor-pointer transition-colors ${
              eventMode === 'as' ? 'text-white font-bold' : 'text-gray-400 hover:text-white'
            }`}
          >
            {eventMode === 'as' && (
              <motion.span
                layoutId="event-mode-pill"
                transition={TACTICAL_SPRING}
                className="absolute inset-0 rounded-lg bg-blood-red border border-red-400/50 shadow-[0_0_16px_rgba(220,38,38,0.45)] z-0"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              {eventMode === 'as' && <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />}
              AS · 7 Días
            </span>
          </button>
          <button
            type="button"
            onClick={() => {
              playClick();
              setEventMode('svs');
              if (typeof selectedDay === 'number' && selectedDay > SVS_PREP_DAYS.length) {
                setSelectedDay(1);
              }
            }}
            className={`relative px-4 py-2 rounded-lg font-mono text-xs uppercase tracking-wider cursor-pointer transition-colors ${
              eventMode === 'svs' ? 'text-white font-bold' : 'text-gray-400 hover:text-white'
            }`}
          >
            {eventMode === 'svs' && (
              <motion.span
                layoutId="event-mode-pill"
                transition={TACTICAL_SPRING}
                className="absolute inset-0 rounded-lg bg-amber-600 border border-amber-300/60 shadow-[0_0_16px_rgba(245,158,11,0.45)] z-0"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-1.5">
              {eventMode === 'svs' && <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />}
              SvS · 5 Días
            </span>
          </button>
        </div>
      </div>

      {/* 2. BARRA EJECUTIVA UNIFICADA CON LUZ AMBIENTAL */}
      <div
        className={`relative overflow-hidden rounded-2xl border p-4 sm:p-5 space-y-4 ${
          eventMode === 'as'
            ? 'bg-gradient-to-br from-[#17080a] via-[#0c0a0f] to-[#07070a] border-blood-red/30 shadow-[0_0_35px_rgba(220,38,38,0.14)]'
            : 'bg-gradient-to-br from-[#171006] via-[#0c0a0f] to-[#07070a] border-amber-500/35 shadow-[0_0_35px_rgba(245,158,11,0.14)]'
        }`}
      >
        <div
          className={`pointer-events-none absolute -top-20 -left-20 w-64 h-64 rounded-full blur-3xl ${
            eventMode === 'as' ? 'bg-blood-red/15' : 'bg-amber-500/15'
          }`}
        />
        <div className="pointer-events-none absolute -bottom-24 -right-16 w-64 h-64 rounded-full bg-amber-500/10 blur-3xl" />
        <div
          className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent ${
            eventMode === 'as' ? 'via-neon-red/60' : 'via-amber-400/70'
          }`}
        />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <div>
              <div className="font-mono text-[10px] text-gray-500 uppercase tracking-widest">
                {eventMode === 'as' ? 'Total 7 Días' : 'Total 5 Días (Prep.)'}
              </div>
              <div className="font-bebas text-4xl sm:text-5xl text-white tracking-wide leading-none tabular-nums">
                {weeklyTotalPoints.toLocaleString()}
                <span className="font-mono text-xs text-gray-500 ml-1.5">pts</span>
              </div>
            </div>

            {selectedDay !== 'summary' && (
              <div className="pl-5 border-l border-white/[0.08]">
                <div className="font-mono text-[10px] text-gray-500 uppercase tracking-widest">
                  Día {selectedDay}
                </div>
                <div className="font-bebas text-3xl text-emerald-400 tracking-wide leading-none tabular-nums">
                  +{activeDayPoints.toLocaleString()}
                </div>
              </div>
            )}
          </div>

          {/* Meta + Botones */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 bg-black/70 border border-white/[0.08] rounded-lg px-3 py-1.5">
              <Target size={14} className="text-amber-400 shrink-0" />
              <input
                type="number"
                min="0"
                step="100000"
                value={targetGoal || ''}
                onChange={(e) => setTargetGoal(Math.max(0, Number(e.target.value)))}
                placeholder="Meta pts..."
                className="w-28 bg-transparent font-mono text-xs text-amber-300 placeholder:text-gray-600 outline-none text-right"
              />
            </div>

            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] text-gray-200 font-mono text-[11px] cursor-pointer transition-colors"
              title={eventMode === 'as' ? 'Copiar plan 7 días' : 'Copiar plan 5 días SvS'}
            >
              {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              <span className="hidden sm:inline">{copied ? 'Copiado' : 'Copiar'}</span>
            </button>

            <button
              type="button"
              onClick={resetActiveDay}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-black/60 hover:bg-white/[0.06] border border-white/[0.08] text-gray-400 hover:text-white font-mono text-[11px] cursor-pointer transition-colors"
              title="Limpiar día actual"
            >
              <RotateCcw size={13} />
              <span className="hidden sm:inline">Limpiar</span>
            </button>

            {weeklyTotalPoints > 0 && (
              <button
                type="button"
                onClick={resetAllWeek}
                className="px-2.5 py-2 rounded-lg text-gray-500 hover:text-red-400 font-mono text-[11px] cursor-pointer transition-colors"
                title={eventMode === 'as' ? 'Reiniciar los 7 días' : 'Reiniciar los 5 días'}
              >
                {eventMode === 'as' ? 'Reset 7D' : 'Reset 5D'}
              </button>
            )}
          </div>
        </div>

        {/* Barra de Meta (solo si el usuario puso una meta) */}
        {targetGoal > 0 && (
          <div className="pt-2 border-t border-white/[0.06] space-y-1.5">
            <div className="flex justify-between font-mono text-[11px]">
              <span className="text-gray-400">
                {eventMode === 'as' ? `Meta semanal (${goalPct}%)` : `Meta SvS Prep. (${goalPct}%)`}
              </span>
              {weeklyTotalPoints >= targetGoal ? (
                <span className="text-emerald-400 font-semibold">
                  ✓ Superada (+{(weeklyTotalPoints - targetGoal).toLocaleString()} pts)
                </span>
              ) : (
                <span className="text-amber-300">
                  Faltan {(targetGoal - weeklyTotalPoints).toLocaleString()} pts
                </span>
              )}
            </div>
            <div className="w-full h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
              <div
                style={{ transform: `scaleX(${goalPct / 100})` }}
                className={`h-full w-full origin-left transition-transform duration-300 ${
                  weeklyTotalPoints >= targetGoal ? 'bg-emerald-500' : 'bg-gradient-to-r from-blood-red to-amber-400'
                }`}
              />
            </div>
          </div>
        )}
      </div>

      {/* 3. PESTAÑAS HORIZONTALES DE DÍAS + RESUMEN */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {activeDays.map((d) => {
          const isActive = selectedDay === d.day;
          const pts = dayTotals.find((dt) => dt.day === d.day)?.points || 0;
          return (
            <button
              key={d.id}
              type="button"
              onMouseEnter={playHover}
              onClick={() => {
                playClick();
                setSelectedDay(d.day);
              }}
              className={`relative shrink-0 px-3.5 py-2 rounded-xl font-mono text-xs transition-colors cursor-pointer flex items-center gap-2 border ${
                isActive
                  ? eventMode === 'as'
                    ? 'text-white border-blood-red/70 bg-blood-red/15 font-semibold'
                    : 'text-white border-amber-500/70 bg-amber-500/15 font-semibold'
                  : 'text-gray-400 border-white/[0.07] bg-[#0a0a0e] hover:text-white hover:border-white/20'
              }`}
            >
              <span>Día {d.day}</span>
              {pts > 0 && (
                <span className="px-1.5 py-0.5 rounded-md bg-emerald-500/15 text-emerald-400 text-[10px] font-bold">
                  {formatCompact(pts)}
                </span>
              )}
            </button>
          );
        })}

        <button
          type="button"
          onMouseEnter={playHover}
          onClick={() => {
            playClick();
            setSelectedDay('summary');
          }}
          className={`relative shrink-0 px-3.5 py-2 rounded-xl font-mono text-xs transition-colors cursor-pointer flex items-center gap-1.5 border ${
            selectedDay === 'summary'
              ? 'text-amber-300 border-amber-500/60 bg-amber-500/15 font-semibold'
              : 'text-gray-400 border-white/[0.07] bg-[#0a0a0e] hover:text-white hover:border-white/20'
          }`}
        >
          <BarChart3 size={13} />
          <span>Resumen</span>
        </button>
      </div>

      {/* 4. PANEL ACTIVO */}
      <AnimatePresence mode="wait">
        {selectedDay === 'summary' ? (
          <motion.div
            key={`${eventMode}-summary`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: TACTICAL_EASE }}
                className="rounded-2xl bg-[#0a0a0e] border border-white/[0.08] divide-y divide-white/[0.06] overflow-hidden"
              >
                {dayTotals.map((d) => {
                  const share = weeklyTotalPoints > 0 ? Math.round((d.points / weeklyTotalPoints) * 100) : 0;
                  return (
                    <div
                      key={d.day}
                      onClick={() => setSelectedDay(d.day)}
                      className="p-4 hover:bg-white/[0.02] transition-colors cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="font-mono text-[11px] px-2 py-0.5 rounded-md bg-white/[0.05] text-gray-300 shrink-0">
                          D{d.day}
                        </span>
                        <span className="font-inter text-sm font-medium text-white truncate">{d.title}</span>
                      </div>
                      <div className="flex items-center gap-4 shrink-0">
                        <div className="w-28 h-1.5 rounded-full bg-white/[0.06] overflow-hidden hidden sm:block">
                          <div
                            style={{ transform: `scaleX(${share / 100})` }}
                            className="h-full w-full bg-gradient-to-r from-blood-red to-amber-400 origin-left"
                          />
                        </div>
                        <span className="font-mono text-sm font-semibold text-white tabular-nums w-28 text-right">
                          {d.points.toLocaleString()}
                        </span>
                        <span className="font-mono text-[11px] text-gray-500 w-9 text-right">{share}%</span>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                key={`${eventMode}-day-${activeDayConfig.day}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: TACTICAL_EASE }}
                className="space-y-4"
              >
                {/* Título del día + Nota compacta */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
                  <div>
                    <h3 className="font-bebas text-2xl sm:text-3xl text-white tracking-wide leading-tight">
                      Día {activeDayConfig.day}:{' '}
                      {lang === 'en'
                        ? activeDayConfig.titleEn
                        : lang === 'ja'
                        ? activeDayConfig.titleJa
                        : activeDayConfig.title}
                    </h3>
                    <p className="font-inter text-xs text-gray-400 flex items-center gap-1.5 mt-0.5">
                      <Info size={13} className="text-amber-400 shrink-0" />
                      <span>
                        {lang === 'en'
                          ? activeDayConfig.tipEn
                          : lang === 'ja'
                          ? activeDayConfig.tipJa
                          : activeDayConfig.tip}
                      </span>
                    </p>
                  </div>

                  {/* Botón del Asistente de CP si el día incluye CP */}
                  {(researchCpRuleId || buildCpRuleId) && (
                    <button
                      type="button"
                      onClick={() => {
                        playClick();
                        if (!buildCpRuleId && researchCpRuleId) setCpHelperTab('research');
                        setShowCpHelper((v) => !v);
                      }}
                      className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border font-mono text-xs cursor-pointer transition-colors ${
                        showCpHelper
                          ? 'bg-cyan-500/15 border-cyan-400/60 text-cyan-200'
                          : 'bg-[#0a0a0e] border-white/[0.1] hover:border-cyan-400/50 text-cyan-300'
                      }`}
                    >
                      <Sparkles size={14} />
                      <span>¿Cuánto CP da mi mejora?</span>
                      {showCpHelper ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>
                  )}
                </div>

                {/* ASISTENTE DE PODER (CP) EXPANDIBLE (Construcciones 17 Edificios + Investigaciones Base 723 + Luminio CP) */}
                <AnimatePresence>
                  {showCpHelper && (researchCpRuleId || buildCpRuleId) && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="rounded-2xl bg-[#070b10] border border-cyan-500/30 p-4 sm:p-5 space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div>
                            <h4 className="font-inter text-sm font-semibold text-white flex items-center gap-2">
                              <Sparkles size={15} className="text-cyan-400" />
                              <span>Asistente de Poder de Combate (CP Real del Juego)</span>
                            </h4>
                            <p className="font-inter text-xs text-gray-400 mt-0.5">
                              Calcula el CP exacto de cualquier edificio (Nv. 1–30 y P1–P10) o investigación y súmalo al Día {activeDayConfig.day} (×10 pts por CP).
                            </p>
                          </div>

                          {/* Selector Construcciones vs Investigaciones */}
                          {buildCpRuleId && researchCpRuleId && (
                            <div className="inline-flex rounded-lg bg-black/70 border border-white/[0.1] p-0.5 self-start shrink-0">
                              <button
                                type="button"
                                onClick={() => setCpHelperTab('build')}
                                className={`px-3 py-1.5 rounded-md font-mono text-[11px] cursor-pointer transition-colors ${
                                  cpHelperTab === 'build'
                                    ? 'bg-amber-500 text-black font-bold'
                                    : 'text-gray-400 hover:text-amber-300'
                                }`}
                              >
                                Construcciones
                              </button>
                              <button
                                type="button"
                                onClick={() => setCpHelperTab('research')}
                                className={`px-3 py-1.5 rounded-md font-mono text-[11px] cursor-pointer transition-colors ${
                                  cpHelperTab === 'research'
                                    ? 'bg-cyan-500 text-black font-bold'
                                    : 'text-gray-400 hover:text-cyan-300'
                                }`}
                              >
                                Investigaciones
                              </button>
                            </div>
                          )}
                        </div>

                        {buildCpRuleId && (cpHelperTab === 'build' || !researchCpRuleId) ? (
                          <div className="space-y-3 rounded-xl bg-black/50 border border-amber-500/25 p-3.5 sm:p-4">
                            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                              <div className="sm:col-span-5">
                                <label className="block font-mono text-[10px] uppercase tracking-wider text-amber-300/90 mb-1">
                                  Edificio (17 oficiales)
                                </label>
                                <select
                                  value={selectedBuildCfg.id}
                                  onChange={(e) => {
                                    const nextId = e.target.value;
                                    const nextCfg = BUILDING_CP_MAP[nextId] || BUILDING_CP_DATA[0];
                                    setSelBuildId(nextId);
                                    const defaultFrom = nextCfg.isLuminioLab ? 1 : Math.min(29, nextCfg.maxLevel - 1);
                                    const defaultTo = nextCfg.isLuminioLab ? Math.min(6, nextCfg.maxLevel) : Math.min(30, nextCfg.maxLevel);
                                    setSelBuildFrom(defaultFrom);
                                    setSelBuildTo(defaultTo);
                                  }}
                                  className="w-full rounded-lg bg-[#0c0d12] border border-white/[0.12] px-3 py-2 font-mono text-xs text-white outline-none focus:border-amber-400"
                                >
                                  {BUILDING_CP_DATA.map((b) => (
                                    <option key={b.id} value={b.id}>
                                      {lang === 'en' ? b.nameEn : lang === 'ja' ? b.nameJa : b.nameEs}
                                    </option>
                                  ))}
                                </select>
                              </div>

                              <div className="sm:col-span-3">
                                <label className="block font-mono text-[10px] uppercase tracking-wider text-gray-400 mb-1">
                                  Nivel Actual
                                </label>
                                <select
                                  value={selBuildFrom}
                                  onChange={(e) => {
                                    const val = parseInt(e.target.value, 10);
                                    setSelBuildFrom(val);
                                    if (selBuildTo <= val) {
                                      setSelBuildTo(Math.min(selectedBuildCfg.maxLevel, val + 1));
                                    }
                                  }}
                                  className="w-full rounded-lg bg-[#0c0d12] border border-white/[0.12] px-3 py-2 font-mono text-xs text-white outline-none focus:border-amber-400"
                                >
                                  {Array.from({ length: selectedBuildCfg.maxLevel }, (_, idx) => idx).map((lvl) => (
                                    <option key={lvl} value={lvl}>
                                      {lvl === 0 ? 'Sin construir (0)' : formatBuildingRawLevel(selectedBuildCfg, lvl)}
                                    </option>
                                  ))}
                                </select>
                              </div>

                              <div className="sm:col-span-4">
                                <label className="block font-mono text-[10px] uppercase tracking-wider text-gray-400 mb-1">
                                  Nivel Objetivo
                                </label>
                                <select
                                  value={selBuildTo}
                                  onChange={(e) => setSelBuildTo(parseInt(e.target.value, 10))}
                                  className="w-full rounded-lg bg-[#0c0d12] border border-white/[0.12] px-3 py-2 font-mono text-xs text-white outline-none focus:border-amber-400"
                                >
                                  {Array.from(
                                    { length: Math.max(0, selectedBuildCfg.maxLevel - selBuildFrom) },
                                    (_, idx) => selBuildFrom + idx + 1
                                  ).map((lvl) => (
                                    <option key={lvl} value={lvl}>
                                      {formatBuildingRawLevel(selectedBuildCfg, lvl)}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </div>

                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-white/[0.06]">
                              <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                                <span className="text-gray-400">
                                  CP Ganado:{' '}
                                  <strong className="text-amber-300 text-sm">
                                    +{buildingCpDeltaPreview.toLocaleString()} CP
                                  </strong>
                                </span>
                                <span className="text-gray-600">·</span>
                                <span className="text-emerald-400 font-bold">
                                  +{(buildingCpDeltaPreview * 10).toLocaleString()} pts evento
                                </span>
                              </div>
                              <button
                                type="button"
                                disabled={buildingCpDeltaPreview <= 0}
                                onClick={() => addRuleQty(buildCpRuleId, buildingCpDeltaPreview)}
                                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-black font-mono text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors"
                              >
                                <Plus size={14} />
                                <span>Sumar a Construcciones</span>
                              </button>
                            </div>
                          </div>
                        ) : researchCpRuleId ? (
                          <>
                            <div className="flex justify-end">
                              <Link
                                to="/herramientas?tab=luminio"
                                className="shrink-0 inline-flex items-center gap-1 font-mono text-[11px] text-cyan-300 hover:text-white"
                              >
                                <span>Abrir Árbol Luminio</span>
                                <ArrowUpRight size={13} />
                              </Link>
                            </div>

                            {/* Presets rápidos de CP de Luminio */}
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                              {LUMINIO_CP_PRESETS.map((preset) => (
                                <button
                                  key={preset.label}
                                  type="button"
                                  onClick={() => addRuleQty(researchCpRuleId, preset.cp)}
                                  className="p-2.5 rounded-xl bg-black/60 hover:bg-cyan-500/10 border border-white/[0.08] hover:border-cyan-400/50 text-left transition-colors cursor-pointer"
                                >
                                  <div className="font-inter text-[11px] text-gray-300 leading-tight">{preset.label}</div>
                                  <div className="font-mono text-xs text-cyan-300 font-bold mt-1">
                                    +{preset.cp.toLocaleString()} CP
                                  </div>
                                  <div className="font-mono text-[10px] text-emerald-400">
                                    = +{(preset.cp * 10).toLocaleString()} pts
                                  </div>
                                </button>
                              ))}
                            </div>

                            {/* Buscador de las 723 Investigaciones Base */}
                            <div className="space-y-2.5">
                              <div className="flex flex-col sm:flex-row gap-2">
                                <div className="relative flex-1">
                                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                                  <input
                                    type="text"
                                    value={cpSearch}
                                    onChange={(e) => setCpSearch(e.target.value)}
                                    placeholder="Buscar en las 723 investigaciones (ej. Assault, Medical, Gather)..."
                                    className="w-full rounded-lg bg-black/70 border border-white/[0.1] pl-9 pr-3 py-2 font-mono text-xs text-white outline-none focus:border-cyan-400"
                                  />
                                </div>
                                <div className="inline-flex rounded-lg bg-black/70 border border-white/[0.08] p-0.5 self-start">
                                  {(['ALL', 'WAR', 'DEVELOPMENT', 'ECONOMY'] as const).map((tr) => (
                                    <button
                                      key={tr}
                                      type="button"
                                      onClick={() => setCpTreeFilter(tr)}
                                      className={`px-2.5 py-1.5 rounded-md font-mono text-[10px] cursor-pointer ${
                                        cpTreeFilter === tr ? 'bg-cyan-600 text-white' : 'text-gray-400 hover:text-white'
                                      }`}
                                    >
                                      {tr}
                                    </button>
                                  ))}
                                </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5 max-h-48 overflow-y-auto pr-1">
                            {filteredResearchCp.map((tech) => (
                              <button
                                key={`${tech.tree}-${tech.name}`}
                                type="button"
                                onClick={() => addRuleQty(researchCpRuleId, tech.cp)}
                                className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-black/50 hover:bg-cyan-500/10 border border-white/[0.06] hover:border-cyan-400/40 text-left cursor-pointer transition-colors"
                              >
                                <div className="min-w-0">
                                  <div className="font-inter text-xs text-gray-200 truncate">{tech.name}</div>
                                  <div className="font-mono text-[9px] text-gray-500">{tech.tree}</div>
                                </div>
                                <div className="text-right shrink-0">
                                  <div className="font-mono text-[11px] text-cyan-300 font-semibold">
                                    +{tech.cp.toLocaleString()} CP
                                  </div>
                                  <div className="font-mono text-[9px] text-emerald-400">
                                    +{(tech.cp * 10).toLocaleString()} pts
                                  </div>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>

                            <div className="pt-2 border-t border-white/[0.06] font-inter text-[11px] text-gray-400">
                              💡 <strong>Laboratorio Normal (Tierra Rara):</strong> Estas 723 investigaciones consumen <em>Tierra Rara</em> y otorgan menos CP por nivel que Luminio, pero aquí puedes buscarlas y sumarlas en 1 clic sin necesitar otra calculadora.
                            </div>
                          </>
                        ) : null}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Contenido Principal: Reglas Agrupadas y/o Simulador de Tropas (SvS Día 4 combina ambos) */}
                <div className="space-y-5">
                  {groupedRules.length > 0 && (
                    <div className="space-y-4">
                      {groupedRules.map((group) => {
                        const groupTitle =
                          lang === 'en'
                            ? CATEGORY_LABELS[group.category].en
                            : lang === 'ja'
                            ? CATEGORY_LABELS[group.category].ja
                            : CATEGORY_LABELS[group.category].es;
                        const catStyle = CATEGORY_STYLES[group.category];

                        return (
                          <div
                            key={group.category}
                            className={`relative rounded-2xl border overflow-hidden ${catStyle.panel}`}
                          >
                            <div className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r ${catStyle.topLine}`} />
                            <div className="px-4 sm:px-5 py-2.5 bg-black/30 border-b border-white/[0.06] flex items-center justify-between">
                              <span className={`font-mono text-[10px] uppercase tracking-[0.2em] font-bold ${catStyle.headerText}`}>
                                {groupTitle}
                              </span>
                              <span className="font-mono text-[11px] text-gray-300 font-semibold">
                                {group.items
                                  .reduce((acc, r) => acc + calcRulePoints(r, quantities[r.id] || 0), 0)
                                  .toLocaleString()}{' '}
                                pts
                              </span>
                            </div>

                            <div className="divide-y divide-white/[0.05]">
                              {group.items.map((rule) => {
                                const qty = quantities[rule.id] || 0;
                                const pts = calcRulePoints(rule, qty);
                                const label =
                                  lang === 'en' ? rule.labelEn : lang === 'ja' ? rule.labelJa : rule.label;
                                const helperLabel =
                                  lang === 'en'
                                    ? rule.helperLabelEn
                                    : lang === 'ja'
                                    ? rule.helperLabelJa
                                    : rule.helperLabel;

                                const spDays = rule.isSpeedupMinutes ? Math.floor(qty / 1440) : 0;
                                const spHours = rule.isSpeedupMinutes ? Math.floor((qty % 1440) / 60) : 0;
                                const spMins = rule.isSpeedupMinutes ? qty % 60 : 0;

                                return (
                                  <div
                                    key={rule.id}
                                    className={`px-4 sm:px-5 py-3.5 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-3 ${
                                      pts > 0 ? catStyle.activeRow : 'hover:bg-white/[0.02]'
                                    }`}
                                  >
                                    {/* Izquierda: Icono flotante sin caja + Nombre + Tasa + Link a herramienta */}
                                    <div className="flex items-center gap-3.5 min-w-0 flex-1">
                                      <div className="w-10 h-10 flex items-center justify-center shrink-0">
                                        {rule.icon ? (
                                          <img
                                            src={rule.icon}
                                            alt={label}
                                            loading="lazy"
                                            className={`w-9 h-9 object-contain ${catStyle.iconGlow}`}
                                          />
                                        ) : (
                                          <Calculator size={20} className={`${catStyle.headerText} ${catStyle.iconGlow}`} />
                                        )}
                                      </div>

                                      <div className="min-w-0">
                                        <div className="font-inter text-sm text-white font-medium leading-snug">
                                          {label}
                                        </div>
                                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-0.5">
                                          <span className="font-mono text-[11px] text-gray-500">
                                            {rule.unitSize && rule.unitSize > 1
                                              ? `${rule.pointsPerUnit.toLocaleString()} pts / ${rule.unitSize.toLocaleString()}`
                                              : `${rule.pointsPerUnit.toLocaleString()} pts / 1 ${rule.unitLabel || 'ud'}`}
                                          </span>

                                          {rule.helperRoute && helperLabel && (
                                            <Link
                                              to={rule.helperRoute}
                                              onMouseEnter={playHover}
                                              onClick={playClick}
                                              className="inline-flex items-center gap-1 font-mono text-[10px] text-amber-400/90 hover:text-amber-300 transition-colors"
                                            >
                                              <span>{helperLabel}</span>
                                              <ArrowUpRight size={11} />
                                            </Link>
                                          )}
                                        </div>
                                      </div>
                                    </div>

                                    {/* Derecha: Input compacto + Puntos */}
                                    <div className="flex items-center justify-between md:justify-end gap-3 shrink-0">
                                      {rule.isSpeedupMinutes ? (
                                        <div className="flex items-center gap-1.5">
                                          <div className="flex items-center bg-black/70 border border-white/[0.1] rounded-lg px-2 py-1.5">
                                            <input
                                              type="number"
                                              min="0"
                                              value={spDays || ''}
                                              onChange={(e) =>
                                                handleSpeedupPartsChange(rule.id, Math.max(0, Number(e.target.value)), spHours, spMins)
                                              }
                                              placeholder="0"
                                              className="w-10 bg-transparent text-right font-mono text-xs text-white outline-none"
                                            />
                                            <span className="font-mono text-[10px] text-gray-500 ml-1">d</span>
                                          </div>
                                          <div className="flex items-center bg-black/70 border border-white/[0.1] rounded-lg px-2 py-1.5">
                                            <input
                                              type="number"
                                              min="0"
                                              value={spHours || ''}
                                              onChange={(e) =>
                                                handleSpeedupPartsChange(rule.id, spDays, Math.max(0, Number(e.target.value)), spMins)
                                              }
                                              placeholder="0"
                                              className="w-9 bg-transparent text-right font-mono text-xs text-white outline-none"
                                            />
                                            <span className="font-mono text-[10px] text-gray-500 ml-1">h</span>
                                          </div>
                                          <div className="flex items-center bg-black/70 border border-white/[0.1] rounded-lg px-2 py-1.5">
                                            <input
                                              type="number"
                                              min="0"
                                              value={spMins || ''}
                                              onChange={(e) =>
                                                handleSpeedupPartsChange(rule.id, spDays, spHours, Math.max(0, Number(e.target.value)))
                                              }
                                              placeholder="0"
                                              className="w-9 bg-transparent text-right font-mono text-xs text-white outline-none"
                                            />
                                            <span className="font-mono text-[10px] text-gray-500 ml-1">m</span>
                                          </div>
                                        </div>
                                      ) : (
                                        <input
                                          type="number"
                                          min="0"
                                          value={qty || ''}
                                          onChange={(e) => setRuleQty(rule.id, Math.max(0, Number(e.target.value)))}
                                          placeholder="0"
                                          className="w-32 sm:w-36 rounded-lg bg-black/70 border border-white/[0.1] focus:border-neon-red text-white font-mono text-sm px-3 py-1.5 text-right outline-none transition-colors"
                                        />
                                      )}

                                      <div className="w-24 sm:w-28 text-right">
                                        <span
                                          className={`font-mono text-sm font-semibold tabular-nums ${
                                            pts > 0 ? 'text-emerald-400' : 'text-gray-600'
                                          }`}
                                        >
                                          {pts > 0 ? `+${pts.toLocaleString()}` : '0'}
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {activeDayConfig.hasTroopSimulator && (
                    <div className="space-y-3">
                      {groupedRules.length > 0 && (
                        <div className="flex items-center justify-between px-1 pt-2">
                          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-neon-red font-bold flex items-center gap-2">
                            <Swords size={14} />
                            <span>Entrenamiento y Ascenso de Tropas (T1–T11)</span>
                          </span>
                          <span className="font-mono text-xs font-semibold text-emerald-400 tabular-nums">
                            +{activeTroopSim.totalPoints.toLocaleString()} pts
                          </span>
                        </div>
                      )}
                      {renderTroopSimulator(
                        activeTroopSim,
                        activeTroopTable,
                        eventMode === 'as' ? 'AS Remodelado' : 'SvS Oficial'
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
    </div>
  );
};

export default EventPointsCalculator;
