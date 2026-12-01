import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUp } from 'lucide-react';
import { soundEngine } from '../../utils/audio';

export interface PlatformerProps {
  paused: boolean;
  totalQuestions: number;
  answeredCount: number;
  onTriggerQuestion: (onResolved: (isCorrect: boolean) => void) => void;
  onScoreAdd: (points: number) => void;
  onLoseLife: () => void;
  onReachFinish: () => void;
}

interface Platform {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface PrasastiBox {
  id: number;
  x: number;
  y: number;
  w: number;
  h: number;
  opened: boolean;
  correct?: boolean;
  bounceOffset: number;
}

interface Gem {
  x: number;
  y: number;
  collected: boolean;
}

interface Enemy {
  x: number;
  y: number;
  w: number;
  h: number;
  vx: number;
  minX: number;
  maxX: number;
  alive: boolean;
}

export const PlatformerCanvas: React.FC<PlatformerProps> = ({
  paused,
  totalQuestions,
  answeredCount,
  onTriggerQuestion,
  onScoreAdd,
  onLoseLife,
  onReachFinish,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  const answeredRef = useRef(answeredCount);
  answeredRef.current = answeredCount;

  const totalRef = useRef(totalQuestions);
  totalRef.current = totalQuestions;

  const callbacksRef = useRef({
    onTriggerQuestion,
    onScoreAdd,
    onLoseLife,
    onReachFinish,
  });
  callbacksRef.current = { onTriggerQuestion, onScoreAdd, onLoseLife, onReachFinish };

  const inputRef = useRef({ left: false, right: false, jump: false });
  const touchStartYRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const count = Math.max(1, totalRef.current);
    const segmentWidth = 420;
    const worldWidth = 480 + count * segmentWidth + 320;
    const groundY = 420;

    const platforms: Platform[] = [
      { x: 0, y: groundY, w: worldWidth, h: 120 },
    ];
    const boxes: PrasastiBox[] = [];
    const gems: Gem[] = [];
    const enemies: Enemy[] = [];

    for (let i = 0; i < count; i++) {
      const baseX = 360 + i * segmentWidth;
      // Elevated platform
      platforms.push({ x: baseX - 40, y: 315, w: 170, h: 20 });
      platforms.push({ x: baseX + 170, y: 250, w: 130, h: 20 });

      boxes.push({
        id: i,
        x: baseX + 20,
        y: 215,
        w: 48,
        h: 48,
        opened: false,
        bounceOffset: 0,
      });

      gems.push({ x: baseX + 195, y: 215, collected: false });
      gems.push({ x: baseX + 240, y: 215, collected: false });
      gems.push({ x: baseX + 100, y: 380, collected: false });

      enemies.push({
        x: baseX + 160,
        y: groundY - 34,
        w: 36,
        h: 34,
        vx: i % 2 === 0 ? 1.8 : -1.8,
        minX: baseX + 40,
        maxX: baseX + 340,
        alive: true,
      });
    }

    const finishX = worldWidth - 160;

    const player = {
      x: 80,
      y: groundY - 52,
      w: 36,
      h: 52,
      vx: 0,
      vy: 0,
      grounded: false,
      facing: 1,
      invulnTimer: 0,
    };

    let cameraX = 0;
    let promptNotice = '';
    let promptTimer = 0;
    let modalActive = false;
    let animId = 0;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') inputRef.current.left = true;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') inputRef.current.right = true;
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') {
        if (e.key === ' ') e.preventDefault();
        inputRef.current.jump = true;
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') inputRef.current.left = false;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') inputRef.current.right = false;
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') {
        inputRef.current.jump = false;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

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

      const viewW = canvas.width;
      const viewH = canvas.height;
      const scale = Math.min(viewW / 960, viewH / 520);
      const offsetY = Math.max(0, viewH - 520 * scale);

