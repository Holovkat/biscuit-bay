import React, { useEffect, useRef } from 'react';
import type { IcingSnowCanvasProps } from '../types/village';

/**
 * Layer 6 — Non-interactive HTML5 Canvas overlay for icing-sugar snow,
 * twilight sparkles, and celebratory Southern Cross Christmas fireworks.
 * Owned by Coast & Atmosphere Builder (TASK-2).
 */
export const IcingSnowCanvas: React.FC<IcingSnowCanvasProps> = ({
  timeOfDay,
  snowEnabled,
  fireworksActive,
  reducedMotion,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = canvas.clientWidth || 1600;
    canvas.height = canvas.clientHeight || 900;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, [timeOfDay, snowEnabled, fireworksActive, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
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
