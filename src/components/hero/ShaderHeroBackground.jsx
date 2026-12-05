import { lazy, Suspense, useEffect, useState } from 'react';

import { loaderSettled } from '../../utils/loaderSignal.js';

const ShaderHeroCanvas = lazy(() => import('./ShaderHeroCanvas.jsx'));

// Animated cinematic gradient behind the whole hero, in the logo-matched
// palette (light neutral / primary blue / CTA orange). The .shader-bg element
// carries a layered CSS radial-gradient fallback in the same palette, so the
// page still reads correctly while WebGL warms up, if it fails, or when the
// canvas is intentionally never mounted.
//
// The ~600 KB three.js / ShaderGradient stack is code-split (lazy import) and
// only fetched once the entry loader's logo reveal has finished and the
// browser is idle, so it never competes with first paint, the React mount or
// the reveal's frames. The AiLoader overlay holds its closing frame for a
// moment after that, which hides the swap from CSS fallback to live canvas.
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

    let cancelled = false;
    let idleId;
    let timeoutId;

    // Wait for the entry loader's glass reveal to finish first: downloading
    // and compiling three.js mid-reveal would drop its frames.
    loaderSettled.then(() => {
      if (cancelled) return;
      if (typeof window.requestIdleCallback === 'function') {
        idleId = window.requestIdleCallback(() => setMountCanvas(true), { timeout: 2500 });
      } else {
        timeoutId = window.setTimeout(() => setMountCanvas(true), 900);
      }
    });

    return () => {
      cancelled = true;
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
