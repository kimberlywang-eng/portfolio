'use client';

import Script from 'next/script';
import { useCallback, useRef, useState } from 'react';
import { Play, Zap, Volume2, Footprints } from 'lucide-react';

// TypeScript doesn't know about the <model-viewer> custom element by default.
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        src?: string;
        alt?: string;
        'camera-orbit'?: string;
        'camera-controls'?: boolean;
        autoplay?: boolean;
        'environment-image'?: string;
        'shadow-intensity'?: string;
        'shadow-softness'?: string;
      };
    }
  }
}

const ANIMATIONS = [
  { label: 'Idle', file: '/models/animated_t-rex_model_free.glb', icon: Footprints },
  { label: 'Run', file: '/models/run_rex_animation.glb', icon: Play },
  { label: 'Bite', file: '/models/attack_rex_animation.glb', icon: Zap },
  { label: 'Roar', file: '/models/scream_rex_animation.glb', icon: Volume2 },
];

// Shown while the model itself is being fetched/parsed, not just the
// <model-viewer> script. Without this the viewer area is blank for a few
// seconds on first load (and again on slower connections whenever the
// animation is switched), which reads as broken rather than loading.
const LOADING_MESSAGES = ['Feeding the rex…', 'Warming up the jaws…', 'Loading dino…'];

export default function ModelViewerEmbed() {
  const [src, setSrc] = useState(ANIMATIONS[0].file);
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);
  const [modelLoaded, setModelLoaded] = useState(false);
  const loadingMessage = useRef(LOADING_MESSAGES[0]);

  // model-viewer fires a native 'load' event on the element once the current
  // src has actually finished loading. Attach it via a callback ref so it's
  // wired up as soon as the element exists (right after `ready` flips true).
  const modelViewerRef = useCallback((node: HTMLElement | null) => {
    if (node) {
      node.addEventListener('load', () => setModelLoaded(true));
    }
  }, []);

  return (
    <div className="card-surface p-5 md:p-6 my-8">
      <Script
        type="module"
        src="https://ajax.googleapis.com/ajax/libs/model-viewer/3.5.0/model-viewer.min.js"
        onLoad={() => setReady(true)}
      />
      <div className="relative rounded-xl overflow-hidden border border-border bg-bg-soft" style={{ height: 420 }}>
        {ready ? (
          <model-viewer
            ref={modelViewerRef}
            src={src}
            alt="Animated T-Rex 3D model"
            camera-orbit="25deg 95deg 16m"
            camera-controls
            autoplay
            environment-image="/models/JurassicPark.jpg"
            shadow-intensity="2"
            shadow-softness="1"
            style={{ width: '100%', height: '100%', backgroundColor: 'rgb(var(--color-bg-soft))' }}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-ink-faint text-sm font-mono">
            loading viewer…
          </div>
        )}
        {ready && !modelLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-bg-soft text-ink-faint text-sm font-mono gap-2">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            {loadingMessage.current}
          </div>
        )}
      </div>
      <div className="flex flex-wrap gap-2 mt-4 justify-center">
        {ANIMATIONS.map((a, i) => {
          const Icon = a.icon;
          return (
            <button
              key={a.label}
              data-cursor-hover
              onClick={() => {
                if (a.file === src) return;
                loadingMessage.current =
                  LOADING_MESSAGES[Math.floor(Math.random() * LOADING_MESSAGES.length)];
                setModelLoaded(false);
                setSrc(a.file);
                setActive(i);
              }}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${
                active === i
                  ? 'bg-accent/15 border-accent/50 text-accent'
                  : 'border-border text-ink-muted hover:text-ink'
              }`}
            >
              <Icon size={14} /> {a.label}
            </button>
          );
        })}
      </div>
      <p className="text-center text-xs text-ink-faint mt-4">
        &quot;Animated T-Rex Model (free)&quot; by ulunkwulunk, licensed CC BY 4.0.
      </p>
    </div>
  );
}
