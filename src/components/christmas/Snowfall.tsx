import { useEffect, useRef } from 'react';
import { useFestive } from '../../contexts/FestiveContext';
import { useTheme } from '../../contexts/ThemeContext';

interface Flake {
  x: number;
  y: number;
  r: number;
  speedY: number;
  speedX: number;
  swayPhase: number;
  swayAmp: number;
  swayFreq: number;
  alpha: number;
  crystal: boolean;
  rot: number;
  rotSpeed: number;
}

function createCrystalSprite(rgb: string, dpr: number): HTMLCanvasElement {
  const size = 24;
  const off = document.createElement('canvas');
  off.width = Math.ceil(size * dpr);
  off.height = Math.ceil(size * dpr);
  const octx = off.getContext('2d');
  if (!octx) return off;

  octx.scale(dpr, dpr);
  octx.strokeStyle = `rgb(${rgb})`;
  octx.lineWidth = 1.15;
  octx.lineCap = 'round';
  const cx = size / 2;
  const cy = size / 2;
  const radius = 8.5;

  octx.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    octx.moveTo(cx, cy);
    octx.lineTo(cx + cos * radius, cy + sin * radius);
    const bx = cx + cos * radius * 0.62;
    const by = cy + sin * radius * 0.62;
    const tick = radius * 0.3;
    octx.moveTo(bx, by);
    octx.lineTo(bx + Math.cos(angle + 0.58) * tick, by + Math.sin(angle + 0.58) * tick);
    octx.moveTo(bx, by);
    octx.lineTo(bx + Math.cos(angle - 0.58) * tick, by + Math.sin(angle - 0.58) * tick);
  }
  octx.stroke();
  return off;
}

function createFlake(width: number, height: number, randomY: boolean): Flake {
  const crystal = Math.random() < 0.24;
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -12,
    r: crystal ? 3.2 + Math.random() * 2.8 : 1.0 + Math.random() * 1.9,
    speedY: 16 + Math.random() * 24,
    speedX: -4 + Math.random() * 8,
    swayPhase: Math.random() * Math.PI * 2,
    swayAmp: 10 + Math.random() * 18,
    swayFreq: 0.4 + Math.random() * 0.5,
    alpha: crystal ? 0.34 + Math.random() * 0.28 : 0.28 + Math.random() * 0.34,
    crystal,
    rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.45,
  };
}

/**
 * Calm, retina-crisp canvas snowfall adapted for both warm-paper light mode
 * and midnight-slate dark mode. Pre-renders crystal sprites for zero-jank
 * mobile/tablet compositing and ignores small mobile URL-bar height jitter.
 */
export function Snowfall() {
  const { snowEnabled } = useFestive();
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    if (!snowEnabled) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let lastWidth = width;
    let lastHeight = height;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let flakes: Flake[] = [];
    let rafId = 0;
    let lastTime = performance.now();
    let paused = document.hidden || reducedMotion;

    let lightSprite = createCrystalSprite('128, 166, 198', dpr);
    let darkSprite = createCrystalSprite('230, 242, 252', dpr);

    const flakeCount = () => (width < 640 ? 20 : width < 1024 ? 30 : 40);

    const resize = (force = false) => {
      const nextWidth = window.innerWidth;
      const nextHeight = window.innerHeight;
      const widthChanged = Math.abs(nextWidth - lastWidth) > 2;
      const heightChangedSignificantly = Math.abs(nextHeight - lastHeight) > 120;

      // Ignore tiny mobile browser address-bar height shifts so canvas never flashes mid-scroll
      if (!force && !widthChanged && !heightChangedSignificantly) {
        return;
      }

      if (widthChanged && lastWidth > 0 && flakes.length > 0) {
        const scaleX = nextWidth / lastWidth;
        for (let i = 0; i < flakes.length; i++) {
          flakes[i]!.x *= scaleX;
        }
      }

      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      if (nextDpr !== dpr) {
        dpr = nextDpr;
        lightSprite = createCrystalSprite('128, 166, 198', dpr);
        darkSprite = createCrystalSprite('230, 242, 252', dpr);
      }

      width = nextWidth;
      height = nextHeight;
      lastWidth = nextWidth;
      lastHeight = nextHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (reducedMotion) {
        ctx.clearRect(0, 0, width, height);
        return;
      }

      const target = flakeCount();
      if (flakes.length < target) {
        while (flakes.length < target) {
          flakes.push(createFlake(width, height, true));
        }
      } else if (flakes.length > target) {
        flakes = flakes.slice(0, target);
      }
    };

    const syncPausedState = () => {
      paused = document.hidden || reducedMotion;
      if (reducedMotion) {
        ctx.clearRect(0, 0, width, height);
      } else if (!paused) {
        lastTime = performance.now();
      }
    };

    const onVisibility = () => syncPausedState();
    const onResize = () => resize(false);

    const onMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      syncPausedState();
      if (!reducedMotion) {
        resize(true);
      }
    };

    const draw = (now: number) => {
      rafId = window.requestAnimationFrame(draw);
      if (paused) return;

      const dt = Math.min((now - lastTime) / 1000, 0.04);
      lastTime = now;
      const t = now * 0.001;

      ctx.clearRect(0, 0, width, height);

      const isDark = themeRef.current === 'dark';
      const rgb = isDark ? '230, 242, 252' : '128, 166, 198';
      const sprite = isDark ? darkSprite : lightSprite;
      ctx.fillStyle = `rgb(${rgb})`;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i]!;
        f.y += f.speedY * dt;
        f.x += f.speedX * dt + Math.sin(t * f.swayFreq + f.swayPhase) * f.swayAmp * dt;
        f.rot += f.rotSpeed * dt;

        if (f.y > height + 14) {
          flakes[i] = createFlake(width, height, false);
          continue;
        }
        if (f.x < -14) f.x = width + 12;
        if (f.x > width + 14) f.x = -12;

        ctx.globalAlpha = isDark ? f.alpha : f.alpha * 0.85;
        if (f.crystal) {
          const drawSize = f.r * 2.8;
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.rotate(f.rot);
          ctx.drawImage(sprite, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    resize(true);
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    motionQuery.addEventListener('change', onMotionChange);
    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, [snowEnabled]);

  if (!snowEnabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 select-none [transform:translate3d(0,0,0)]"
    />
  );
}
