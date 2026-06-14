"use client";

import { useEffect, useRef, useCallback } from "react";

const COLORS = [
  "#1D9E75",
  "#0F6E56",
  "#E24B4A",
  "#BA7517",
  "#185FA5",
  "#FFD700",
  "#FF6B6B",
  "#9FE1CB",
  "#F7C1C1",
  "#FAC775",
];

interface Piece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  gravity: number;
  rotation: number;
  rotSpeed: number;
  color: string;
  shape: "rect" | "circle" | "strip";
  w: number;
  h: number;
  opacity: number;
  fade: number;
}

function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function createPieces(count: number, W: number, H: number): Piece[] {
  const pieces: Piece[] = [];
  const shapes: Piece["shape"][] = ["rect", "circle", "strip"];
  const half = count / 2;

  for (let i = 0; i < count; i++) {
    const fromLeft = i < half;
    pieces.push({
      x: fromLeft
        ? randomBetween(-40, W * 0.15)
        : randomBetween(W * 0.85, W + 40),
      y: randomBetween(-60, H * 0.4),
      vx: fromLeft ? randomBetween(3, 9) : randomBetween(-9, -3),
      vy: randomBetween(-14, -4),
      gravity: randomBetween(0.35, 0.6),
      rotation: randomBetween(0, 360),
      rotSpeed: randomBetween(-6, 6),
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      shape: shapes[Math.floor(Math.random() * shapes.length)],
      w: randomBetween(8, 16),
      h: randomBetween(6, 12),
      opacity: 1,
      fade: randomBetween(0.008, 0.018),
    });
  }

  return pieces;
}

function drawPiece(ctx: CanvasRenderingContext2D, p: Piece) {
  ctx.save();
  ctx.globalAlpha = p.opacity;
  ctx.fillStyle = p.color;
  ctx.translate(p.x, p.y);
  ctx.rotate((p.rotation * Math.PI) / 180);

  if (p.shape === "circle") {
    ctx.beginPath();
    ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
    ctx.fill();
  } else if (p.shape === "strip") {
    ctx.fillRect(-p.w / 2, -2, p.w, 4);
  } else {
    ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
  }

  ctx.restore();
}

export function useConfetti() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  const spawnConfetti = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = window.innerWidth;
    const H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;

    const pieces = createPieces(140, W, H);

    const tick = () => {
      ctx.clearRect(0, 0, W, H);
      let alive = false;

      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.99;
        p.rotation += p.rotSpeed;
        p.opacity -= p.fade;

        if (p.opacity > 0) {
          alive = true;
          drawPiece(ctx, p);
        }
      }

      if (alive) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, W, H);
      }
    };

    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return { canvasRef, spawnConfetti };
}

export function ConfettiCanvas({
  canvasRef,
}: {
  canvasRef: React.RefObject<HTMLCanvasElement>;
}) {
  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[9999]"
      aria-hidden="true"
    />
  );
}
