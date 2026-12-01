import React, { useEffect, useRef, useState } from 'react';
import { Crosshair, RotateCcw } from 'lucide-react';
import { soundEngine } from '../../utils/audio';

export interface SlingshotProps {
  level: number;
  paused: boolean;
  isTouchDevice: boolean;
  totalQuestions: number;
  answeredCount: number;
  correctCount: number;
  requiredCorrect: number;
  canAdvanceLevel: boolean;
  onTriggerQuestion: (onResolved: (isCorrect: boolean) => void) => void;
  onScoreAdd: (points: number) => void;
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

const SLING_BIOMES = [
  { top: '#133124', bot: '#2D6A4F', grass: '#52B788' },
  { top: '#112A3E', bot: '#255D7A', grass: '#38BDF8' },
  { top: '#271A38', bot: '#4B3270', grass: '#A78BFA' },
  { top: '#2D180E', bot: '#6A361A', grass: '#F59E0B' },
];

export const SlingshotCanvas: React.FC<SlingshotProps> = ({
  level,
  paused,
  isTouchDevice,
  totalQuestions,
  answeredCount,
  requiredCorrect,
  onTriggerQuestion,
  onScoreAdd,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  const answeredRef = useRef(answeredCount);
  answeredRef.current = answeredCount;

  const totalRef = useRef(totalQuestions);
  totalRef.current = totalQuestions;

  const callbacksRef = useRef({ onTriggerQuestion, onScoreAdd });
  callbacksRef.current = { onTriggerQuestion, onScoreAdd };

  const [assistAngle, setAssistAngle] = useState(38);
  const [assistPower, setAssistPower] = useState(78);
  const assistAngleRef = useRef(assistAngle);
  assistAngleRef.current = assistAngle;
  const assistPowerRef = useRef(assistPower);
  assistPowerRef.current = assistPower;

  const [isDragging, setIsDragging] = useState(false);

  const fireAssistRef = useRef<((angle: number, power: number) => void) | null>(null);
  const reloadBallRef = useRef<(() => void) | null>(null);
  const respawnPracticeRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const biome = SLING_BIOMES[(Math.max(1, level) - 1) % SLING_BIOMES.length];
    const baseW = 1000;
    const baseH = 540;
    const groundY = 450;
    const anchorX = 165;
    const anchorY = 355;
    const maxPull = 98;
    const maxPerWave = 5;

    const totalChests = Math.max(1, totalRef.current);
    let spawnedChests = 0;
    const chests: Chest[] = [];
    const blocks: Block[] = [];
    const particles: Particle[] = [];

    const buildStructure = (batchCount: number, withChests: boolean) => {
      chests.length = 0;
      blocks.length = 0;

      const cols = Math.min(3, Math.max(2, Math.ceil(batchCount / 2)));
      for (let i = 0; i < batchCount; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const bx = 560 + col * 140;
        const by = groundY - 46 - row * 115;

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

        if (withChests) {
          chests.push({
            id: spawnedChests + i,
            x: bx + 2,
            y: by,
            w: 44,
            h: 44,
            opened: false,
          });
        }
      }
    };

    const spawnWave = () => {
      const remaining = totalChests - spawnedChests;
      if (remaining <= 0) return;
      const batchCount = Math.min(maxPerWave, remaining);
      buildStructure(batchCount, true);
      spawnedChests += batchCount;
    };

    respawnPracticeRef.current = () => {
      // Allow students to keep playing freely even after all chests in a level are opened
      buildStructure(4, false);
    };

    spawnWave();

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
    let lastTime = performance.now();
    let viewW = 1000;
    let viewH = 540;
    let dpr = 1;

    const resetBall = () => {
      ball.x = anchorX;
      ball.y = anchorY;
      ball.vx = 0;
      ball.vy = 0;
      ball.dragging = false;
      ball.flying = false;
      ball.settleTimer = 0;
      setIsDragging(false);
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

    const getTransform = () => {
      const usableH = Math.max(220, viewH - 76);
      const scale = Math.min(viewW / baseW, usableH / baseH);
      const offX = (viewW - baseW * scale) / 2;
      const offY = Math.max(0, usableH - baseH * scale);
      return { scale, offX, offY };
    };

    const toLogical = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const { scale, offX, offY } = getTransform();
      const px = (clientX - rect.left - offX) / scale;
      const py = (clientY - rect.top - offY) / scale;
      return { x: px, y: py };
    };

    const onPointerDown = (e: PointerEvent) => {
      if (pausedRef.current || modalActive || ball.flying) return;
      const pt = toLogical(e.clientX, e.clientY);
      const dx = pt.x - ball.x;
      const dy = pt.y - ball.y;
      if (dx * dx + dy * dy <= 76 * 76 || (pt.x < 320 && pt.y > 220)) {
        ball.dragging = true;
        setIsDragging(true);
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
      setIsDragging(false);
      const dx = anchorX - ball.x;
      const dy = anchorY - ball.y;
      const pullDist = Math.hypot(dx, dy);
      if (pullDist < 16) {
        resetBall();
        return;
      }
      ball.vx = dx * 0.245;
      ball.vy = dy * 0.245;
      ball.flying = true;
      ball.settleTimer = 0;
      soundEngine.playLaunch();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (pausedRef.current || modalActive) return;
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        setAssistAngle((a) => Math.min(75, a + 2));
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        setAssistAngle((a) => Math.max(15, a - 2));
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        setAssistPower((p) => Math.min(100, p + 3));
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        setAssistPower((p) => Math.max(35, p - 3));
      } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        fireAssistRef.current?.(assistAngleRef.current, assistPowerRef.current);
      } else if (e.key === 'r' || e.key === 'R') {
        resetBall();
      }
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);
    window.addEventListener('keydown', onKeyDown);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      viewW = Math.max(300, parent.clientWidth);
      viewH = Math.max(260, parent.clientHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(viewW * dpr);
      canvas.height = Math.round(viewH * dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);
    window.addEventListener('resize', resize);

    const loop = (now: number) => {
      animId = requestAnimationFrame(loop);

      const rawDt = (now - lastTime) / 16.6667;
      lastTime = now;
      const dt = Math.min(2.4, Math.max(0.25, rawDt));

      if (!pausedRef.current && !modalActive) {
        if (ball.flying) {
          ball.vy += 0.42 * dt;
          ball.x += ball.vx * dt;
          ball.y += ball.vy * dt;

          if (ball.y + ball.r >= groundY) {
            ball.y = groundY - ball.r;
            ball.vy *= -0.48;
            ball.vx *= Math.pow(0.82, dt);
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
                  for (const blk of blocks) {
                    if (!blk.destroyed && Math.hypot(blk.x - chest.x, blk.y - chest.y) < 130) {
                      blk.destroyed = true;
                      spawnParticles(blk.x + blk.w / 2, blk.y + blk.h / 2, '#34D399', 10);
                    }
                  }
                }
                resetBall();
                modalActive = false;
                lastTime = performance.now();
                if (chests.every((c) => c.opened) && spawnedChests < totalChests) {
                  setTimeout(() => spawnWave(), 300);
                }
              });
              break;
            }
          }

          // Free play: if all chests are opened and blocks are destroyed, rebuild practice targets cleanly
          if (
            blocks.length > 0 &&
            spawnedChests >= totalChests &&
            chests.every((c) => c.opened) &&
            blocks.every((b) => b.destroyed)
          ) {
            respawnPracticeRef.current?.();
          }

          if (Math.hypot(ball.vx, ball.vy) < 0.9 && ball.y + ball.r >= groundY - 2) {
            ball.settleTimer += dt;
          } else {
            ball.settleTimer = 0;
          }

          if (ball.x > baseW + 60 || ball.x < -60 || ball.settleTimer > 45) {
            resetBall();
          }
        }

