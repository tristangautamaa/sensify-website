import { useCallback, useEffect, useRef, useState } from 'react';

import { GlassIconReveal } from '@/components/ui/liquid-glass-logo-reveal';
import { markLoaderSettled } from '../../utils/loaderSignal.js';
import './AiLoader.css';

// 1024px rebuild of sensify-mark.png (master: sensify-mark-hd.png): white
// keying fringe removed, contours smoothed. The reveal zooms the mark ~2x, so
// the 185px original went soft. Fetched early via the menu's <img> in the
// prerendered HTML (same file, same request mode, so it downloads once).
const LOGO_SRC = '/Logo/sensify-mark-hd.webp';
const BACKDROP = '#030609'; // = --color-hero-bg, so the fade-out has no seam

// Closing frame stays this long after the glass has let go of the mark. The
// hero's three.js shader compiles during it (see loaderSignal.js).
const HOLD_MS = 800;
// Leaves no matter what: background tab, slow device, any hang.
const MAX_MS = 9000;

// Full-screen branded entry loader. Shown on every full page load: a liquid-
// glass droplet lands, spreads into a tile, bends the Sensify mark through its
// rim, then dissolves and leaves the bare mark with a small wordmark.
// The parent owns visibility (`isLoading`); `onFinish` asks it to hide.
export default function AiLoader({ isLoading = true, onFinish, label = 'Sensify' }) {
  const [released, setReleased] = useState(false);
  const finishRef = useRef(onFinish);
  const doneRef = useRef(false);
  const holdRef = useRef(0);

  useEffect(() => {
    finishRef.current = onFinish;
  }, [onFinish]);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    markLoaderSettled();
    finishRef.current?.();
  }, []);

  const handleRelease = useCallback(() => setReleased(true), []);

  const handleComplete = useCallback(() => {
    setReleased(true);
    markLoaderSettled();
    if (holdRef.current) return;
    holdRef.current = window.setTimeout(finish, HOLD_MS);
  }, [finish]);

  useEffect(() => {
    const failsafe = window.setTimeout(finish, MAX_MS);
    return () => {
      window.clearTimeout(failsafe);
      window.clearTimeout(holdRef.current);
      holdRef.current = 0;
    };
  }, [finish]);

  return (
    <div
      className={`ai-loader-overlay${isLoading ? '' : ' is-hidden'}`}
      aria-hidden={!isLoading}
      aria-busy={isLoading}
    >
      <div className="ai-loader-stage">
        <GlassIconReveal
          logo={LOGO_SRC}
          label={label}
          look="dark"
          background={BACKDROP}
          originalColors
          tileSize={280}
          loop={false}
          className="h-full w-full pointer-events-none cursor-default"
          onRelease={handleRelease}
          onComplete={handleComplete}
        />

        <p className={`ai-loader-caption${released ? ' is-visible' : ''}`} aria-hidden="true">
          {label}
        </p>
      </div>
    </div>
  );
}
