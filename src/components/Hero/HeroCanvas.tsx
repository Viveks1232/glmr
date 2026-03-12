import { useEffect, useRef, useCallback } from 'react';
import { type MotionValue, useMotionValueEvent } from 'motion/react';

const TOTAL_FRAMES = 240;
const frameSrc = (n: number) =>
  `/images/hero/ezgif-frame-${String(n).padStart(3, '0')}.jpg`;

interface HeroCanvasProps {
  /** Framer Motion value (0→1) driven by useScroll */
  scrollProgress: MotionValue<number>;
}

export default function HeroCanvas({ scrollProgress }: HeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const loadedRef = useRef<boolean[]>(Array(TOTAL_FRAMES).fill(false));
  const currentFrameRef = useRef(0);

  // ---------- draw a specific 0-indexed frame ----------
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const img = imagesRef.current[index];
    if (!img || !loadedRef.current[index]) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // native canvas dimensions (device pixels)
    const cw = canvas.width;
    const ch = canvas.height;
    if (cw === 0 || ch === 0) return;

    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const canvasAspect = cw / ch;
    const imgAspect = iw / ih;

    let sx = 0, sy = 0, sw = iw, sh = ih;
    if (imgAspect > canvasAspect) {
      sw = ih * canvasAspect;
      sx = (iw - sw) / 2;
    } else {
      sh = iw / canvasAspect;
      sy = (ih - sh) / 2;
    }

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch);
  }, []);

  // ---------- pre-load all frames ----------
  useEffect(() => {
    const imgs: HTMLImageElement[] = Array(TOTAL_FRAMES);
    
    // Prioritize first 10 frames for immediate visual feedback
    const loadFrame = (i: number) => {
      return new Promise<void>((resolve) => {
        const img = new Image();
        const idx = i - 1;
        img.onload = () => {
          loadedRef.current[idx] = true;
          if (idx === currentFrameRef.current) drawFrame(idx);
          resolve();
        };
        img.onerror = () => {
          console.error(`Failed to load frame ${i}`);
          resolve(); // Resolve anyway to not block
        };
        img.src = frameSrc(i);
        imgs[idx] = img;
      });
    };

    const loadAll = async () => {
      // 1. Load the very first frame immediately
      await loadFrame(1);
      
      // 2. Load the next 9 frames in parallel
      const priorityFrames = [];
      for (let i = 2; i <= 10; i++) priorityFrames.push(loadFrame(i));
      await Promise.all(priorityFrames);

      // 3. Load the rest in background
      for (let i = 11; i <= TOTAL_FRAMES; i++) {
        loadFrame(i); // don't await, just kick off
      }
    };

    loadAll();
    imagesRef.current = imgs;
  }, [drawFrame]);

  // ---------- size canvas to container via ResizeObserver ----------
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !canvas.parentElement) return;

    const dpr = window.devicePixelRatio || 1;
    const resize = (w: number, h: number) => {
      canvas.width  = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width  = `${w}px`;
      canvas.style.height = `${h}px`;
      drawFrame(currentFrameRef.current);
    };

    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      resize(width, height);
    });

    const { width, height } = canvas.parentElement.getBoundingClientRect();
    resize(width, height);
    ro.observe(canvas.parentElement);
    return () => ro.disconnect();
  }, [drawFrame]);

  // ---------- react to scroll progress ----------
  useMotionValueEvent(scrollProgress, 'change', (v) => {
    const idx = Math.min(
      TOTAL_FRAMES - 1,
      Math.max(0, Math.floor(v * (TOTAL_FRAMES - 1)))
    );
    if (idx !== currentFrameRef.current) {
      currentFrameRef.current = idx;
      drawFrame(idx);
    }
  });

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0"
      aria-hidden="true"
    />
  );
}
