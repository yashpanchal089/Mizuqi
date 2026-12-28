import React, { useEffect, useRef } from 'react';

export const HeroCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Dissolved Hydrogen (H2) micro-bubbles
    const particleCount = 55;
    const particles: Array<{
      x: number;
      y: number;
      radius: number;
      baseRadius: number;
      vx: number;
      vy: number;
      alpha: number;
      phase: number;
    }> = [];

    for (let i = 0; i < particleCount; i++) {
      const r = Math.random() * 3.5 + 1.5;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: r,
        baseRadius: r,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -Math.random() * 0.65 - 0.25,
        alpha: Math.random() * 0.35 + 0.15,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // Concentric water ripples spawned by mouse movement or clicks
    const ripples: Array<{
      x: number;
      y: number;
      radius: number;
      maxRadius: number;
      alpha: number;
    }> = [];

    let waveOffset = 0;
    let lastRippleTime = 0;
    const mouse = { x: width / 2, y: height / 2, active: false };

    const spawnRipple = (x: number, y: number, maxRadius = 110) => {
      ripples.push({
        x,
        y,
        radius: 6,
        maxRadius,
        alpha: 0.45,
      });
      if (ripples.length > 18) ripples.shift();
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;

      const now = performance.now();
      if (now - lastRippleTime > 160) {
        spawnRipple(mouse.x, mouse.y, 75);
        lastRippleTime = now;
      }
    };

    const handleClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      spawnRipple(e.clientX - rect.left, e.clientY - rect.top, 170);
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleClick);
    window.addEventListener('mouseleave', handleMouseLeave);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Soft pure-water radial gradient
      const bgGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.35,
        60,
        width * 0.5,
        height * 0.5,
        width * 0.75
      );
      bgGrad.addColorStop(0, 'rgba(224, 242, 254, 0.65)');
      bgGrad.addColorStop(0.6, 'rgba(240, 249, 255, 0.35)');
      bgGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Layered translucent flowing water waves at the bottom
      waveOffset += 0.015;
      const waveConfigs = [
        { base: 0.72, amp: 20, freq: 0.0028, speed: 1, fill: 'rgba(14, 165, 233, 0.06)', stroke: 'rgba(2, 132, 199, 0.2)' },
        { base: 0.79, amp: 16, freq: 0.0036, speed: -0.8, fill: 'rgba(56, 189, 248, 0.07)', stroke: 'rgba(14, 165, 233, 0.16)' },
        { base: 0.86, amp: 12, freq: 0.0045, speed: 1.25, fill: 'rgba(2, 132, 199, 0.08)', stroke: 'rgba(56, 189, 248, 0.14)' },
      ];

      waveConfigs.forEach((wc, w) => {
        ctx.beginPath();
        const baseHeight = height * wc.base;
        ctx.moveTo(0, height);
        ctx.lineTo(0, baseHeight);

        for (let x = 0; x <= width; x += 24) {
          const wave1 = Math.sin(x * wc.freq + waveOffset * wc.speed + w) * wc.amp;
          const wave2 = Math.cos(x * (wc.freq * 1.6) - waveOffset * 0.9) * (wc.amp * 0.45);

          let distModifier = 0;
          if (mouse.active) {
            const dist = Math.abs(x - mouse.x);
            if (dist < 180) {
              distModifier = Math.cos((dist / 180) * (Math.PI / 2)) * 16;
            }
          }

          ctx.lineTo(x, baseHeight + wave1 + wave2 + distModifier);
        }

        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = wc.fill;
        ctx.fill();

        ctx.strokeStyle = wc.stroke;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      });

      // Draw expanding concentric water ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.radius += 1.6;
        rp.alpha *= 0.965;

        if (rp.alpha < 0.015 || rp.radius >= rp.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(14, 165, 233, ${rp.alpha})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        if (rp.radius > 16) {
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.radius * 0.6, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(56, 189, 248, ${rp.alpha * 0.6})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Draw rising H2 micro-bubbles with subtle specular highlight
      particles.forEach((p) => {
        p.phase += 0.03;
        p.x += p.vx + Math.sin(p.phase) * 0.25;
        p.y += p.vy;

        if (p.y < -20) {
          p.y = height + 20;
          p.x = Math.random() * width;
        }
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        p.radius = p.baseRadius + Math.sin(p.phase * 1.5) * 0.4;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(14, 165, 233, ${p.alpha * 0.55})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(2, 132, 199, ${p.alpha * 0.8})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();

        // Specular highlight dot
        ctx.beginPath();
        ctx.arc(p.x - p.radius * 0.3, p.y - p.radius * 0.3, p.radius * 0.28, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.9, p.alpha + 0.35)})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      aria-hidden="true"
    />
  );
};
