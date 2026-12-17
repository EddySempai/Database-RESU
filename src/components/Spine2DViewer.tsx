import React, { useEffect, useRef, useState } from 'react';
import { Loader2, Sparkles, Play } from 'lucide-react';
import { useMotion } from '../contexts/MotionContext';

interface Spine2DViewerProps {
  skelUrl: string;
  atlasUrl: string;
  title: string;
  animation?: string;
  /** Seamless transparent portrait mode for OperativoDetalle & EquipamientoView */
  frameless?: boolean;
  scale?: number;
  offsetX?: string;
  offsetY?: string;
  fallbackSrc?: string;
  fallbackOnErrorSrc?: string;
  fallbackClassName?: string;
}

const SPINE_JS_CDN = 'https://unpkg.com/@esotericsoftware/spine-player@4.1.24/dist/iife/spine-player.js';
const SPINE_CSS_CDN = 'https://unpkg.com/@esotericsoftware/spine-player@4.1.24/dist/spine-player.css';

let spineLoadPromise: Promise<void> | null = null;
function loadSpinePlayerAssets(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if ((window as any).spine?.SpinePlayer) return Promise.resolve();
  if (!spineLoadPromise) {
    spineLoadPromise = new Promise<void>((resolve, reject) => {
      if (!document.querySelector(`link[href="${SPINE_CSS_CDN}"]`)) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = SPINE_CSS_CDN;
        document.head.appendChild(link);
      }
      const existing = document.querySelector(`script[src="${SPINE_JS_CDN}"]`);
      if (existing) {
        existing.addEventListener('load', () => resolve());
        return;
      }
      const script = document.createElement('script');
      script.src = SPINE_JS_CDN;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Failed to load Spine Player'));
      document.head.appendChild(script);
    });
  }
  return spineLoadPromise;
}

const Spine2DViewer: React.FC<Spine2DViewerProps> = ({
  skelUrl,
  atlasUrl,
  title,
  animation = '000_Idle',
  frameless = false,
  scale,
  offsetX,
  offsetY,
  fallbackSrc,
  fallbackOnErrorSrc,
  fallbackClassName = 'w-full h-full object-contain',
}) => {
  const { animationsEnabled } = useMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [animations, setAnimations] = useState<string[]>([]);
  const [activeAnim, setActiveAnim] = useState<string>('');

  useEffect(() => {
    if (frameless && !animationsEnabled) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    loadSpinePlayerAssets()
      .then(() => {
        if (cancelled || !containerRef.current) return;
        const spine = (window as any).spine;
        if (!spine?.SpinePlayer) {
          setError('Spine runtime no disponible.');
          setLoading(false);
          return;
        }
        containerRef.current.innerHTML = '';
        playerRef.current = new spine.SpinePlayer(containerRef.current, {
          binaryUrl: skelUrl,
          atlasUrl,
          animation,
          alpha: true,
          backgroundColor: '#00000000',
          premultipliedAlpha: true,
          showControls: false,
          preserveDrawingBuffer: false,
          viewport: {
            padLeft: frameless ? '2%' : '10%',
            padRight: frameless ? '2%' : '10%',
            padTop: frameless ? '4%' : '8%',
            padBottom: frameless ? '0%' : '4%',
          },
          success: (player: any) => {
            if (cancelled) return;
            const anims: string[] = (player.skeleton?.data?.animations || []).map((a: any) => a.name);
            setAnimations(anims);
            const preferred =
              anims.find((a) => a === animation) ||
              anims.find((a) => a.toLowerCase().includes('idle')) ||
              anims[0] ||
              '';
            if (preferred) {
              player.setAnimation(preferred, true);
              player.animationState?.setAnimation?.(0, preferred, true);
              player.play?.();
              setActiveAnim(preferred);
            }
            setLoading(false);
          },
          error: (_player: any, msg: string) => {
            if (cancelled) return;
            setError(msg || 'Error cargando animación Spine 2D.');
            setLoading(false);
          },
        });
      })
      .catch(() => {
        if (!cancelled) {
          setError('No se pudo cargar el motor Spine 2D.');
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
      try {
        playerRef.current?.dispose?.();
      } catch {
        // ignore
      }
      playerRef.current = null;
    };
  }, [skelUrl, atlasUrl, animation, frameless, animationsEnabled]);

  const handleSelectAnim = (name: string) => {
    setActiveAnim(name);
    try {
      playerRef.current?.setAnimation?.(name, true);
      playerRef.current?.animationState?.setAnimation?.(0, name, true);
      playerRef.current?.play?.();
    } catch {
      // ignore
    }
  };

  // Seamless portrait mode (OperativoDetalle & EquipamientoView)
  if (frameless) {
    const showFallback = !animationsEnabled || loading || Boolean(error);
    const hasFraming = Boolean(scale || offsetX || offsetY);
    const framingTransform = hasFraming
      ? `translate(${offsetX || '0%'}, ${offsetY || '0%'}) scale(${scale || 1})`
      : undefined;
    return (
      <div className="relative w-full h-full overflow-hidden flex items-center justify-center pointer-events-none">
        {fallbackSrc && showFallback && (
          <img
            src={fallbackSrc}
            onError={(e) => {
              if (fallbackOnErrorSrc) e.currentTarget.src = fallbackOnErrorSrc;
            }}
            alt={title}
            className={fallbackClassName}
          />
        )}
        {animationsEnabled && !error && (
          <div
            ref={containerRef}
            className={`absolute inset-0 w-full h-full transition-opacity duration-500 ${
              loading ? 'opacity-0' : 'opacity-100'
            }`}
            style={{
              transform: framingTransform,
              transformOrigin: 'center center',
              WebkitMaskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
              maskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
              filter: 'drop-shadow(0 12px 24px rgba(0,0,0,0.85))',
            }}
          />
        )}
      </div>
    );
  }

  return (
    <div className="relative rounded-xl overflow-hidden border border-purple-500/35 bg-[radial-gradient(circle_at_50%_40%,rgba(168,85,247,0.16)_0%,rgba(10,10,14,0.96)_65%,#050507_100%)] shadow-[0_16px_45px_rgba(0,0,0,0.7)]">
      {/* Top HUD */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-white/[0.08] bg-black/50">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-purple-300">
          <Sparkles size={14} />
          <span>Animación en Vivo 2.5D (Spine) · {title}</span>
        </div>

        {animations.length > 1 && (
          <div className="flex flex-wrap items-center gap-1.5">
            {animations.map((anim) => (
              <button
                key={anim}
                type="button"
                onClick={() => handleSelectAnim(anim)}
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border font-mono text-[10px] uppercase cursor-pointer transition-colors ${
                  activeAnim === anim
                    ? 'bg-purple-500 text-white border-purple-400 font-bold'
                    : 'bg-black/60 border-white/10 text-gray-400 hover:text-white'
                }`}
              >
                <Play size={9} />
                <span>{anim}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Spine Canvas */}
      <div className="relative w-full h-[420px] sm:h-[480px] flex items-center justify-center">
        {loading && !error && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 text-purple-300 font-mono text-xs bg-black/40">
            <Loader2 size={24} className="animate-spin" />
            <span>Cargando esqueleto Spine 2D...</span>
          </div>
        )}
        {error && (
          <div className="p-6 text-center font-mono text-xs text-red-300">{error}</div>
        )}
        <div ref={containerRef} className="w-full h-full" />
      </div>
    </div>
  );
};

export default Spine2DViewer;
