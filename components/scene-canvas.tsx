"use client";

import { useEffect, useRef, useState } from "react";
import { useRecruiterMode } from "@/components/recruiter-mode";
import { withBasePath } from "@/lib/paths";

const capabilities = [
  ["Product strategy", "STRATEGY", "01", "chip-signal"],
  ["Artificial intelligence", "AI / ML", "02", "chip-insight"],
  ["Engineering", "ENGINEERING", "03", "chip-action"],
  ["Business impact", "IMPACT", "04", "chip-business"],
  ["Data analytics", "DATA", "05", "chip-data"],
  ["Product discovery", "DISCOVERY", "06", "chip-discovery"],
] as const;

export function SceneCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [selected, setSelected] = useState("AI × OPERATIONS");
  const { active: recruiterMode } = useRecruiterMode();

  useEffect(() => {
    const canvas = canvasRef.current;
    const scene = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !scene || !context) return;

    const points = Array.from({ length: 92 }, (_, index) => {
      const y = 1 - (index / 91) * 2;
      const ring = Math.sqrt(1 - y * y);
      const angle = Math.PI * (3 - Math.sqrt(5)) * index;
      return { x: Math.cos(angle) * ring, y, z: Math.sin(angle) * ring };
    });
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let frame = 0;
    let running = false;
    let visible = false;
    let pageVisible = document.visibilityState === "visible";

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      const radius = Math.min(width, height) * 0.38;
      const angleY = (reducedMotion ? 0.25 : time * 0.00012) + pointer.current.x * 0.24;
      const angleX = -0.18 + pointer.current.y * 0.2;
      const sinY = Math.sin(angleY);
      const cosY = Math.cos(angleY);
      const sinX = Math.sin(angleX);
      const cosX = Math.cos(angleX);
      const projected = points.map((point) => {
        const rotatedX = point.x * cosY - point.z * sinY;
        const rotatedZ = point.x * sinY + point.z * cosY;
        const rotatedY = point.y * cosX - rotatedZ * sinX;
        const depth = point.y * sinX + rotatedZ * cosX;
        const scale = 530 / (530 + depth * radius * 1.6);
        return {
          x: width * 0.53 + rotatedX * radius * scale,
          y: height * 0.5 + rotatedY * radius * scale,
          z: depth,
          scale,
        };
      });

      context.lineWidth = 0.7;
      for (let first = 0; first < points.length; first += 1) {
        for (let second = first + 1; second < points.length; second += 1) {
          const dx = points[first].x - points[second].x;
          const dy = points[first].y - points[second].y;
          const dz = points[first].z - points[second].z;
          if (dx * dx + dy * dy + dz * dz > 0.105) continue;
          const a = projected[first];
          const b = projected[second];
          const opacity = Math.max(0.035, (a.z + b.z + 2.2) / 8);
          context.strokeStyle = `rgba(199, 222, 169, ${opacity})`;
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
          context.stroke();
        }
      }

      projected.sort((a, b) => a.z - b.z).forEach((point) => {
        const size = Math.max(0.8, 1.8 * point.scale);
        context.fillStyle = point.z > 0.35
          ? "rgba(216, 255, 84, 0.9)"
          : `rgba(220, 229, 216, ${Math.max(0.23, (point.z + 1.5) / 2.5)})`;
        context.beginPath();
        context.arc(point.x, point.y, size, 0, Math.PI * 2);
        context.fill();
      });
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };
    const animate = (time: number) => {
      if (!running) return;
      draw(time);
      frame = requestAnimationFrame(animate);
    };
    const updateAnimation = () => {
      if (reducedMotion || recruiterMode || !visible || !pageVisible) {
        stop();
        if (reducedMotion || recruiterMode) draw(0);
        return;
      }
      if (!running) {
        running = true;
        frame = requestAnimationFrame(animate);
      }
    };
    const resize = () => {
      const bounds = scene.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      draw(0);
    };
    const onVisibilityChange = () => {
      pageVisible = document.visibilityState === "visible";
      updateAnimation();
    };
    const onPointerMove = (event: PointerEvent) => {
      const bounds = scene.getBoundingClientRect();
      pointer.current.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      pointer.current.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    };
    const onPointerLeave = () => {
      pointer.current = { x: 0, y: 0 };
    };
    const onScroll = () => {
      const bounds = scene.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, -bounds.top / Math.max(bounds.height, 1)));
      scene.style.setProperty("--scene-scale", `${1 - progress * 0.24}`);
    };

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateAnimation();
    });
    visibilityObserver.observe(scene);
    scene.addEventListener("pointermove", onPointerMove);
    scene.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    resize();
    updateAnimation();

    return () => {
      stop();
      visibilityObserver.disconnect();
      scene.removeEventListener("pointermove", onPointerMove);
      scene.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
    };
  }, [recruiterMode]);

  return (
    <div className="hero-visual reveal">
      <canvas aria-hidden="true" className="ai-scene" id="aiScene" ref={canvasRef} />
      <div aria-hidden="true" className="scene-core">
        <span className="core-orbit" />
        <span className="core-spark">✳</span>
        <span className="core-caption">{selected}</span>
      </div>
      {capabilities.map(([label, text, number, className]) => (
        <button
          aria-pressed={selected === label.toUpperCase()}
          className={`scene-chip ${className}`}
          data-capability={label}
          key={label}
          onClick={() => setSelected(label.toUpperCase())}
          type="button"
        >
          <span className="chip-dot" /> {text} <b>{number}</b>
        </button>
      ))}
      <div className="portrait-frame">
        <img alt="Shashi Ranjan Kumar" decoding="async" fetchPriority="high" src={withBasePath("/assets/profile.jpeg")} />
        <div className="portrait-label"><span>Gurgaon, India</span><span>28.4595° N</span></div>
      </div>
      <div className="float-card float-card-top">
        <span className="float-icon">↗</span>
        <span><strong>5+ years</strong> in logistics tech</span>
      </div>
      <div className="float-card float-card-bottom">
        <span className="float-icon">◇</span>
        <span><strong>AI/ML PM</strong> career direction</span>
      </div>
    </div>
  );
}
