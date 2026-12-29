"use client";

import { useEffect, useRef, useState } from "react";
import { assetPath } from "@/lib/site";

export function DataField() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    const cover = canvas?.closest<HTMLElement>(".cover");
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !cover) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let pointer: { x: number; y: number } | null = null;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const gap = width < 360 ? 15 : 21;
      const reach = Math.min(width * 0.28, 145);
      const columns = Math.max(2, Math.floor((width - 24) / gap));
      const rows = Math.max(2, Math.floor((height - 24) / gap));
      const left = (width - (columns - 1) * gap) / 2;
      const top = (height - (rows - 1) * gap) / 2;

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < columns; col++) {
          const u = col / (columns - 1);
          const v = row / (rows - 1);
          const x = left + col * gap;
          const y = top + row * gap + Math.sin(u * 11 + v * 5) * 7;
          const wave = (Math.sin(u * 10 + v * 7) + 1) / 2;
          const edge = Math.sin(Math.PI * u) ** 0.35 * Math.sin(Math.PI * v) ** 0.35;
          const dx = pointer ? pointer.x - x : 0;
          const dy = pointer ? pointer.y - y : 0;
          const influence = pointer ? Math.max(0, 1 - Math.hypot(dx, dy) / reach) : 0;
          const alpha = (0.14 + wave * 0.53) * edge;

          ctx.beginPath();
          ctx.fillStyle = `rgba(43, 71, 181, ${Math.min(0.95, alpha + influence * 0.6)})`;
          ctx.arc(x + dx * influence * 0.28, y + dy * influence * 0.28, 1 + wave * edge * 2 + influence * 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const requestDraw = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };
    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      requestDraw();
    };
    const reset = () => {
      if (!pointer) return;
      pointer = null;
      requestDraw();
    };
    const move = (event: PointerEvent) => {
      if (paused || reducedMotion.matches || (event.pointerType === "touch" && event.type === "pointermove")) return;
      const { left, top } = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - left, y: event.clientY - top };
      requestDraw();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    cover.addEventListener("pointermove", move);
    cover.addEventListener("pointerdown", move);
    cover.addEventListener("pointerleave", reset);
    reducedMotion.addEventListener("change", reset);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      cover.removeEventListener("pointermove", move);
      cover.removeEventListener("pointerdown", move);
      cover.removeEventListener("pointerleave", reset);
      reducedMotion.removeEventListener("change", reset);
    };
  }, [paused]);

  return (
    <>
      <div className="cover-pattern" data-paused={paused} aria-hidden="true">
        <div style={{ backgroundImage: `url(${assetPath("/images/topography.svg")})` }} />
      </div>
      <div className="cover-ripples" data-paused={paused} aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <canvas className="data-field" ref={ref} aria-hidden="true" />
      <button className="cover-motion" type="button" onClick={() => setPaused(!paused)}>
        {paused ? "Resume motion" : "Pause motion"}
      </button>
    </>
  );
}
