import { lazy, Suspense, useEffect, useState } from 'react';

const ShaderHeroCanvas = lazy(() => import('./ShaderHeroCanvas.jsx'));

// Animated cinematic gradient behind the whole hero, in the logo-matched
// palette (light neutral / primary blue / CTA orange). The .shader-bg element
// carries a layered CSS radial-gradient fallback in the same palette, so the
// page still reads correctly while WebGL warms up, if it fails, or when the
// canvas is intentionally never mounted.
//
// The ~600 KB three.js / ShaderGradient stack is code-split (lazy import) and
// only fetched once the browser is idle, so it never competes with first
// paint or the React mount. The AiLoader overlay covers the hero for ~2.2 s,
// which hides the swap from CSS fallback to live canvas.
//
// The canvas is skipped entirely — three.js never downloads, WebGL never
// runs — when the user prefers reduced motion, or on phones (≤767px), where
// the full-viewport animated gradient costs battery and GPU for no real gain.
// In every skipped case the layered CSS radial-gradient on .shader-bg is the
// final background.
export default function ShaderHeroBackground() {
  const [mountCanvas, setMountCanvas] = useState(false);

  useEffect(() => {
    const skip = window.matchMedia(
      '(prefers-reduced-motion: reduce), (max-width: 767px)'
    ).matches;
    if (skip) return undefined;

    let idleId;
    let timeoutId;

    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(() => setMountCanvas(true), { timeout: 2500 });
    } else {
      timeoutId = window.setTimeout(() => setMountCanvas(true), 900);
    }

    return () => {
      if (idleId !== undefined && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div className="shader-bg" aria-hidden="true">
      {mountCanvas && (
        <Suspense fallback={null}>
          <ShaderHeroCanvas />
        </Suspense>
      )}
      <div className="shader-vignette" />
    </div>
  );
}
