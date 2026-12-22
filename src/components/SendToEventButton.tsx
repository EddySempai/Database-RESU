import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Swords, ArrowUpRight, Check, ChevronDown, Plus, RefreshCw } from 'lucide-react';
import {
  estimateEntriesPoints,
  pushToEventCalculator,
  type EventMergeMode,
  type SendToEventTarget,
} from '../utils/eventPointsBridge';

interface SendToEventButtonProps {
  targets: SendToEventTarget[];
  disabled?: boolean;
  align?: 'left' | 'right';
  size?: 'sm' | 'md';
  className?: string;
}

function formatPtsCompact(n: number): string {
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(2)}B`;
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return n.toLocaleString();
}

const SendToEventButton: React.FC<SendToEventButtonProps> = ({
  targets,
  disabled = false,
  align = 'right',
  size = 'md',
  className = '',
}) => {
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  const lang = i18n.language?.slice(0, 2).toLowerCase();
  const isEn = lang === 'en';
  const isJa = lang === 'ja';

  const [open, setOpen] = useState(false);
  const [mergeMode, setMergeMode] = useState<EventMergeMode>('add');
  const [coords, setCoords] = useState<{ top: number; left: number; width: number }>({
    top: 0,
    left: 0,
    width: 320,
  });
  const [sentInfo, setSentInfo] = useState<{
    mode: 'as' | 'svs';
    day: number;
    points: number;
  } | null>(null);

  const enrichedTargets = useMemo(() => {
    return targets
      .map((t) => ({
        ...t,
        points: estimateEntriesPoints(t.mode, t.day, t.entries),
      }))
      .filter((t) => t.points > 0);
  }, [targets]);

  const asTargets = useMemo(
    () => enrichedTargets.filter((t) => t.mode === 'as'),
    [enrichedTargets]
  );
  const svsTargets = useMemo(
    () => enrichedTargets.filter((t) => t.mode === 'svs'),
    [enrichedTargets]
  );

  const isDisabled = disabled || enrichedTargets.length === 0;

  const updatePopoverPosition = () => {
    const btn = buttonRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const popWidth = Math.min(340, window.innerWidth - 24);
    let left = align === 'right' ? rect.right - popWidth : rect.left;
    left = Math.max(12, Math.min(left, window.innerWidth - popWidth - 12));
    const estimatedHeight = 340;
    const spaceBelow = window.innerHeight - rect.bottom;
    const top =
      spaceBelow < estimatedHeight && rect.top > estimatedHeight
        ? Math.max(12, rect.top - estimatedHeight - 8)
        : rect.bottom + 8;
    setCoords({ top, left, width: popWidth });
  };

  useEffect(() => {
    if (!open) return;
    updatePopoverPosition();
    const handleClickOutside = (e: MouseEvent) => {
      const targetNode = e.target as Node;
      if (
        buttonRef.current?.contains(targetNode) ||
        popoverRef.current?.contains(targetNode)
      ) {
        return;
      }
      setOpen(false);
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const handleReposition = () => updatePopoverPosition();
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    window.addEventListener('resize', handleReposition);
    window.addEventListener('scroll', handleReposition, true);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
      window.removeEventListener('resize', handleReposition);
      window.removeEventListener('scroll', handleReposition, true);
    };
  }, [open, align]);

  const handleSend = (target: (typeof enrichedTargets)[number]) => {
    pushToEventCalculator(target.entries, mergeMode);
    setSentInfo({ mode: target.mode, day: target.day, points: target.points });
  };

  const handleGoToCalc = () => {
    if (!sentInfo) return;
    setOpen(false);
    navigate(`/herramientas?tab=training&mode=${sentInfo.mode}&day=${sentInfo.day}`);
  };

  const btnText = isJa
    ? 'AS / SvS へ送信'
    : isEn
    ? 'Send to AS / SvS'
    : 'Enviar a AS / SvS';

  return (
    <div className={`relative inline-block ${className}`}>
      <button
        ref={buttonRef}
        type="button"
        disabled={isDisabled}
        onClick={() => {
          setSentInfo(null);
          setOpen((v) => !v);
        }}
        className={`inline-flex items-center gap-1.5 rounded-lg font-mono font-bold uppercase tracking-wider transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed border ${
          size === 'sm' ? 'px-2.5 py-1.5 text-[11px]' : 'px-3.5 py-2 text-xs'
        } ${
          open
            ? 'bg-gradient-to-r from-red-600 to-amber-600 text-white border-amber-400/70 shadow-[0_0_20px_rgba(245,158,11,0.35)]'
            : 'bg-gradient-to-r from-red-950/80 via-[#1a0d0b] to-amber-950/70 hover:from-red-900/90 hover:to-amber-900/80 text-amber-200 border-amber-500/40 hover:border-amber-400/70 shadow-[0_0_16px_rgba(245,158,11,0.14)]'
        }`}
      >
        <Trophy size={size === 'sm' ? 13 : 14} className="text-amber-300 shrink-0" />
        <span>{btnText}</span>
        <ChevronDown
          size={13}
          className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                ref={popoverRef}
                initial={{ opacity: 0, y: 6, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.97 }}
                transition={{ duration: 0.15 }}
                style={{
                  position: 'fixed',
                  top: coords.top,
                  left: coords.left,
                  width: coords.width,
                  zIndex: 9999,
                }}
                className="rounded-xl bg-[#0b0b10]/98 backdrop-blur-xl border border-white/15 shadow-[0_18px_45px_rgba(0,0,0,0.88)] p-3.5 text-left max-h-[80vh] overflow-y-auto"
              >
                {sentInfo ? (
                  <div className="space-y-3 py-1">
                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center shrink-0">
                        <Check size={16} className="text-emerald-400" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-mono text-xs font-bold text-emerald-300 uppercase">
                          {isJa
                            ? '計算機へ送信完了'
                            : isEn
                            ? 'Sent to Event Calculator'
                            : '¡Enviado a la Calculadora!'}
                        </div>
                        <p className="font-inter text-xs text-gray-300 mt-0.5 leading-snug">
                          {sentInfo.mode === 'as' ? 'AS' : 'SvS'} ·{' '}
                          {isJa
                            ? `${sentInfo.day}日目`
                            : isEn
                            ? `Day ${sentInfo.day}`
                            : `Día ${sentInfo.day}`}
                          :{' '}
                          <strong className="text-amber-300 font-mono">
                            +{sentInfo.points.toLocaleString()} pts
                          </strong>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={handleGoToCalc}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-gradient-to-r from-red-600 to-amber-600 hover:brightness-110 text-white font-mono text-[11px] font-bold uppercase tracking-wider cursor-pointer transition-all"
                      >
                        <span>
                          {isJa
                            ? 'ポイント計算機を開く'
                            : isEn
                            ? 'Open Points Calculator'
                            : 'Ver en Calculadora'}
                        </span>
                        <ArrowUpRight size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setSentInfo(null)}
                        className="px-2.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 font-mono text-[11px] cursor-pointer"
                      >
                        {isJa ? '戻る' : isEn ? 'Back' : 'Otro'}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {/* Header + Merge Mode Toggle */}
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/10">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-gray-400">
                        {isJa ? '送信モード' : isEn ? 'Transfer mode' : 'Modo de envío'}
                      </span>
                      <div className="inline-flex rounded-lg bg-black/70 border border-white/10 p-0.5">
                        <button
                          type="button"
                          onClick={() => setMergeMode('add')}
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md font-mono text-[10px] font-bold uppercase cursor-pointer transition-colors ${
                            mergeMode === 'add'
                              ? 'bg-emerald-600 text-white'
                              : 'text-gray-400 hover:text-white'
                          }`}
                        >
                          <Plus size={10} />
                          {isJa ? '加算' : isEn ? 'Add' : 'Sumar'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setMergeMode('replace')}
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md font-mono text-[10px] font-bold uppercase cursor-pointer transition-colors ${
                            mergeMode === 'replace'
                              ? 'bg-amber-600 text-white'
                              : 'text-gray-400 hover:text-white'
                          }`}
                        >
                          <RefreshCw size={10} />
                          {isJa ? '上書' : isEn ? 'Replace' : 'Reemplazar'}
                        </button>
                      </div>
                    </div>

                    {/* AS Targets */}
                    {asTargets.length > 0 && (
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-amber-400">
                          <Trophy size={11} />
                          <span>
                            {isJa
                              ? 'エースサミット (AS)'
                              : isEn
                              ? 'Ace Summit (AS)'
                              : 'Cumbre de Ases (AS)'}
                          </span>
                        </div>
                        <div className="space-y-1">
                          {asTargets.map((target) => {
                            const detail = isJa
                              ? target.detailJa || target.detailEs
                              : isEn
                              ? target.detailEn || target.detailEs
                              : target.detailEs;
                            return (
                              <button
                                key={`as-${target.day}`}
                                type="button"
                                onClick={() => handleSend(target)}
                                className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg bg-amber-500/[0.07] hover:bg-amber-500/[0.16] border border-amber-500/20 hover:border-amber-400/50 transition-all cursor-pointer text-left group"
                              >
                                <div className="min-w-0">
                                  <div className="font-mono text-xs font-bold text-white group-hover:text-amber-200">
                                    {isJa
                                      ? `AS ${target.day}日目`
                                      : isEn
                                      ? `AS Day ${target.day}`
                                      : `AS · Día ${target.day}`}
                                  </div>
                                  {detail && (
                                    <div className="font-mono text-[10px] text-gray-400 truncate">
                                      {detail}
                                    </div>
                                  )}
                                </div>
                                <span
                                  className="font-mono text-xs font-bold text-amber-300 tabular-nums shrink-0"
                                  title={`${target.points.toLocaleString()} pts`}
                                >
                                  +{formatPtsCompact(target.points)} pts
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* SvS Targets */}
                    {svsTargets.length > 0 && (
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-widest text-red-400">
                          <Swords size={11} />
                          <span>
                            {isJa
                              ? 'SvS 準備フェーズ'
                              : isEn
                              ? 'SvS Preparation'
                              : 'SvS · Preparación'}
                          </span>
                        </div>
                        <div className="space-y-1">
                          {svsTargets.map((target) => {
                            const detail = isJa
                              ? target.detailJa || target.detailEs
                              : isEn
                              ? target.detailEn || target.detailEs
                              : target.detailEs;
                            return (
                              <button
                                key={`svs-${target.day}`}
                                type="button"
                                onClick={() => handleSend(target)}
                                className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg bg-red-500/[0.08] hover:bg-red-500/[0.18] border border-red-500/25 hover:border-red-400/55 transition-all cursor-pointer text-left group"
                              >
                                <div className="min-w-0">
                                  <div className="font-mono text-xs font-bold text-white group-hover:text-red-200">
                                    {isJa
                                      ? `SvS ${target.day}日目`
                                      : isEn
                                      ? `SvS Day ${target.day}`
                                      : `SvS · Día ${target.day}`}
                                  </div>
                                  {detail && (
                                    <div className="font-mono text-[10px] text-gray-400 truncate">
                                      {detail}
                                    </div>
                                  )}
                                </div>
                                <span
                                  className="font-mono text-xs font-bold text-red-300 tabular-nums shrink-0"
                                  title={`${target.points.toLocaleString()} pts`}
                                >
                                  +{formatPtsCompact(target.points)} pts
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
};

export default SendToEventButton;
