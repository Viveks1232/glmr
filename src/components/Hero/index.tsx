import { useRef } from 'react';
import { useScroll } from 'motion/react';
import HeroCanvas from './HeroCanvas';
import HeroTextOverlays from './HeroTextOverlays';

/**
 * Scroll-driven Hero section.
 *
 * The outer <section> is 500 vh tall so the user scrolls "through"
 * the animation.  The inner wrapper is `sticky` and stays fullscreen
 * while the parent scrolls.
 *
 * scrollYProgress (0 → 1) is passed as a MotionValue to both child
 * components, avoiding unnecessary React re-renders.
 */
export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative"
      style={{ height: '500vh' }}
    >
      {/* Sticky viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        {/* Layer 0 – image sequence canvas */}
        <HeroCanvas scrollProgress={scrollYProgress} />

        {/* Cinematic gradient overlay for depth */}
        <div
          className="absolute inset-0 pointer-events-none z-[5]"
          style={{
            background:
              'radial-gradient(ellipse at 50% 50%, transparent 30%, rgba(3,3,5,0.7) 100%)',
          }}
        />

        {/* Layer 1 – animated text overlays */}
        <HeroTextOverlays scrollProgress={scrollYProgress} />

        {/* Bottom gradient: transition into the next section */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-bg-primary to-transparent z-20 pointer-events-none" />
      </div>
    </section>
  );
}
