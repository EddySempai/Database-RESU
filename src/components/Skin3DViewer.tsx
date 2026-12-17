import React, { useEffect, useState } from 'react';
import { RotateCw, Maximize2, Loader2, Box } from 'lucide-react';

interface Skin3DViewerProps {
  modelUrl: string;
  posterUrl?: string;
  title: string;
}

const MODEL_VIEWER_CDN = 'https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js';

let scriptLoadPromise: Promise<void> | null = null;
function loadModelViewerScript(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.customElements?.get('model-viewer')) return Promise.resolve();
  if (!scriptLoadPromise) {
    scriptLoadPromise = new Promise<void>((resolve, reject) => {
      const existing = document.querySelector(`script[src="${MODEL_VIEWER_CDN}"]`);
      if (existing) {
        existing.addEventListener('load', () => resolve());
        return;
      }
      const script = document.createElement('script');
      script.type = 'module';
      script.src = MODEL_VIEWER_CDN;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Failed to load model-viewer'));
      document.head.appendChild(script);
    });
  }
  return scriptLoadPromise;
}

const Skin3DViewer: React.FC<Skin3DViewerProps> = ({ modelUrl, posterUrl, title }) => {
  const [ready, setReady] = useState(() => Boolean(typeof window !== 'undefined' && window.customElements?.get('model-viewer')));
  const [autoRotate, setAutoRotate] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    loadModelViewerScript()
      .then(() => {
        if (active) setReady(true);
      })
      .catch(() => {
        if (active) setError(true);
      });
    return () => {
      active = false;
    };
  }, []);

  if (error) {
    return (
      <div className="rounded-xl border border-red-500/30 bg-black/70 p-6 text-center font-mono text-xs text-red-300">
        No se pudo cargar el visor 3D. Comprueba tu conexión e inténtalo de nuevo.
      </div>
    );
  }

  return (
    <div className="relative rounded-xl overflow-hidden border border-amber-500/35 bg-[radial-gradient(circle_at_50%_35%,rgba(245,158,11,0.14)_0%,rgba(12,12,16,0.96)_65%,#050507_100%)] shadow-[0_16px_45px_rgba(0,0,0,0.7)]">
      {/* Top HUD */}
      <div className="flex items-center justify-between gap-2 px-4 py-2.5 border-b border-white/[0.08] bg-black/50">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-amber-300">
          <Box size={14} />
          <span>Visor 3D Interactivo · {title}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border font-mono text-[10px] uppercase cursor-pointer transition-colors ${
              autoRotate
                ? 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                : 'bg-black/60 border-white/10 text-gray-400 hover:text-white'
            }`}
          >
            <RotateCw size={11} className={autoRotate ? 'animate-spin' : ''} style={{ animationDuration: '4s' }} />
            <span>{autoRotate ? 'Rotación ON' : 'Rotación OFF'}</span>
          </button>
        </div>
      </div>

      {/* 3D Canvas Stage */}
      <div className="relative w-full h-[380px] sm:h-[440px] flex items-center justify-center">
        {!ready ? (
          <div className="flex flex-col items-center gap-2 text-amber-300 font-mono text-xs">
            <Loader2 size={24} className="animate-spin" />
            <span>Cargando motor 3D...</span>
          </div>
        ) : (
          React.createElement('model-viewer', {
            src: modelUrl,
            poster: posterUrl,
            alt: `Modelo 3D de ${title}`,
            'camera-controls': true,
            'auto-rotate': autoRotate ? true : undefined,
            'auto-rotate-delay': '0',
            'rotation-per-second': '22deg',
            'shadow-intensity': '1.1',
            exposure: '1.15',
            'camera-orbit': '0deg 82deg 2.55m',
            'min-camera-orbit': 'auto auto 1.4m',
            'max-camera-orbit': 'auto auto 4.2m',
            'interaction-prompt': 'none',
            style: { width: '100%', height: '100%', backgroundColor: 'transparent' },
          })
        )}
      </div>

      {/* Bottom Controls Hint */}
      <div className="px-4 py-2 border-t border-white/[0.06] bg-black/50 flex items-center justify-between text-[10px] font-mono text-gray-400">
        <span>Arrastra para rotar 360° · Rueda/pellizco para zoom</span>
        <span className="inline-flex items-center gap-1 text-amber-400/80">
          <Maximize2 size={10} /> Modelo Oficial LOD1
        </span>
      </div>
    </div>
  );
};

export default Skin3DViewer;
