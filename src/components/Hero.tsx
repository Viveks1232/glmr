import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useRef } from 'react';

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  
  // Scroll Parallax Effects
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Text moves down slightly as you scroll
  const textY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  
  // Trust Badges move UP as you scroll down (distinct parallax)
  const badgesY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section ref={containerRef} id="home" className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden">
      
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center w-full flex flex-col items-center justify-center min-h-[70vh]">
        
        <motion.div style={{ y: textY }} className="flex flex-col items-center">
          {/* Floating Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-[#00E5FF]/30 bg-[#00E5FF]/10 backdrop-blur-md mb-10 shadow-[0_0_20px_rgba(0,229,255,0.2)]"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00E5FF] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#7A5FFF]"></span>
            </span>
            <span className="text-sm font-semibold text-white tracking-wide uppercase">Elevating Your Brand. Driving Your Future.</span>
          </motion.div>

          {/* Typography Refinement */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 1.2, delay: 0.1, ease: "easeOut" }}
            className="text-6xl md:text-8xl lg:text-[110px] xl:text-[130px] font-black tracking-tighter leading-[1.05] mb-8"
          >
            Building Digital <br className="hidden md:block" />
            <span className="text-gradient drop-shadow-[0_0_30px_rgba(122,95,255,0.5)]">
              Growth Engines
            </span>
            <br className="hidden md:block" />
            <span className="text-5xl md:text-7xl lg:text-[80px] xl:text-[100px] text-white/90 block mt-2 md:mt-4">
              For Modern Businesses
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-xl md:text-2xl lg:text-3xl text-white/80 max-w-5xl mx-auto mb-12 leading-relaxed font-light"
          >
            GLMR Technologies combines <span className="font-semibold text-white">high-performance websites</span>, <span className="font-semibold text-white">data-driven marketing</span>, and <span className="font-semibold text-white">intelligent automation</span> to help businesses <span className="font-semibold text-[#00E5FF]">grow faster</span> and <span className="font-semibold text-[#7A5FFF]">scale smarter</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-24"
          >
            <button className="relative group px-10 py-5 text-lg font-semibold text-white bg-gradient-to-r from-[#7A5FFF] to-[#00E5FF] rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(0,229,255,0.4)] w-full sm:w-auto flex items-center justify-center gap-3">
              <span className="relative z-10 flex items-center gap-2">
                Get Free Growth Consultation
                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            </button>
            <button className="px-10 py-5 text-lg font-semibold text-white border border-white/20 rounded-full hover:bg-white/10 transition-all w-full sm:w-auto backdrop-blur-sm hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]">
              View Our Work
            </button>
          </motion.div>
        </motion.div>

        {/* Trust Badges with Parallax */}
        <motion.div
          style={{ y: badgesY }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.0 }}
          className="w-full max-w-5xl mx-auto pt-12 border-t border-white/10 bg-black/20 backdrop-blur-md rounded-3xl p-8 shadow-[0_0_50px_rgba(0,0,0,0.5)]"
        >
          <p className="text-sm text-[#00E5FF] mb-8 uppercase tracking-[0.2em] font-bold">Trusted by industry leaders</p>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6">
            {[
              '1200+ Businesses Supported',
              'ROI Driven Strategies',
              'Automation Systems',
              'Conversion Focused Websites'
            ].map((badge, i) => (
              <div key={i} className="flex items-center gap-3 text-sm md:text-base text-white/80 font-medium">
                <CheckCircle2 className="w-5 h-5 text-[#7A5FFF]" />
                <span>{badge}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
