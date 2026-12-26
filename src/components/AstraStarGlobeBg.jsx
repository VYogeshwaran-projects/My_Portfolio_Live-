
import React, { useEffect, useRef } from "react";

export default function AstraStarGlobeBg() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animationId;
    let stars = [];
    let shootingStars = [];
    let lastShot = 0;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const mouse = {
      x: -1000,
      y: -1000,
      active: false,
    };

    const random = (min, max) =>
      Math.random() * (max - min) + min;

    class Star {
      constructor(galaxy = false) {
        this.galaxy = galaxy;
        this.reset();
      }

      reset() {
        if (this.galaxy) {
          // Curved galaxy across the upper screen
          const angle = random(0.12, Math.PI - 0.12);

          const radiusX =
            width * 0.65 + random(-60, 60);

          const radiusY =
            height * 0.48 + random(-45, 45);

          this.baseX =
            width / 2 + Math.cos(angle) * radiusX;

          this.baseY =
            height * 0.63 - Math.sin(angle) * radiusY;
        } else {
          this.baseX = random(0, width);
          this.baseY = random(0, height);
        }

        this.x = this.baseX;
        this.y = this.baseY;

        this.size = this.galaxy
          ? random(0.4, 1.7)
          : random(0.2, 1.3);

        this.opacity = random(0.25, 0.95);
        this.phase = random(0, Math.PI * 2);
        this.speed = random(0.4, 1.4);
        this.depth = random(0.3, 1);

        const colors = [
          "255, 255, 255",
          "147, 197, 253",
          "96, 165, 250",
          "56, 189, 248",
          "167, 139, 250",
        ];

        this.color =
          colors[Math.floor(Math.random() * colors.length)];
      }

      update(time) {
        let targetX = this.baseX;
        let targetY = this.baseY;

        if (!reducedMotion) {
          // Continuous smooth floating motion
          targetX +=
            Math.sin(time * 0.0005 * this.speed + this.phase) *
            5 * this.depth;

          targetY +=
            Math.cos(time * 0.0004 * this.speed + this.phase) *
            4 * this.depth;

          if (mouse.active) {
            const dx = targetX - mouse.x;
            const dy = targetY - mouse.y;

            const distance = Math.hypot(dx, dy);
            const radius = 190;

            if (distance < radius && distance > 0.01) {
              const force = 1 - distance / radius;
              const movement = force * 65 * this.depth;

              targetX += (dx / distance) * movement;
              targetY += (dy / distance) * movement;
            }
          }
        }

        // Smoothly return to original position
        this.x += (targetX - this.x) * 0.065;
        this.y += (targetY - this.y) * 0.065;
      }

      draw(time) {
        const twinkle = reducedMotion
          ? 0
          : Math.sin(
              time * 0.0015 * this.speed + this.phase
            ) * 0.25;

        const alpha = Math.min(
          1,
          Math.max(0.1, this.opacity + twinkle)
        );

        ctx.beginPath();

        ctx.fillStyle =
          `rgba(${this.color}, ${alpha})`;

        ctx.arc(
          this.x,
          this.y,
          this.size,
          0,
          Math.PI * 2
        );

        ctx.fill();

        // Glow for larger stars
        if (this.size > 1.35) {
          ctx.beginPath();

          ctx.fillStyle =
            `rgba(${this.color}, ${alpha * 0.09})`;

          ctx.arc(
            this.x,
            this.y,
            this.size * 3.2,
            0,
            Math.PI * 2
          );

          ctx.fill();
        }
      }
    }

    class ShootingStar {
      constructor() {
        this.x = random(width * 0.2, width);
        this.y = random(0, height * 0.4);
        this.length = random(65, 140);
        this.speed = random(7, 12);
        this.life = 1;
      }

      update() {
        this.x -= this.speed;
        this.y += this.speed * 0.45;
        this.life -= 0.014;
      }

      draw() {
        const gradient = ctx.createLinearGradient(
          this.x,
          this.y,
          this.x + this.length,
          this.y - this.length * 0.45
        );

        gradient.addColorStop(
          0,
          `rgba(220, 240, 255, ${this.life})`
        );

        gradient.addColorStop(
          0.3,
          `rgba(96, 165, 250, ${this.life * 0.5})`
        );

        gradient.addColorStop(
          1,
          "rgba(96, 165, 250, 0)"
        );

        ctx.beginPath();
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.5;

        ctx.moveTo(this.x, this.y);

        ctx.lineTo(
          this.x + this.length,
          this.y - this.length * 0.45
        );

        ctx.stroke();
      }
    }

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      stars = [];
      shootingStars = [];

      const isMobile = width < 768;

      const backgroundCount = isMobile ? 200 : 500;
      const galaxyCount = isMobile ? 450 : 1500;

      for (let i = 0; i < backgroundCount; i++) {
        stars.push(new Star(false));
      }

      for (let i = 0; i < galaxyCount; i++) {
        stars.push(new Star(true));
      }
    };

    const handlePointerMove = (event) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      mouse.active = true;
    };

    const handlePointerLeave = () => {
      mouse.active = false;
    };

    const drawNebula = () => {
      const blueGlow = ctx.createRadialGradient(
        width * 0.35,
        height * 0.12,
        0,
        width * 0.35,
        height * 0.12,
        width * 0.55
      );

      blueGlow.addColorStop(
        0,
        "rgba(30, 64, 175, 0.13)"
      );

      blueGlow.addColorStop(
        0.5,
        "rgba(30, 58, 138, 0.05)"
      );

      blueGlow.addColorStop(1, "transparent");

      ctx.fillStyle = blueGlow;
      ctx.fillRect(0, 0, width, height);

      const purpleGlow = ctx.createRadialGradient(
        width * 0.85,
        height * 0.25,
        0,
        width * 0.85,
        height * 0.25,
        width * 0.4
      );

      purpleGlow.addColorStop(
        0,
        "rgba(109, 40, 217, 0.08)"
      );

      purpleGlow.addColorStop(1, "transparent");

      ctx.fillStyle = purpleGlow;
      ctx.fillRect(0, 0, width, height);
    };

    const animate = (time) => {
      ctx.clearRect(0, 0, width, height);

      drawNebula();

      stars.forEach((star) => {
        star.update(time);
        star.draw(time);
      });

      if (!reducedMotion) {
        if (time - lastShot > 4500) {
          shootingStars.push(new ShootingStar());
          lastShot = time;
        }

        shootingStars = shootingStars.filter(
          (star) => star.life > 0
        );

        shootingStars.forEach((star) => {
          star.update();
          if (star.life > 0) star.draw();
        });

        animationId = requestAnimationFrame(animate);
      }
    };

    const handleResize = () => {
      resizeCanvas();
      if (reducedMotion) animate(0);
    };

    resizeCanvas();

    window.addEventListener("resize", handleResize);

    window.addEventListener(
      "pointermove",
      handlePointerMove,
      { passive: true }
    );

    document.documentElement.addEventListener(
      "pointerleave",
      handlePointerLeave
    );

    window.addEventListener("blur", handlePointerLeave);

    animationId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationId);

      window.removeEventListener("resize", handleResize);

      window.removeEventListener(
        "pointermove",
        handlePointerMove
      );

      document.documentElement.removeEventListener(
        "pointerleave",
        handlePointerLeave
      );

      window.removeEventListener(
        "blur",
        handlePointerLeave
      );
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}