      if (!pausedRef.current && !modalActive) {
        // Horizontal Movement
        const speed = 5.2;
        if (inputRef.current.left) {
          player.vx = -speed;
          player.facing = -1;
        } else if (inputRef.current.right) {
          player.vx = speed;
          player.facing = 1;
        } else {
          player.vx *= 0.78;
        }

        if (inputRef.current.jump && player.grounded) {
          player.vy = -13.5;
          player.grounded = false;
          soundEngine.playJump();
        }

        // Gravity
        player.vy += 0.62;
        if (player.vy > 14) player.vy = 14;

        player.x += player.vx;
        if (player.x < 10) player.x = 10;
        if (player.x > worldWidth - player.w - 10) player.x = worldWidth - player.w - 10;

        const prevY = player.y;
        player.y += player.vy;
        player.grounded = false;

        // Platform collisions
        for (const p of platforms) {
          const overlapsX = player.x + player.w > p.x + 4 && player.x < p.x + p.w - 4;
          if (overlapsX && player.vy >= 0 && prevY + player.h <= p.y + 12 && player.y + player.h >= p.y) {
            player.y = p.y - player.h;
            player.vy = 0;
            player.grounded = true;
          }
        }

        // Prasasti Box collision (headbump or touch)
        for (const box of boxes) {
          if (box.bounceOffset > 0) box.bounceOffset = Math.max(0, box.bounceOffset - 1.2);
          if (box.opened) continue;

          const hit =
            player.x + player.w > box.x &&
            player.x < box.x + box.w &&
            player.y + player.h > box.y &&
            player.y < box.y + box.h;

          if (hit) {
            box.opened = true;
            box.bounceOffset = 12;
            player.vx = 0;
            if (player.vy < 0) player.vy = 2;
            modalActive = true;
            callbacksRef.current.onTriggerQuestion((isCorrect) => {
              box.correct = isCorrect;
              if (isCorrect) callbacksRef.current.onScoreAdd(100);
              modalActive = false;
            });
            break;
          }
        }

        // Gems
        for (const gem of gems) {
          if (gem.collected) continue;
          const dx = player.x + player.w / 2 - gem.x;
          const dy = player.y + player.h / 2 - gem.y;
          if (dx * dx + dy * dy < 32 * 32) {
            gem.collected = true;
            soundEngine.playGem();
            callbacksRef.current.onScoreAdd(10);
          }
        }

        // Enemies
        if (player.invulnTimer > 0) player.invulnTimer--;
        for (const en of enemies) {
          if (!en.alive) continue;
          en.x += en.vx;
          if (en.x < en.minX || en.x > en.maxX) en.vx *= -1;

          const hit =
            player.x + player.w > en.x + 4 &&
            player.x < en.x + en.w - 4 &&
            player.y + player.h > en.y + 4 &&
            player.y < en.y + en.h;

          if (hit) {
            if (player.vy > 1 && prevY + player.h <= en.y + 16) {
              en.alive = false;
              player.vy = -10;
              soundEngine.playGem();
              callbacksRef.current.onScoreAdd(25);
            } else if (player.invulnTimer <= 0) {
              player.invulnTimer = 85;
              player.vy = -8;
              soundEngine.playWrong();
              callbacksRef.current.onLoseLife();
            }
          }
        }

        // Finish Flag
        if (player.x + player.w >= finishX && player.x <= finishX + 40) {
          if (answeredRef.current >= totalRef.current) {
            callbacksRef.current.onReachFinish();
          } else {
            promptNotice = `Buka semua Kotak Prasasti (?) terlebih dahulu (${answeredRef.current}/${totalRef.current})`;
            promptTimer = 90;
          }
        }

        if (promptTimer > 0) promptTimer--;

        // Smooth camera
        const targetCam = player.x - 280;
        const maxCam = Math.max(0, worldWidth - viewW / scale);
        cameraX += (Math.max(0, Math.min(maxCam, targetCam)) - cameraX) * 0.12;
      }

      // RENDER
      ctx.clearRect(0, 0, viewW, viewH);

