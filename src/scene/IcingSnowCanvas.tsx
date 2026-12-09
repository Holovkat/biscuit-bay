import React, { useEffect, useRef } from 'react';
import type { IcingSnowCanvasProps, TimeOfDay } from '../types/village';

interface AmbientSparkle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  phase: number;
  speed: number;
}

interface SnowFlake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  swayAmp: number;
  swaySpeed: number;
  swayPhase: number;
  crystal: boolean;
  rot: number;
  rotSpeed: number;
  alpha: number;
}

interface FireworkRocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  trail: Array<{ x: number; y: number }>;
  pattern: 'chrysanthemum' | 'willow' | 'starburst';
}

interface FireworkSpark {
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  vx: number;
  vy: number;
  color: string;
  secondaryColor: string;
  alpha: number;
  decay: number;
  size: number;
  gravity: number;
  drag: number;
  twinklePhase: number;
}

interface FireworkFlash {
  x: number;
  y: number;
  r: number;
  alpha: number;
  color: string;
}

const FIREWORK_PALETTES: Array<[string, string]> = [
  ['#FFD166', '#FFF8D6'], // Fairy-light gold
  ['#F27D63', '#FFC4A3'], // Twilight coral
  ['#2FD5E0', '#B5FBFF'], // Pacific surf turquoise
  ['#F24949', '#FFB0B0'], // Holly crimson
  ['#FFFFFF', '#CFE8FF'], // Southern Cross silver
];

function rand(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function drawSixPointCrystal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rot: number,
  alpha: number,
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.strokeStyle = `rgba(255, 250, 242, ${alpha.toFixed(3)})`;
  ctx.lineWidth = Math.max(0.9, r * 0.24);
  ctx.lineCap = 'round';

  for (let i = 0; i < 3; i += 1) {
    const angle = (i * Math.PI) / 3;
    const dx = Math.cos(angle) * r;
    const dy = Math.sin(angle) * r;
    ctx.beginPath();
    ctx.moveTo(-dx, -dy);
    ctx.lineTo(dx, dy);
    ctx.stroke();

    // Delicate sugar crystal side-ticks
    const tickBase = r * 0.58;
    const tickLen = r * 0.28;
    const bx = Math.cos(angle) * tickBase;
    const by = Math.sin(angle) * tickBase;
    const perp1 = angle + Math.PI / 4;
    const perp2 = angle - Math.PI / 4;

    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + Math.cos(perp1) * tickLen, by + Math.sin(perp1) * tickLen);
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + Math.cos(perp2) * tickLen, by + Math.sin(perp2) * tickLen);
    ctx.moveTo(-bx, -by);
    ctx.lineTo(-bx - Math.cos(perp1) * tickLen, -by - Math.sin(perp1) * tickLen);
    ctx.moveTo(-bx, -by);
    ctx.lineTo(-bx - Math.cos(perp2) * tickLen, -by - Math.sin(perp2) * tickLen);
    ctx.stroke();
  }

  ctx.restore();
}

