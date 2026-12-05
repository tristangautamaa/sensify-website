import { lazy, Suspense, useEffect, useState } from 'react';

import { loaderSettled } from '../../utils/loaderSignal.js';
import ShaderHeroBackground from './ShaderHeroBackground.jsx';
import ScrollVelocity from '../react-bits/ScrollVelocity/ScrollVelocity.jsx';

import './Hero.css';

// PixelTrail pulls in @react-three/fiber + three (~600 KB). It only ever
// renders on fine-pointer, motion-allowed devices, so load it lazily and
// keep three.js out of the entry chunk entirely for everyone else.
const PixelTrail = lazy(() => import('../react-bits/PixelTrail/PixelTrail.jsx'));

// The trail only earns its GPU cost on fine-pointer devices with motion allowed.
// It waits for the entry loader's glass reveal to finish: nobody can see the
// trail behind the overlay, and loading three.js mid-reveal drops its frames.
function usePixelTrailEnabled() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let unsubscribe = () => {};

    loaderSettled.then(() => {
      if (cancelled) return;
      const pointerFine = window.matchMedia('(pointer: fine)');
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
      const update = () => setEnabled(pointerFine.matches && !reducedMotion.matches);
      update();
      pointerFine.addEventListener('change', update);
      reducedMotion.addEventListener('change', update);
      unsubscribe = () => {
        pointerFine.removeEventListener('change', update);
        reducedMotion.removeEventListener('change', update);
      };
    });

    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, []);

  return enabled;
}

export default function Hero() {
  const pixelTrailEnabled = usePixelTrailEnabled();

  return (
    <section className="hero" id="home" data-header-theme="dark">
      <ShaderHeroBackground />

      {pixelTrailEnabled && (
        <Suspense fallback={null}>
          <div className="hero-pixel-layer" aria-hidden="true">
            <PixelTrail
              gridSize={56}
              trailSize={0.08}
              maxAge={260}
              interpolate={5}
              color="#D85A30"
              gooeyFilter={{ id: 'sensify-goo-filter', strength: 1.7 }}
            />
          </div>
        </Suspense>
      )}

      <main className="hero-content">
        <p className="hero-eyebrow">
          <span className="hero-eyebrow-dot" aria-hidden="true" />
          MARKETPLACE EXIT SYSTEM FOR GROWING BRANDS
        </p>

        <h1 className="hero-title">
          <span>An AI-powered storefront</span>
          <span>built for your brand.</span>
        </h1>

        <div className="hero-lower">
          <div className="hero-copy">
            <p className="hero-subtitle">
              Sensify helps brands move beyond marketplace-only selling with an owned storefront,
              AI-assisted shopping, checkout paths, and ongoing maintenance.
            </p>
            <div className="hero-actions">
              <a href="#contact" className="btn btn-primary">
                Build my AI storefront
                <span className="btn-arrow" aria-hidden="true">
                  →
                </span>
              </a>
              <a href="#system" className="btn btn-secondary">
                See how it works
              </a>
            </div>
          </div>
        </div>
      </main>

      <div className="hero-footer-note">
        <span>Built for brands ready to grow beyond rented traffic.</span>
      </div>

      <div className="hero-scroll-strip" aria-hidden="true">
        <ScrollVelocity
          texts={[
            'OWN THE CHANNEL • PROTECT THE MARGIN • KEEP THE CUSTOMER • MAINTAINED MONTHLY • '
          ]}
          velocity={38}
          className="sensify-scroll-text"
          numCopies={8}
        />
      </div>
    </section>
  );
}
