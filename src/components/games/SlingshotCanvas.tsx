import React, { useEffect, useRef, useState } from 'react';
import { Crosshair, RotateCcw } from 'lucide-react';
import { soundEngine } from '../../utils/audio';

export interface SlingshotProps {
  paused: boolean;
  totalQuestions: number;
  answeredCount: number;
  onTriggerQuestion: (onResolved: (isCorrect: boolean) => void) => void;
  onScoreAdd: (points: number) => void;
  onReachFinish: () => void;
}

interface Block {
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  vy: number;
  hp: number;
  material: 'wood' | 'stone';
  destroyed: boolean;
}

interface Chest {
  id: number;
  x: number;
  y: number;
  w: number;
  h: number;
  opened: boolean;
  correct?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

export const SlingshotCanvas: React.FC<SlingshotProps> = ({
  paused,
  totalQuestions,
  answeredCount,
  onTriggerQuestion,
  onScoreAdd,
  onReachFinish,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  const answeredRef = useRef(answeredCount);
  answeredRef.current = answeredCount;

  const totalRef = useRef(totalQuestions);
  totalRef.current = totalQuestions;

  const callbacksRef = useRef({ onTriggerQuestion, onScoreAdd, onReachFinish });
  callbacksRef.current = { onTriggerQuestion, onScoreAdd, onReachFinish };

  const [assistAngle, setAssistAngle] = useState(38);
  const [assistPower, setAssistPower] = useState(78);
  const fireAssistRef = useRef<((angle: number, power: number) => void) | null>(null);
  const reloadBallRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const baseW = 1000;
    const baseH = 540;
    const groundY = 460;
    const anchorX = 165;
    const anchorY = 365;
    const maxPull = 95;

    // Build fortress + Peti Prasasti (?)
    const chestCount = Math.max(1, totalRef.current);
    const chests: Chest[] = [];
    const blocks: Block[] = [];
    const particles: Particle[] = [];

    const cols = Math.min(3, Math.max(2, Math.ceil(chestCount / 2)));
    for (let i = 0; i < chestCount; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const bx = 580 + col * 135;
      const by = groundY - 46 - row * 115;

      // Protective pillars & beam
      blocks.push({
        x: bx - 16,
        y: by - 50,
        w: 16,
        h: 96,
        vx: 0,
        vy: 0,
        hp: 2,
        material: row === 0 ? 'stone' : 'wood',
        destroyed: false,
      });
      blocks.push({
        x: bx + 48,
        y: by - 50,
        w: 16,
        h: 96,
        vx: 0,
        vy: 0,
        hp: 2,
        material: row === 0 ? 'stone' : 'wood',
        destroyed: false,
      });
      blocks.push({
        x: bx - 22,
        y: by - 66,
        w: 92,
        h: 16,
        vx: 0,
        vy: 0,
        hp: 2,
        material: 'wood',
        destroyed: false,
      });

      chests.push({
        id: i,
        x: bx + 2,
        y: by,
        w: 44,
        h: 44,
        opened: false,
      });
    }

    const ball = {
      x: anchorX,
      y: anchorY,
      vx: 0,
      vy: 0,
      r: 15,
      dragging: false,
      flying: false,
      settleTimer: 0,
    };

    let modalActive = false;
    let animId = 0;

    const resetBall = () => {
      ball.x = anchorX;
      ball.y = anchorY;
      ball.vx = 0;
      ball.vy = 0;
      ball.dragging = false;
      ball.flying = false;
      ball.settleTimer = 0;
    };

    reloadBallRef.current = resetBall;

    fireAssistRef.current = (angleDeg: number, powerPct: number) => {
      if (ball.flying || modalActive || pausedRef.current) return;
      const rad = (angleDeg * Math.PI) / 180;
      const speed = (powerPct / 100) * 23;
      ball.x = anchorX;
      ball.y = anchorY;
      ball.vx = Math.cos(rad) * speed;
      ball.vy = -Math.sin(rad) * speed;
      ball.flying = true;
      ball.settleTimer = 0;
      soundEngine.playLaunch();
    };

    const spawnParticles = (px: number, py: number, color: string, count = 16) => {
      for (let i = 0; i < count; i++) {
        const a = (Math.PI * 2 * i) / count;
        const sp = 2 + Math.random() * 5;
        particles.push({
          x: px,
          y: py,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          life: 32,
          color,
        });
      }
    };

    const toLogical = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const scale = Math.min(canvas.width / baseW, canvas.height / baseH);
      const offX = (canvas.width - baseW * scale) / 2;
      const offY = canvas.height - baseH * scale;
      const px = ((clientX - rect.left) * (canvas.width / rect.width) - offX) / scale;
      const py = ((clientY - rect.top) * (canvas.height / rect.height) - offY) / scale;
      return { x: px, y: py };
    };

    const onPointerDown = (e: PointerEvent) => {
      if (pausedRef.current || modalActive || ball.flying) return;
      const pt = toLogical(e.clientX, e.clientY);
      const dx = pt.x - ball.x;
      const dy = pt.y - ball.y;
      if (dx * dx + dy * dy <= 55 * 55) {
        ball.dragging = true;
        canvas.setPointerCapture(e.pointerId);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!ball.dragging) return;
      const pt = toLogical(e.clientX, e.clientY);
      let dx = pt.x - anchorX;
      let dy = pt.y - anchorY;
      const dist = Math.hypot(dx, dy);
      if (dist > maxPull) {
        dx = (dx / dist) * maxPull;
        dy = (dy / dist) * maxPull;
      }
      ball.x = anchorX + dx;
      ball.y = anchorY + dy;
    };

    const onPointerUp = () => {
      if (!ball.dragging) return;
      ball.dragging = false;
      const dx = anchorX - ball.x;
      const dy = anchorY - ball.y;
      const pullDist = Math.hypot(dx, dy);
      if (pullDist < 18) {
        resetBall();
        return;
      }
      ball.vx = dx * 0.245;
      ball.vy = dy * 0.245;
      ball.flying = true;
      ball.settleTimer = 0;
      soundEngine.playLaunch();
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const loop = () => {
      animId = requestAnimationFrame(loop);

      if (!pausedRef.current && !modalActive) {
        // Ball physics
        if (ball.flying) {
          ball.vy += 0.42;
          ball.x += ball.vx;
          ball.y += ball.vy;

          if (ball.y + ball.r >= groundY) {
            ball.y = groundY - ball.r;
            ball.vy *= -0.48;
            ball.vx *= 0.82;
          }

          // Block collisions
          for (const b of blocks) {
            if (b.destroyed) continue;
            const closestX = Math.max(b.x, Math.min(ball.x, b.x + b.w));
            const closestY = Math.max(b.y, Math.min(ball.y, b.y + b.h));
            const dist = Math.hypot(ball.x - closestX, ball.y - closestY);
            if (dist < ball.r) {
              b.hp -= 1;
              b.vx = ball.vx * 0.4;
              b.vy = -2.5;
              ball.vx *= 0.68;
              ball.vy *= -0.5;
              spawnParticles(closestX, closestY, '#D97706', 8);
              if (b.hp <= 0) {
                b.destroyed = true;
                callbacksRef.current.onScoreAdd(15);
              }
            }
          }

          // Chest collision -> triggers HOTS question
          for (const chest of chests) {
            if (chest.opened) continue;
            const closestX = Math.max(chest.x, Math.min(ball.x, chest.x + chest.w));
            const closestY = Math.max(chest.y, Math.min(ball.y, chest.y + chest.h));
            if (Math.hypot(ball.x - closestX, ball.y - closestY) < ball.r + 4) {
              chest.opened = true;
              modalActive = true;
              spawnParticles(chest.x + chest.w / 2, chest.y + chest.h / 2, '#FBBF24', 20);
              callbacksRef.current.onTriggerQuestion((isCorrect) => {
                chest.correct = isCorrect;
                if (isCorrect) {
                  callbacksRef.current.onScoreAdd(120);
                  // Energy shockwave clears nearby blocks
                  for (const blk of blocks) {
                    if (
                      !blk.destroyed &&
                      Math.hypot(blk.x - chest.x, blk.y - chest.y) < 130
                    ) {
                      blk.destroyed = true;
                      spawnParticles(blk.x + blk.w / 2, blk.y + blk.h / 2, '#34D399', 10);
                    }
                  }
                }
                resetBall();
                modalActive = false;
                if (answeredRef.current >= totalRef.current) {
                  setTimeout(() => callbacksRef.current.onReachFinish(), 350);
                }
              });
              break;
            }
          }

          // Check out of bounds or settled
          if (Math.hypot(ball.vx, ball.vy) < 0.9 && ball.y + ball.r >= groundY - 2) {
            ball.settleTimer++;
          } else {
            ball.settleTimer = 0;
          }

          if (ball.x > baseW + 60 || ball.x < -60 || ball.settleTimer > 45) {
            resetBall();
          }
        }

        // Update particles
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.15;
          p.life--;
          if (p.life <= 0) particles.splice(i, 1);
        }
      }

      // RENDER
      const vw = canvas.width;
      const vh = canvas.height;
      ctx.clearRect(0, 0, vw, vh);

      const bg = ctx.createLinearGradient(0, 0, 0, vh);
      bg.addColorStop(0, '#133124');
      bg.addColorStop(1, '#2D6A4F');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, vw, vh);

      const scale = Math.min(vw / baseW, vh / baseH);
      const offX = (vw - baseW * scale) / 2;
      const offY = vh - baseH * scale;

      ctx.save();
      ctx.translate(offX, offY);
      ctx.scale(scale, scale);

      // Ground
      ctx.fillStyle = '#3E2723';
      ctx.fillRect(0, groundY, baseW, 120);
      ctx.fillStyle = '#52B788';
      ctx.fillRect(0, groundY, baseW, 12);

      // Trajectory dots
      if (ball.dragging || !ball.flying) {
        let vx = 0;
        let vy = 0;
        if (ball.dragging) {
          vx = (anchorX - ball.x) * 0.245;
          vy = (anchorY - ball.y) * 0.245;
        } else {
          const rad = (assistAngle * Math.PI) / 180;
          const sp = (assistPower / 100) * 23;
          vx = Math.cos(rad) * sp;
          vy = -Math.sin(rad) * sp;
        }
        ctx.fillStyle = 'rgba(253, 230, 138, 0.55)';
        for (let step = 2; step <= 26; step += 2) {
          const tx = (ball.dragging ? ball.x : anchorX) + vx * step;
          const ty = (ball.dragging ? ball.y : anchorY) + vy * step + 0.5 * 0.42 * step * step;
          if (ty > groundY) break;
          ctx.beginPath();
          ctx.arc(tx, ty, 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Slingshot band back
      ctx.strokeStyle = '#FDE68A';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(anchorX + 12, anchorY - 8);
      ctx.lineTo(ball.x, ball.y);
      ctx.stroke();

      // Slingshot fork
      ctx.strokeStyle = '#B45309';
      ctx.lineWidth = 11;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(anchorX, groundY);
      ctx.lineTo(anchorX, anchorY + 26);
      ctx.lineTo(anchorX - 15, anchorY - 10);
      ctx.moveTo(anchorX, anchorY + 26);
      ctx.lineTo(anchorX + 15, anchorY - 10);
      ctx.stroke();

      // Blocks
      for (const b of blocks) {
        if (b.destroyed) continue;
        ctx.fillStyle = b.material === 'stone' ? '#64748B' : '#B45309';
        ctx.strokeStyle = b.material === 'stone' ? '#94A3B8' : '#78350F';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(b.x, b.y, b.w, b.h, 4);
        ctx.fill();
        ctx.stroke();
      }

      // Chests (?)
      for (const c of chests) {
        ctx.save();
        if (!c.opened) {
          ctx.fillStyle = '#F59E0B';
          ctx.strokeStyle = '#FDF6E3';
        } else {
          ctx.fillStyle = c.correct ? '#10B981' : '#475569';
          ctx.strokeStyle = '#CBD5E1';
        }
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(c.x, c.y, c.w, c.h, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = c.opened ? '#FFFFFF' : '#1B4332';
        ctx.font = 'bold 24px Fredoka, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(c.opened ? (c.correct ? '✓' : '×') : '?', c.x + c.w / 2, c.y + c.h / 2 + 1);
        ctx.restore();
      }

      // Projectile Ball
      ctx.fillStyle = '#F59E0B';
      ctx.strokeStyle = '#FDF6E3';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Slingshot band front
      if (!ball.flying) {
        ctx.strokeStyle = '#FDE68A';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(anchorX - 12, anchorY - 8);
        ctx.lineTo(ball.x, ball.y);
        ctx.stroke();
      }

      // Particles
      for (const p of particles) {
        ctx.globalAlpha = Math.max(0, p.life / 32);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      ctx.restore();
    };

    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', resize);
    };
  }, [assistAngle, assistPower]);

  return (
    <div className="relative w-full h-full select-none overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full block touch-none" />

      {/* Accessibility & Quick Aim Controls */}
      <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
        <div className="pointer-events-auto flex flex-wrap items-center gap-3 bg-[#143627]/90 border border-[#2D6A4F] rounded-2xl px-4 py-2.5 text-xs text-[#FDF6E3]">
          <span className="font-semibold text-[#FDE68A] hidden sm:inline">
            Tarik ketapel langsung atau gunakan kontrol bantu:
          </span>
          <label className="flex items-center gap-1.5">
            <span>Sudut {assistAngle}°</span>
            <input
              type="range"
              min={15}
              max={75}
              value={assistAngle}
              onChange={(e) => setAssistAngle(Number(e.target.value))}
              className="w-20 accent-[#F59E0B]"
            />
          </label>
          <label className="flex items-center gap-1.5">
            <span>Daya {assistPower}%</span>
            <input
              type="range"
              min={35}
              max={100}
              value={assistPower}
              onChange={(e) => setAssistPower(Number(e.target.value))}
              className="w-20 accent-[#F59E0B]"
            />
          </label>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => reloadBallRef.current?.()}
            className="px-3.5 py-3 rounded-xl bg-[#1B4332] border border-[#2D6A4F] text-[#FDF6E3] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#2D6A4F]"
          >
            <RotateCcw className="w-4 h-4" />
            Muat Batu
          </button>
          <button
            type="button"
            onClick={() => fireAssistRef.current?.(assistAngle, assistPower)}
            className="px-5 py-3 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 shadow-lg"
          >
            <Crosshair className="w-4 h-4" />
            TEMBAK
          </button>
        </div>
      </div>
    </div>
  );
};
