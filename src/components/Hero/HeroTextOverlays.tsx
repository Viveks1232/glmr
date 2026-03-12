import { motion, useTransform, MotionValue } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface HeroTextOverlaysProps {
  /** Raw scrollYProgress MotionValue from the sticky container (0 → 1) */
  scrollProgress: MotionValue<number>;
}

/**
 * Layered text overlays that appear / disappear in sync with the
 * scroll-driven image-sequence hero.
 *
 * Beat map (progress = 0–1 over 240 frames / ~3 s scroll):
 *   0.00 – 0.30  →  Opening headline + CTA visible
 *   0.30 – 0.55  →  Fade out headline, fade in stats
 *   0.55 – 0.80  →  Stats → tagline
 *   0.80 – 1.00  →  Everything fades → scroll-down cue disappears
 */
export default function HeroTextOverlays({ scrollProgress }: HeroTextOverlaysProps) {
  // ── opening headline ──────────────────────────────────────────────────────
  const headlineOpacity = useTransform(scrollProgress, [0, 0.05, 0.25, 0.32], [0, 1, 1, 0]);
  const headlineY       = useTransform(scrollProgress, [0, 0.05, 0.25, 0.32], [40, 0, 0, -40]);

  // ── CTA buttons ──────────────────────────────────────────────────────────
  const ctaOpacity = useTransform(scrollProgress, [0, 0.08, 0.28, 0.35], [0, 1, 1, 0]);
  const ctaY       = useTransform(scrollProgress, [0, 0.08, 0.28, 0.35], [30, 0, 0, -30]);

  // ── stats section ────────────────────────────────────────────────────────
  const statsOpacity = useTransform(scrollProgress, [0.38, 0.45, 0.60, 0.68], [0, 1, 1, 0]);
  const statsY       = useTransform(scrollProgress, [0.38, 0.45, 0.60, 0.68], [40, 0, 0, -40]);

  // ── trust badges ─────────────────────────────────────────────────────────
  const badgesOpacity = useTransform(scrollProgress, [0.72, 0.78, 0.88, 0.95], [0, 1, 1, 0]);
  const badgesY       = useTransform(scrollProgress, [0.72, 0.78], [30, 0]);

  // ── mid-section tagline ───────────────────────────────────────────────────
  const taglineOpacity = useTransform(scrollProgress, [0.96, 0.99], [0, 1]);
  const taglineY       = useTransform(scrollProgress, [0.96, 0.99], [20, 0]);

  const stats = [
    { label: 'Project Growth', value: '250%' },
    { label: 'Client Satisfaction', value: '4.9/5' },
    { label: 'Automation Efficiency', value: '10x' },
  ];

  const badges = [
    '1200+ Businesses Supported',
    'ROI-Driven Strategies',
    'Automation Systems',
    'Conversion-Focused Websites',
  ];

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none px-6">

      {/* ── Gradient overlay so text stays legible ── */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70 pointer-events-none" />

      {/* ── Opening headline ── */}
      <motion.div
        style={{ opacity: headlineOpacity, y: headlineY }}
        className="relative text-center max-w-5xl mx-auto mt-[-10vh]"
      >
        <motion.div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-[#00E5FF]/30 bg-[#00E5FF]/10 backdrop-blur-md mb-8 shadow-[0_0_20px_rgba(0,229,255,0.2)]">
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00E5FF] opacity-75" />
            <span className="relative inline-flex rounded-full h-3 w-3 bg-[#7A5FFF]" />
          </span>
          <span className="text-sm font-semibold text-white tracking-wide uppercase">
            Elevating Your Brand. Driving Your Future.
          </span>
        </motion.div>

        <h1 className="text-5xl md:text-7xl lg:text-[90px] font-black tracking-tighter leading-[1.05] mb-6 text-white drop-shadow-2xl">
          Building Digital{' '}
          <span className="text-gradient drop-shadow-[0_0_30px_rgba(122,95,255,0.5)]">
            Growth Engines
          </span>
          <br />
          <span className="text-4xl md:text-5xl lg:text-[64px] font-black text-white/90 mt-2 block">
            For Modern Businesses
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed font-light">
          GLMR Technologies combines{' '}
          <span className="font-semibold text-white">high-performance websites</span>,{' '}
          <span className="font-semibold text-white">data-driven marketing</span>, and{' '}
          <span className="font-semibold text-white">intelligent automation</span> to help
          businesses{' '}
          <span className="font-semibold text-[#00E5FF]">grow faster</span> and{' '}
          <span className="font-semibold text-[#7A5FFF]">scale smarter</span>.
        </p>
      </motion.div>

      {/* ── CTA Buttons ── */}
      <motion.div
        style={{ opacity: ctaOpacity, y: ctaY }}
        className="relative flex flex-col sm:flex-row items-center justify-center gap-5 mt-10 pointer-events-auto"
      >
        <button className="relative group px-10 py-4 text-base font-semibold text-white bg-gradient-to-r from-[#7A5FFF] to-[#00E5FF] rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(0,229,255,0.4)] flex items-center gap-3">
          <span className="relative z-10 flex items-center gap-2">
            Get Free Growth Consultation
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
          </span>
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
        </button>
        <button className="px-10 py-4 text-base font-semibold text-white border border-white/20 rounded-full hover:bg-white/10 transition-all backdrop-blur-sm hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]">
          View Our Work
        </button>
      </motion.div>

      {/* ── Stats Section ── */}
      <motion.div
        style={{ opacity: statsOpacity, y: statsY }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center max-w-6xl mx-auto px-6">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <span className="text-6xl md:text-8xl font-black text-gradient drop-shadow-[0_0_20px_rgba(122,95,255,0.3)]">
                {stat.value}
              </span>
              <span className="text-xl md:text-2xl font-medium text-white/70 uppercase tracking-widest px-4 py-1 border-y border-white/10">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ── Trust Badges ── */}
      <motion.div
        style={{ opacity: badgesOpacity, y: badgesY }}
        className="relative w-full max-w-4xl mx-auto mt-auto mb-12 border border-white/10 bg-black/30 backdrop-blur-md rounded-2xl p-6 pointer-events-auto"
      >
        <p className="text-xs text-[#00E5FF] mb-5 uppercase tracking-[0.2em] font-bold text-center">
          Trusted by industry leaders
        </p>
        <div className="flex flex-wrap justify-center gap-x-10 gap-y-4">
          {badges.map((badge, i) => (
            <div key={i} className="flex items-center gap-2.5 text-sm text-white/80 font-medium">
              <CheckCircle2 className="w-4 h-4 text-[#7A5FFF] shrink-0" />
              <span>{badge}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ── Mid tagline ── */}
      <motion.div
        style={{ opacity: taglineOpacity, y: taglineY }}
        className="absolute bottom-24 text-center w-full"
      >
        <p className="text-3xl md:text-5xl font-black tracking-tight text-white leading-tight">
          Your Growth.{' '}
          <span className="text-gradient">Engineered.</span>
        </p>
        <p className="text-lg text-white/60 mt-4 font-light">
          Scroll to explore our universe of services.
        </p>
      </motion.div>
    </div>
  );
}