function drawFourPointSparkle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  color: string,
  alpha: number,
): void {
  ctx.save();
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
  ctx.fillStyle = color;
  const k = r * 0.26;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.lineTo(x + k, y - k);
  ctx.lineTo(x + r, y);
  ctx.lineTo(x + k, y + k);
  ctx.lineTo(x, y + r);
  ctx.lineTo(x - k, y + k);
  ctx.lineTo(x - r, y);
  ctx.lineTo(x - k, y - k);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function getAmbientColor(timeOfDay: TimeOfDay): string {
  if (timeOfDay === 'arvo') return '#FFFDF2';
  if (timeOfDay === 'twilight') return '#FFE194';
  return '#DCEEFF';
}

/**
 * Layer 6 — Non-interactive HTML5 Canvas overlay for:
 *  1. Subtle ambient coastal sparkles / twilight fairy dust
 *  2. Toggleable powdered icing-sugar snow flurry ("Make It Snow!")
 *  3. Celebratory Southern Cross Harbour Fireworks (Passport Finale)
 *
 * Crisp devicePixelRatio scaling, ResizeObserver responsiveness, and reduced-motion respect.
 * Owned by Coast & Atmosphere Builder (TASK-2).
 */
export const IcingSnowCanvas: React.FC<IcingSnowCanvasProps> = ({
  timeOfDay,
  snowEnabled,
  fireworksActive,
  fireworksPulse = 0,
  reducedMotion,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Keep latest reactive props in a ref so the RAF loop transitions smoothly without resets
  const propsRef = useRef({
    timeOfDay,
    snowEnabled,
    fireworksActive,
    fireworksPulse,
    reducedMotion,
  });
  propsRef.current = { timeOfDay, snowEnabled, fireworksActive, fireworksPulse, reducedMotion };

  // Trigger a clean static repaint when reducedMotion is active and props change
  const repaintStaticRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = Math.max(1, canvas.clientWidth || window.innerWidth || 1600);
    let height = Math.max(1, canvas.clientHeight || window.innerHeight || 900);
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resizeCanvas = () => {
      const nextW = Math.max(1, canvas.clientWidth || window.innerWidth || 1600);
      const nextH = Math.max(1, canvas.clientHeight || window.innerHeight || 900);
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      width = nextW;
      height = nextH;
      dpr = nextDpr;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();

    const makeAmbient = (): AmbientSparkle => ({
      x: rand(0, width),
      y: rand(height * 0.14, height * 0.88),
      r: rand(2.2, 4.8),
      vx: rand(-6, 8),
      vy: rand(-7, -2),
      phase: rand(0, Math.PI * 2),
      speed: rand(1.1, 2.4),
    });

    const makeFlake = (randomY: boolean): SnowFlake => {
      const crystal = Math.random() < 0.22;
      return {
        x: rand(-20, width + 20),
        y: randomY ? rand(-10, height + 10) : rand(-36, -6),
        r: crystal ? rand(3.8, 6.4) : rand(1.4, 3.6),
        vy: crystal ? rand(26, 46) : rand(32, 68),
        vx: rand(-12, 16),
        swayAmp: rand(12, 34),
        swaySpeed: rand(0.9, 2.0),
        swayPhase: rand(0, Math.PI * 2),
        crystal,
        rot: rand(0, Math.PI * 2),
        rotSpeed: rand(-0.9, 0.9),
        alpha: rand(0.55, 0.95),
      };
    };

    const ambient: AmbientSparkle[] = Array.from({ length: 24 }, makeAmbient);
    const snowflakes: SnowFlake[] = [];
    const rockets: FireworkRocket[] = [];
    const sparks: FireworkSpark[] = [];
    const flashes: FireworkFlash[] = [];

    let snowOpacity = propsRef.current.snowEnabled ? 1 : 0;
    let prevSnowEnabled = propsRef.current.snowEnabled;
    let prevFireworksActive = propsRef.current.fireworksActive;
    let prevFireworksPulse = propsRef.current.fireworksPulse;
    let nextRocketTimer = 0.2;

    const targetFlakeCount = () => Math.min(135, Math.max(58, Math.round((width * height) / 11500)));

    const seedSnowflakes = () => {
      const count = targetFlakeCount();
      while (snowflakes.length < count) {
        snowflakes.push(makeFlake(true));
      }
    };

    if (propsRef.current.snowEnabled) {
      seedSnowflakes();
    }

    const detonateFirework = (
      x: number,
      y: number,
      pattern: FireworkRocket['pattern'],
      paletteIndex?: number,
    ) => {
      const [primary, secondary] =
        FIREWORK_PALETTES[
          paletteIndex !== undefined
            ? paletteIndex % FIREWORK_PALETTES.length
            : Math.floor(Math.random() * FIREWORK_PALETTES.length)
        ];

      flashes.push({
        x,
        y,
        r: rand(34, 56),
        alpha: 0.95,
        color: secondary,
      });

      const count = pattern === 'starburst' ? 58 : pattern === 'willow' ? 54 : 68;
      for (let i = 0; i < count; i += 1) {
        const angle = (i / count) * Math.PI * 2 + rand(-0.05, 0.05);
        let speed: number;
        if (pattern === 'starburst') {
          // 5-pointed Southern Cross star silhouette bursts
          const starMod = i % 2 === 0 ? 1.28 : 0.6;
          speed = rand(165, 255) * starMod;
        } else if (pattern === 'willow') {
          speed = rand(105, 210);
        } else {
          speed = rand(135, 285) * (i % 3 === 0 ? 0.62 : 1);
        }

        sparks.push({
          x,
          y,
          prevX: x,
          prevY: y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: i % 4 === 0 ? secondary : primary,
          secondaryColor: secondary,
          alpha: 1,
          decay: pattern === 'willow' ? rand(0.26, 0.42) : rand(0.32, 0.52),
          size: rand(2.6, 4.4),
          gravity: pattern === 'willow' ? 92 : 64,
          drag: pattern === 'willow' ? 0.974 : 0.964,
          twinklePhase: rand(0, Math.PI * 2),
        });
      }
    };

    const launchRocket = () => {
      const patterns: FireworkRocket['pattern'][] = ['chrysanthemum', 'willow', 'starburst'];
      const pattern = patterns[Math.floor(Math.random() * patterns.length)];
      const [primary] =
        FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];
      const startX = rand(width * 0.16, width * 0.84);
      const startY = rand(height * 0.74, height * 0.82);
      const targetY = rand(height * 0.13, height * 0.44);
      rockets.push({
        x: startX,
        y: startY,
        vx: rand(-34, 34),
        vy: -rand(340, 460),
        targetY,
        color: primary,
        trail: [{ x: startX, y: startY }],
        pattern,
      });
    };

    const triggerOpeningSalvo = () => {
      // Immediate 3-burst celebration across upper Biscuit Bay sky
      detonateFirework(width * 0.26, height * 0.23, 'chrysanthemum', 0);
      detonateFirework(width * 0.52, height * 0.16, 'starburst', 1);
      detonateFirework(width * 0.74, height * 0.22, 'willow', 2);
      launchRocket();
      launchRocket();
      nextRocketTimer = 0.38;
    };

    if (propsRef.current.fireworksActive && !propsRef.current.reducedMotion) {
      triggerOpeningSalvo();
    }

    /** Calm static frame renderer for prefers-reduced-motion */
    const drawStaticReducedMotionFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const { timeOfDay: tod, snowEnabled: snow, fireworksActive: fw } = propsRef.current;

      // Subtle stationary twilight/sea-spray sparkles
      const ambientCol = getAmbientColor(tod);
      for (let i = 0; i < 16; i += 1) {
        const sx = ((i * 197 + 83) % 94 + 3) * 0.01 * width;
        const sy = ((i * 131 + 41) % 72 + 12) * 0.01 * height;
        drawFourPointSparkle(ctx, sx, sy, 3.2 + (i % 3), ambientCol, tod === 'arvo' ? 0.38 : 0.55);
      }

      // Gentle stationary icing-sugar snowflakes if enabled
      if (snow) {
        const count = Math.min(72, Math.max(36, Math.round((width * height) / 18000)));
        for (let i = 0; i < count; i += 1) {
          const fx = ((i * 173 + 29) % 98 + 1) * 0.01 * width;
          const fy = ((i * 227 + 53) % 94 + 3) * 0.01 * height;
          if (i % 4 === 0) {
            drawSixPointCrystal(ctx, fx, fy, 4.8, (i * 0.6) % Math.PI, 0.8);
          } else {
            ctx.beginPath();
            ctx.arc(fx, fy, 1.8 + (i % 3) * 0.7, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255, 250, 242, 0.78)';
            ctx.fill();
          }
        }
      }

      // Static celebratory Southern Cross starburst tableau if fireworks active
      if (fw) {
        const bursts = [
          { cx: width * 0.28, cy: height * 0.24, r: 58, col: '#FFD166', sec: '#FFF8D6' },
          { cx: width * 0.52, cy: height * 0.18, r: 66, col: '#F27D63', sec: '#FFE0B5' },
          { cx: width * 0.73, cy: height * 0.26, r: 54, col: '#2FD5E0', sec: '#E0FCFF' },
        ];
        bursts.forEach((b) => {
          const grad = ctx.createRadialGradient(b.cx, b.cy, 2, b.cx, b.cy, b.r * 0.7);
          grad.addColorStop(0, b.sec);
          grad.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(b.cx, b.cy, b.r * 0.7, 0, Math.PI * 2);
          ctx.fill();

          for (let k = 0; k < 20; k += 1) {
            const ang = (k / 20) * Math.PI * 2;
            const len = b.r * (k % 2 === 0 ? 1 : 0.64);
            const ex = b.cx + Math.cos(ang) * len;
            const ey = b.cy + Math.sin(ang) * len;
            ctx.strokeStyle = k % 3 === 0 ? b.sec : b.col;
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.moveTo(b.cx + Math.cos(ang) * 8, b.cy + Math.sin(ang) * 8);
            ctx.lineTo(ex, ey);
            ctx.stroke();
            drawFourPointSparkle(ctx, ex, ey, 3.6, b.sec, 0.9);
          }
        });
      }
    };

    repaintStaticRef.current = drawStaticReducedMotionFrame;

    const mediaQuery =
      typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    let rafId = 0;
    let lastTime = performance.now();
    let lastStaticKey = '';

    const frame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const {
        timeOfDay: tod,
        snowEnabled: snow,
        fireworksActive: fw,
        fireworksPulse: fwPulse,
        reducedMotion: propReduced,
      } = propsRef.current;

      const isReduced = propReduced || Boolean(mediaQuery?.matches);
      if (isReduced) {
        const nextKey = `${width}x${height}:${tod}:${snow}:${fw}`;
        if (nextKey !== lastStaticKey) {
          drawStaticReducedMotionFrame();
          lastStaticKey = nextKey;
        }
        rafId = window.requestAnimationFrame(frame);
        return;
      }
      lastStaticKey = '';

      // React to live prop transitions without tearing down active trails
      if (snow && !prevSnowEnabled) {
        seedSnowflakes();
      }
      prevSnowEnabled = snow;

      if (fw && (!prevFireworksActive || fwPulse !== prevFireworksPulse)) {
        triggerOpeningSalvo();
      }
      prevFireworksActive = fw;
      prevFireworksPulse = fwPulse;

      ctx.clearRect(0, 0, width, height);

      // 1. Ambient twilight sparkles & sea-spray glints
      const ambientColor = getAmbientColor(tod);
      const ambientMaxAlpha = tod === 'arvo' ? 0.42 : tod === 'twilight' ? 0.62 : 0.56;
      for (let i = 0; i < ambient.length; i += 1) {
        const sp = ambient[i];
        sp.phase += dt * sp.speed;
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;

        if (sp.y < height * 0.08) {
          sp.y = height * 0.86;
          sp.x = rand(0, width);
        }
        if (sp.x < -12) sp.x = width + 12;
        if (sp.x > width + 12) sp.x = -12;

        const pulse = 0.5 + 0.5 * Math.sin(sp.phase);
        const alpha = pulse * pulse * ambientMaxAlpha;
        if (alpha > 0.04) {
          drawFourPointSparkle(ctx, sp.x, sp.y, sp.r * (0.7 + 0.45 * pulse), ambientColor, alpha);
        }
      }

      // 2. Toggleable powdered icing-sugar snow flurry
      const targetSnowOpacity = snow ? 1 : 0;
      snowOpacity += (targetSnowOpacity - snowOpacity) * Math.min(1, dt * 3.5);

      if (snowOpacity > 0.015) {
        if (snow && snowflakes.length < targetFlakeCount()) {
          snowflakes.push(makeFlake(false));
        }

        for (let i = snowflakes.length - 1; i >= 0; i -= 1) {
          const f = snowflakes[i];
          f.swayPhase += dt * f.swaySpeed;
          f.x += (f.vx + Math.sin(f.swayPhase) * f.swayAmp) * dt;
          f.y += f.vy * dt;
          f.rot += f.rotSpeed * dt;

          if (f.y > height + 18) {
            if (snow) {
              snowflakes[i] = makeFlake(false);
            } else {
              snowflakes.splice(i, 1);
              continue;
            }
          }
          if (f.x < -28) f.x = width + 24;
          if (f.x > width + 28) f.x = -24;

          const alpha = f.alpha * snowOpacity;
          if (f.crystal) {
            drawSixPointCrystal(ctx, f.x, f.y, f.r, f.rot, alpha);
          } else {
            // Soft powdered icing-sugar flake with warm white glow
            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r * 1.9, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 248, 238, ${(alpha * 0.22).toFixed(3)})`;
            ctx.fill();

            ctx.beginPath();
            ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 253, 248, ${alpha.toFixed(3)})`;
            ctx.fill();
          }
        }
      } else if (!snow && snowflakes.length > 0) {
        snowflakes.length = 0;
      }

      // 3. Southern Cross Harbour Fireworks (Passport Finale)
      if (fw) {
        nextRocketTimer -= dt;
        if (nextRocketTimer <= 0 && rockets.length < 6) {
          launchRocket();
          if (Math.random() < 0.48) {
            launchRocket();
          }
          nextRocketTimer = rand(0.36, 0.68);
        }
      }

      // Update & draw rising rockets
      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const r = rockets[i];
        r.x += r.vx * dt;
        r.y += r.vy * dt;
        r.vy += 120 * dt; // Slight gravity deceleration as rocket peaks

        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 10) r.trail.shift();

        // Draw luminous rocket tail
        ctx.save();
        for (let t = 1; t < r.trail.length; t += 1) {
          const p0 = r.trail[t - 1];
          const p1 = r.trail[t];
          const ratio = t / r.trail.length;
          ctx.strokeStyle = `rgba(255, 232, 160, ${(ratio * 0.85).toFixed(3)})`;
          ctx.lineWidth = 1.2 + ratio * 1.8;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
        }
        ctx.fillStyle = '#FFFDF0';
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (r.y <= r.targetY || r.vy >= -35) {
          detonateFirework(r.x, r.y, r.pattern);
          rockets.splice(i, 1);
        }
      }

      // Update & draw detonation bloom flashes
      for (let i = flashes.length - 1; i >= 0; i -= 1) {
        const fl = flashes[i];
        fl.alpha -= dt * 3.1;
        fl.r += dt * 45;
        if (fl.alpha <= 0.01) {
          flashes.splice(i, 1);
          continue;
        }
        const grad = ctx.createRadialGradient(fl.x, fl.y, 1, fl.x, fl.y, fl.r);
        grad.addColorStop(0, `rgba(255, 253, 240, ${fl.alpha.toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(255, 214, 120, ${(fl.alpha * 0.45).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(255, 214, 120, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(fl.x, fl.y, fl.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Update & draw burst sparks with tapered star trails
      if (sparks.length > 0) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (let i = sparks.length - 1; i >= 0; i -= 1) {
          const p = sparks[i];
          p.prevX = p.x;
          p.prevY = p.y;
          const dragPow = Math.pow(p.drag, dt * 60);
          p.vx *= dragPow;
          p.vy = p.vy * dragPow + p.gravity * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.alpha -= p.decay * dt;
          p.twinklePhase += dt * 16;

          if (p.alpha <= 0.02 || p.y > height + 40) {
            sparks.splice(i, 1);
            continue;
          }

          const twinkle = p.alpha < 0.45 ? 0.6 + 0.4 * Math.sin(p.twinklePhase) : 1;
          const drawAlpha = Math.max(0, Math.min(1, p.alpha * twinkle));

          // Luminous elongated motion trail
          const tailX = p.x - (p.x - p.prevX) * 2.4;
          const tailY = p.y - (p.y - p.prevY) * 2.4;
          ctx.globalAlpha = drawAlpha * 0.88;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = Math.max(1.3, p.size * 1.05 * drawAlpha);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();

          // Soft color halo + crisp starlight tip
          ctx.globalAlpha = drawAlpha * 0.42;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(2.0, p.size * 1.45), 0, Math.PI * 2);
          ctx.fill();

          ctx.globalAlpha = drawAlpha;
          ctx.fillStyle = p.secondaryColor;
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(1.1, p.size * 0.72), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(frame);
    };

    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            resizeCanvas();
            if (propsRef.current.reducedMotion || mediaQuery?.matches) {
              drawStaticReducedMotionFrame();
            }
          })
        : null;
    observer?.observe(canvas);

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      repaintStaticRef.current = null;
    };
  }, []);

  // Ensure immediate static update when reducedMotion is active and props toggle
  useEffect(() => {
    if (reducedMotion && repaintStaticRef.current) {
      repaintStaticRef.current();
    }
  }, [timeOfDay, snowEnabled, fireworksActive, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-time-of-day={timeOfDay}
      data-snow-enabled={snowEnabled}
      data-fireworks-active={fireworksActive}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 'var(--z-canvas)',
      }}
    />
  );
};
