"use client";

import { useEffect, useRef } from "react";

export default function HeroBackground3D() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Resize canvas
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    // CONFIG
    const NODE_COUNT = 55;
    const MAX_DISTANCE = 180;
    const PULSE_SPEED = 0.015;

    // Parallax state
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    window.addEventListener("mousemove", (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 40;
      targetY = (e.clientY / window.innerHeight - 0.5) * 40;
    });

    // Node class
    class Node {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;

        this.depth = Math.random() * 2 + 1;

        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;

        this.pulse = Math.random();
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

        this.pulse += PULSE_SPEED;
        if (this.pulse > 1) this.pulse = 0;
      }

      draw() {
        const glow = 3 + Math.sin(this.pulse * Math.PI) * 2;

        ctx.beginPath();
        ctx.arc(
          this.x + mouseX * (this.depth * 0.4),
          this.y + mouseY * (this.depth * 0.4),
          glow,
          0,
          Math.PI * 2
        );

        ctx.fillStyle = "rgba(0, 255, 255, 0.8)";
        ctx.shadowBlur = 20;
        ctx.shadowColor = "rgba(0, 255, 255, 1)";
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    // Padlock hologram class
    class Padlock {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 18 + 12;
        this.depth = Math.random() * 2 + 1;
        this.pulse = Math.random();
        this.speed = (Math.random() * 0.3 + 0.1) * 0.2;
      }

      update() {
        this.y -= this.speed;
        if (this.y < -50) {
          this.y = canvas.height + 50;
          this.x = Math.random() * canvas.width;
        }
        this.pulse += 0.01;
      }

      draw() {
        const px = this.x + mouseX * (this.depth * 0.4);
        const py = this.y + mouseY * (this.depth * 0.4);

        const glow = 8 + Math.sin(this.pulse) * 4;

        // Glow aura
        ctx.beginPath();
        ctx.arc(px, py, glow, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0, 255, 255, 0.15)";
        ctx.filter = "blur(8px)";
        ctx.fill();
        ctx.filter = "none";

        // Padlock body
        ctx.strokeStyle = "rgba(0, 255, 255, 0.8)";
        ctx.lineWidth = 1.5;

        ctx.strokeRect(px - this.size / 2, py, this.size, this.size * 0.7);

        // Shackle
        ctx.beginPath();
        ctx.arc(px, py, this.size * 0.45, Math.PI, 0);
        ctx.stroke();
      }
    }

    // Create nodes
    const nodes = [];
    for (let i = 0; i < NODE_COUNT; i++) nodes.push(new Node());

    // Create padlocks
    const PADLOCK_COUNT = 8;
    const padlocks = [];
    for (let i = 0; i < PADLOCK_COUNT; i++) padlocks.push(new Padlock());

    // Animation loop
    const animate = () => {
      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw padlocks
      padlocks.forEach((p) => {
        p.update();
        p.draw();
      });

      // Draw connections
      for (let i = 0; i < NODE_COUNT; i++) {
        for (let j = i + 1; j < NODE_COUNT; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < MAX_DISTANCE) {
            const alpha = 1 - dist / MAX_DISTANCE;

            ctx.strokeStyle = `rgba(0, 200, 255, ${alpha})`;
            ctx.lineWidth = 1;

            ctx.beginPath();
            ctx.moveTo(
              nodes[i].x + mouseX * (nodes[i].depth * 0.4),
              nodes[i].y + mouseY * (nodes[i].depth * 0.4)
            );
            ctx.lineTo(
              nodes[j].x + mouseX * (nodes[j].depth * 0.4),
              nodes[j].y + mouseY * (nodes[j].depth * 0.4)
            );
            ctx.stroke();

            // Pulse traveling along the line
            const t = (Math.sin(Date.now() * 0.002 + dist) + 1) / 2;
            const px =
              nodes[i].x +
              (nodes[j].x - nodes[i].x) * t +
              mouseX * (nodes[i].depth * 0.4);
            const py =
              nodes[i].y +
              (nodes[j].y - nodes[i].y) * t +
              mouseY * (nodes[i].depth * 0.4);

            ctx.beginPath();
            ctx.arc(px, py, 2, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(0, 255, 255, 0.9)";
            ctx.fill();
          }
        }
      }

      // Draw nodes
      nodes.forEach((n) => {
        n.update();
        n.draw();
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full z-[-1] opacity-80"
    />
  );
}