        // Particles
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vy += 0.15 * dt;
          p.life -= dt;
          if (p.life <= 0) particles.splice(i, 1);
        }
      }

      // RENDER with crisp DPR
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, viewW, viewH);

      const bg = ctx.createLinearGradient(0, 0, 0, viewH);
      bg.addColorStop(0, biome.top);
      bg.addColorStop(1, biome.bot);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, viewW, viewH);

      const { scale, offX, offY } = getTransform();

      ctx.save();
      ctx.translate(offX, offY);
      ctx.scale(scale, scale);

      ctx.fillStyle = '#3E2723';
      ctx.fillRect(0, groundY, baseW, 140);
      ctx.fillStyle = biome.grass;
      ctx.fillRect(0, groundY, baseW, 12);

      // Trajectory preview dots
      if (ball.dragging || !ball.flying) {
        let vx = 0;
        let vy = 0;
        if (ball.dragging) {
          vx = (anchorX - ball.x) * 0.245;
          vy = (anchorY - ball.y) * 0.245;
        } else {
          const rad = (assistAngleRef.current * Math.PI) / 180;
          const sp = (assistPowerRef.current / 100) * 23;
          vx = Math.cos(rad) * sp;
          vy = -Math.sin(rad) * sp;
        }
        ctx.fillStyle = 'rgba(253, 230, 138, 0.58)';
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
      ro.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', resize);
    };
  }, [level, totalQuestions]);

  return (
    <div className="relative w-full h-full select-none overflow-hidden">
      <canvas
        ref={canvasRef}
        className={`w-full h-full block touch-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      />

      {/* Responsive Quick Aim & Launch Controls (Touch & Keyboard/Mouse friendly) */}
      <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2.5 pointer-events-none">
        <div className="pointer-events-auto flex flex-wrap items-center gap-3 bg-[#143627]/90 border border-[#2D6A4F] rounded-2xl px-3.5 py-2 text-xs text-[#FDF6E3] backdrop-blur-xs">
          <span className="font-semibold text-[#FDE68A] hidden md:inline">
            {isTouchDevice
              ? `Level ${level} · Tarik ketapel atau atur slider:`
              : `Keyboard: W/S Sudut, A/D Daya, Spasi Tembak · Min. ${requiredCorrect} benar untuk naik level`}
          </span>
          <label className="flex items-center gap-1.5">
            <span className="tabular-nums">Sudut {assistAngle}°</span>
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
            <span className="tabular-nums">Daya {assistPower}%</span>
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
            className="px-3 py-2.5 rounded-xl bg-[#1B4332] border border-[#2D6A4F] text-[#FDF6E3] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#2D6A4F]"
          >
            <RotateCcw className="w-4 h-4" />
            <span className="hidden sm:inline">Muat Batu</span>
          </button>
          <button
            type="button"
            onClick={() => fireAssistRef.current?.(assistAngle, assistPower)}
            className="px-4 sm:px-5 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 shadow-lg"
          >
            <Crosshair className="w-4 h-4" />
            TEMBAK
          </button>
        </div>
      </div>
    </div>
  );
};