      // Sky gradient
      const sky = ctx.createLinearGradient(0, 0, 0, viewH);
      sky.addColorStop(0, '#0F291E');
      sky.addColorStop(0.6, '#1B4332');
      sky.addColorStop(1, '#2D6A4F');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, viewW, viewH);

      ctx.save();
      ctx.translate(0, offsetY);
      ctx.scale(scale, scale);

      // Parallax distant mountains
      ctx.fillStyle = '#173A2B';
      for (let mx = -((cameraX * 0.25) % 400); mx < viewW / scale + 400; mx += 400) {
        ctx.beginPath();
        ctx.moveTo(mx, 440);
        ctx.lineTo(mx + 140, 210);
        ctx.lineTo(mx + 280, 340);
        ctx.lineTo(mx + 380, 230);
        ctx.lineTo(mx + 460, 440);
        ctx.fill();
      }

      ctx.translate(-cameraX, 0);

      // Platforms
      for (let i = 0; i < platforms.length; i++) {
        const p = platforms[i];
        if (i === 0) {
          ctx.fillStyle = '#3E2723';
          ctx.fillRect(p.x, p.y, p.w, p.h + 200);
          ctx.fillStyle = '#40916C';
          ctx.fillRect(p.x, p.y, p.w, 14);
        } else {
          ctx.fillStyle = '#78350F';
          ctx.beginPath();
          ctx.roundRect(p.x, p.y, p.w, p.h, 6);
          ctx.fill();
          ctx.fillStyle = '#52B788';
          ctx.beginPath();
          ctx.roundRect(p.x, p.y, p.w, 7, [6, 6, 0, 0]);
          ctx.fill();
        }
      }

      // Finish Flag
      ctx.fillStyle = '#E2E8F0';
      ctx.fillRect(finishX, groundY - 140, 8, 140);
      ctx.fillStyle = answeredRef.current >= totalRef.current ? '#F59E0B' : '#94A3B8';
      ctx.beginPath();
      ctx.moveTo(finishX + 8, groundY - 138);
      ctx.lineTo(finishX + 68, groundY - 116);
      ctx.lineTo(finishX + 8, groundY - 94);
      ctx.fill();
      ctx.fillStyle = '#FDF6E3';
      ctx.font = 'bold 13px Plus Jakarta Sans, sans-serif';
      ctx.fillText('FINIS', finishX - 10, groundY - 148);

      // Gems
      for (const gem of gems) {
        if (gem.collected) continue;
        ctx.save();
        ctx.translate(gem.x, gem.y + Math.sin(Date.now() * 0.005 + gem.x) * 3);
        ctx.fillStyle = '#38BDF8';
        ctx.beginPath();
        ctx.moveTo(0, -11);
        ctx.lineTo(10, 0);
        ctx.lineTo(0, 11);
        ctx.lineTo(-10, 0);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#E0F2FE';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
      }

      // Kotak Prasasti (?)
      for (const box of boxes) {
        const by = box.y - box.bounceOffset;
        ctx.save();
        if (!box.opened) {
          ctx.fillStyle = '#F59E0B';
          ctx.strokeStyle = '#FDF6E3';
          ctx.lineWidth = 3;
        } else {
          ctx.fillStyle = box.correct ? '#10B981' : '#64748B';
          ctx.strokeStyle = '#CBD5E1';
          ctx.lineWidth = 2;
        }
        ctx.beginPath();
        ctx.roundRect(box.x, by, box.w, box.h, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = box.opened ? '#FFFFFF' : '#1B4332';
        ctx.font = 'bold 26px Fredoka, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(box.opened ? (box.correct ? '✓' : '×') : '?', box.x + box.w / 2, by + box.h / 2 + 1);
        ctx.restore();
      }

      // Enemies
      for (const en of enemies) {
        if (!en.alive) continue;
        ctx.fillStyle = '#DC2626';
        ctx.beginPath();
        ctx.roundRect(en.x, en.y, en.w, en.h, 10);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(en.x + 7, en.y + 9, 7, 7);
        ctx.fillRect(en.x + 22, en.y + 9, 7, 7);
        ctx.fillStyle = '#111827';
        ctx.fillRect(en.x + 9, en.y + 11, 3, 3);
        ctx.fillRect(en.x + 24, en.y + 11, 3, 3);
      }

      // Explorer Player
      if (player.invulnTimer % 8 < 5) {
        ctx.save();
        ctx.translate(player.x + player.w / 2, player.y + player.h / 2);
        if (player.facing < 0) ctx.scale(-1, 1);

        // Backpack
        ctx.fillStyle = '#92400E';
        ctx.fillRect(-20, -4, 10, 20);
        // Body
        ctx.fillStyle = '#F59E0B';
        ctx.beginPath();
        ctx.roundRect(-12, -8, 24, 24, 6);
        ctx.fill();
        // Legs
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(-10, 15, 8, 11);
        ctx.fillRect(2, 15, 8, 11);
        // Head
        ctx.fillStyle = '#FDBA74';
        ctx.beginPath();
        ctx.arc(0, -16, 11, 0, Math.PI * 2);
        ctx.fill();
        // Eye
        ctx.fillStyle = '#1B4332';
        ctx.beginPath();
        ctx.arc(4, -17, 2, 0, Math.PI * 2);
        ctx.fill();
        // Hat
        ctx.fillStyle = '#D97706';
        ctx.beginPath();
        ctx.ellipse(0, -24, 16, 4, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(0, -25, 10, Math.PI, 0);
        ctx.fill();

        ctx.restore();
      }

      ctx.restore();

      // Notice banner
      if (promptTimer > 0 && promptNotice) {
        ctx.fillStyle = 'rgba(27, 67, 50, 0.92)';
        ctx.beginPath();
        ctx.roundRect(viewW / 2 - 220, 72, 440, 42, 12);
        ctx.fill();
        ctx.fillStyle = '#FDE68A';
        ctx.font = 'bold 14px Plus Jakarta Sans, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(promptNotice, viewW / 2, 93);
      }
    };

    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // Touch/Click directly on canvas
  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    touchStartYRef.current = e.clientY;

    if (relY < rect.height * 0.45) {
      inputRef.current.jump = true;
    } else if (relX < rect.width * 0.45) {
      inputRef.current.left = true;
    } else if (relX > rect.width * 0.55) {
      inputRef.current.right = true;
    } else {
      inputRef.current.jump = true;
    }
  };

  const handleCanvasPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (touchStartYRef.current !== null && touchStartYRef.current - e.clientY > 36) {
      inputRef.current.jump = true;
    }
  };

  const handleCanvasPointerUp = () => {
    touchStartYRef.current = null;
    inputRef.current.left = false;
    inputRef.current.right = false;
    inputRef.current.jump = false;
  };

  return (
    <div className="relative w-full h-full select-none overflow-hidden">
      <canvas
        ref={canvasRef}
        onPointerDown={handleCanvasPointerDown}
        onPointerMove={handleCanvasPointerMove}
        onPointerUp={handleCanvasPointerUp}
        onPointerCancel={handleCanvasPointerUp}
        className="w-full h-full block touch-none"
      />

      {/* Instruction Hint */}
      <div className="pointer-events-none absolute bottom-20 left-4 hidden sm:block text-xs text-[#FDF6E3]/75 bg-[#0D2118]/60 px-3 py-1.5 rounded-lg">
        Gerak: Panah Kiri/Kanan atau A/D · Lompat: Spasi/W/Panah Atas · Sundul Kotak Prasasti (?)
      </div>

      {/* On-Screen Touch & Mouse Controls */}
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-3 pointer-events-auto">
          <button
            type="button"
            aria-label="Gerak ke kiri"
            onPointerDown={() => (inputRef.current.left = true)}
            onPointerUp={() => (inputRef.current.left = false)}
            onPointerLeave={() => (inputRef.current.left = false)}
            className="w-14 h-14 rounded-2xl bg-[#1B4332]/85 hover:bg-[#1B4332] border-2 border-[#FDE68A]/50 text-[#FDF6E3] flex items-center justify-center active:scale-95 transition-transform shadow-lg"
          >
            <ArrowLeft className="w-7 h-7" />
          </button>
          <button
            type="button"
            aria-label="Gerak ke kanan"
            onPointerDown={() => (inputRef.current.right = true)}
            onPointerUp={() => (inputRef.current.right = false)}
            onPointerLeave={() => (inputRef.current.right = false)}
            className="w-14 h-14 rounded-2xl bg-[#1B4332]/85 hover:bg-[#1B4332] border-2 border-[#FDE68A]/50 text-[#FDF6E3] flex items-center justify-center active:scale-95 transition-transform shadow-lg"
          >
            <ArrowRight className="w-7 h-7" />
          </button>
        </div>

        <button
          type="button"
          onPointerDown={() => (inputRef.current.jump = true)}
          onPointerUp={() => (inputRef.current.jump = false)}
          onPointerLeave={() => (inputRef.current.jump = false)}
          className="pointer-events-auto px-6 h-14 rounded-2xl bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] font-bold text-sm inline-flex items-center gap-2 active:scale-95 transition-transform shadow-lg"
        >
          <ArrowUp className="w-5 h-5" />
          LOMPAT
        </button>
      </div>
    </div>
  );
};
