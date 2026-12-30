import React, { useEffect, useRef } from 'react';

export const GlobalWaterLayer: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let startTimer: ReturnType<typeof setTimeout>;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let cachedBgGrad = ctx.createRadialGradient(
      width * 0.5,
      height * 0.32,
      60,
      width * 0.5,
      height * 0.5,
      width * 0.8
    );
    cachedBgGrad.addColorStop(0, 'rgba(224, 242, 254, 0.55)');
    cachedBgGrad.addColorStop(0.6, 'rgba(240, 249, 255, 0.3)');
    cachedBgGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      cachedBgGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.32,
        60,
        width * 0.5,
        height * 0.5,
        width * 0.8
      );
      cachedBgGrad.addColorStop(0, 'rgba(224, 242, 254, 0.55)');
      cachedBgGrad.addColorStop(0.6, 'rgba(240, 249, 255, 0.3)');
      cachedBgGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    };
    window.addEventListener('resize', handleResize);

    // Rising H2 micro-bubbles across the entire viewport (lighter on mobile for 60fps)
    const bubbleCount = width < 640 ? 14 : 32;
    const bubbles = Array.from({ length: bubbleCount }, () => {
      const r = Math.random() * 3.8 + 1.5;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r,
        baseR: r,
        vy: -(Math.random() * 0.55 + 0.22),
        vx: (Math.random() - 0.5) * 0.25,
        phase: Math.random() * Math.PI * 2,
        alpha: Math.random() * 0.28 + 0.12,
      };
    });

    // Cursor follower & water droplet trail
    const cursor = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
      active: false,
    };

    const trailDrops: Array<{
      x: number;
      y: number;
      r: number;
      vy: number;
      alpha: number;
    }> = [];

    const ripples: Array<{
      x: number;
      y: number;
      r: number;
      maxR: number;
      alpha: number;
    }> = [];

    let waveOffset = 0;
    let lastTrailTime = 0;
    let lastHoverRippleTime = 0;

    const spawnRipple = (x: number, y: number, maxR = 120) => {
      ripples.push({ x, y, r: 8, maxR, alpha: 0.42 });
      if (ripples.length > 16) ripples.shift();
    };

    const handleMouseMove = (e: MouseEvent) => {
      cursor.targetX = e.clientX;
      cursor.targetY = e.clientY;
      cursor.active = true;

      const now = performance.now();
      if (isFinePointer && now - lastTrailTime > 38) {
        trailDrops.push({
          x: e.clientX + (Math.random() - 0.5) * 8,
          y: e.clientY + (Math.random() - 0.5) * 8,
          r: Math.random() * 3.2 + 2,
          vy: -0.45 - Math.random() * 0.3,
          alpha: 0.5,
        });
        if (trailDrops.length > 26) trailDrops.shift();
        lastTrailTime = now;
      }

      if (now - lastHoverRippleTime > 220) {
        spawnRipple(e.clientX, e.clientY, 75);
        lastHoverRippleTime = now;
      }
    };

    const handleClick = (e: MouseEvent) => {
      spawnRipple(e.clientX, e.clientY, 165);
    };

    const handleMouseLeave = () => {
      cursor.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('click', handleClick, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    let lastFrameTime = 0;
    const render = (now = 0) => {
      if (document.hidden || prefersReducedMotion) {
        animId = requestAnimationFrame(render);
        return;
      }
      // Throttle to ~30fps to keep main thread responsive on mobile
      if (now - lastFrameTime < 32) {
        animId = requestAnimationFrame(render);
        return;
      }
      lastFrameTime = now;
      ctx.clearRect(0, 0, width, height);

      // 1. Hero-style pure-water radial gradient glow (cached)
      ctx.fillStyle = cachedBgGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Layered translucent flowing water waves (Hero background across whole site)
      waveOffset += 0.014;
      const waveConfigs = [
        { base: 0.74, amp: 18, freq: 0.0028, speed: 1, fill: 'rgba(14, 165, 233, 0.055)', stroke: 'rgba(2, 132, 199, 0.16)' },
        { base: 0.81, amp: 15, freq: 0.0036, speed: -0.8, fill: 'rgba(56, 189, 248, 0.065)', stroke: 'rgba(14, 165, 233, 0.13)' },
        { base: 0.88, amp: 12, freq: 0.0045, speed: 1.25, fill: 'rgba(2, 132, 199, 0.07)', stroke: 'rgba(56, 189, 248, 0.11)' },
      ];

      waveConfigs.forEach((wc, w) => {
        ctx.beginPath();
        const baseHeight = height * wc.base;
        ctx.moveTo(0, height);
        ctx.lineTo(0, baseHeight);

        for (let x = 0; x <= width; x += 28) {
          const wave1 = Math.sin(x * wc.freq + waveOffset * wc.speed + w) * wc.amp;
          const wave2 = Math.cos(x * (wc.freq * 1.6) - waveOffset * 0.9) * (wc.amp * 0.45);

          let distModifier = 0;
          if (cursor.active) {
            const dist = Math.abs(x - cursor.targetX);
            if (dist < 180) {
              distModifier = Math.cos((dist / 180) * (Math.PI / 2)) * 14;
            }
          }

          ctx.lineTo(x, baseHeight + wave1 + wave2 + distModifier);
        }

        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = wc.fill;
        ctx.fill();

        ctx.strokeStyle = wc.stroke;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      });

      // 3. Global rising H2 micro-bubbles
      for (const b of bubbles) {
        b.phase += 0.025;
        b.x += b.vx + Math.sin(b.phase) * 0.22;
        b.y += b.vy;

        if (b.y < -15) {
          b.y = height + 15;
          b.x = Math.random() * width;
        }
        if (b.x < -10) b.x = width + 10;
        if (b.x > width + 10) b.x = -10;

        b.r = b.baseR + Math.sin(b.phase * 1.4) * 0.35;

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(56, 189, 248, ${b.alpha * 0.5})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(2, 132, 199, ${b.alpha * 0.75})`;
        ctx.lineWidth = 0.7;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(b.x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.26, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.88, b.alpha + 0.35)})`;
        ctx.fill();
      }

      // 4. Smooth water cursor aura (desktop/fine pointer)
      if (isFinePointer && cursor.active) {
        cursor.x += (cursor.targetX - cursor.x) * 0.2;
        cursor.y += (cursor.targetY - cursor.y) * 0.2;

        ctx.beginPath();
        ctx.arc(cursor.x, cursor.y, 18, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(14, 165, 233, 0.35)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        const grad = ctx.createRadialGradient(cursor.x, cursor.y, 1, cursor.x, cursor.y, 16);
        grad.addColorStop(0, 'rgba(56, 189, 248, 0.22)');
        grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cursor.x, cursor.y, 16, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Fading cursor water-droplet trail
      for (let i = trailDrops.length - 1; i >= 0; i--) {
        const d = trailDrops[i];
        d.y += d.vy;
        d.r *= 0.985;
        d.alpha *= 0.92;

        if (d.alpha < 0.03) {
          trailDrops.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(14, 165, 233, ${d.alpha * 0.45})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(2, 132, 199, ${d.alpha * 0.7})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      // 6. Expanding concentric water ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 2.0;
        rp.alpha *= 0.955;

        if (rp.alpha < 0.015 || rp.r >= rp.maxR) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(14, 165, 233, ${rp.alpha})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        if (rp.r > 20) {
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.r * 0.58, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(56, 189, 248, ${rp.alpha * 0.55})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      animId = requestAnimationFrame(render);
    };

    // Defer animation start until after initial FCP/LCP paint
    startTimer = setTimeout(() => {
      animId = requestAnimationFrame(render);
    }, 650);

    return () => {
      clearTimeout(startTimer);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      aria-hidden="true"
    />
  );
};
