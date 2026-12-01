import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUp } from 'lucide-react';
import { soundEngine } from '../../utils/audio';

export interface PlatformerProps {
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

const BIOMES = [
  { skyTop: '#0F291E', skyMid: '#1B4332', skyBot: '#2D6A4F', hill: '#173A2B', grass: '#40916C', platTop: '#52B788' },
  { skyTop: '#0F2433', skyMid: '#183A52', skyBot: '#255B75', hill: '#133044', grass: '#2D8B8B', platTop: '#38BDF8' },
  { skyTop: '#241734', skyMid: '#362350', skyBot: '#4E3470', hill: '#291B3D', grass: '#6D4C9E', platTop: '#A78BFA' },
  { skyTop: '#2B160C', skyMid: '#4A2512', skyBot: '#71381B', hill: '#361B0E', grass: '#B45309', platTop: '#F59E0B' },
];

export const PlatformerCanvas: React.FC<PlatformerProps> = ({
  level,
  paused,
  isTouchDevice,
  totalQuestions,
  answeredCount,
  correctCount,
  requiredCorrect,
  canAdvanceLevel,
  onTriggerQuestion,
  onScoreAdd,
  onLoseLife,
  onReachFinish,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  const isTouchRef = useRef(isTouchDevice);
  isTouchRef.current = isTouchDevice;

  const progressRef = useRef({
    answeredCount,
    correctCount,
    requiredCorrect,
    totalQuestions,
    canAdvanceLevel,
  });
  progressRef.current = {
    answeredCount,
    correctCount,
    requiredCorrect,
    totalQuestions,
    canAdvanceLevel,
  };

  const callbacksRef = useRef({
    onTriggerQuestion,
    onScoreAdd,
    onLoseLife,
    onReachFinish,
  });
  callbacksRef.current = { onTriggerQuestion, onScoreAdd, onLoseLife, onReachFinish };

  const inputRef = useRef({
    keyLeft: false,
    keyRight: false,
    keyJump: false,
    btnLeft: false,
    btnRight: false,
    btnJump: false,
    canvasLeft: false,
    canvasRight: false,
    canvasJump: false,
  });

  const leftPointersRef = useRef<Set<number>>(new Set());
  const rightPointersRef = useRef<Set<number>>(new Set());
  const jumpPointersRef = useRef<Set<number>>(new Set());
  const canvasPointerRef = useRef<{ id: number; startX: number; startY: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const biome = BIOMES[(Math.max(1, level) - 1) % BIOMES.length];
    const count = Math.max(1, totalQuestions);
    const segmentWidth = 320;
    const worldWidth = 440 + count * segmentWidth + 320;
    const groundY = 420;
    const enemySpeedBase = 1.65 + (level - 1) * 0.25;

    const platforms: Platform[] = [{ x: 0, y: groundY, w: worldWidth, h: 160 }];
    const boxes: PrasastiBox[] = [];
    const gems: Gem[] = [];
    const enemies: Enemy[] = [];

    for (let i = 0; i < count; i++) {
      const baseX = 320 + i * segmentWidth;
      platforms.push({ x: baseX - 30, y: 315, w: 145, h: 20 });
      platforms.push({ x: baseX + 135, y: 250, w: 115, h: 20 });

      boxes.push({
        id: i,
        x: baseX + 20,
        y: 215,
        w: 48,
        h: 48,
        opened: false,
        bounceOffset: 0,
      });

      gems.push({ x: baseX + 165, y: 215, collected: false });
      gems.push({ x: baseX + 210, y: 215, collected: false });
      gems.push({ x: baseX + 95, y: 380, collected: false });

      enemies.push({
        x: baseX + 130,
        y: groundY - 34,
        w: 36,
        h: 34,
        vx: i % 2 === 0 ? enemySpeedBase : -enemySpeedBase,
        minX: baseX + 20,
        maxX: baseX + 260,
        alive: true,
      });
    }

    const finishX = worldWidth - 150;

    const player = {
      x: 80,
      y: groundY - 52,
      w: 36,
      h: 52,
      vx: 0,
      vy: 0,
      grounded: false,
      coyoteTimer: 0,
      jumpBuffer: 0,
      jumpHeldPrev: false,
      facing: 1,
      invulnTimer: 0,
      walkCycle: 0,
    };

    let cameraX = 0;
    let promptNotice = '';
    let promptTimer = 0;
    let portalCooldown = 0;
    let modalActive = false;
    let animId = 0;
    let lastTime = performance.now();

    let viewW = 960;
    let viewH = 520;
    let dpr = 1;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') inputRef.current.keyLeft = true;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') inputRef.current.keyRight = true;
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') {
        if (e.key === ' ') e.preventDefault();
        inputRef.current.keyJump = true;
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') inputRef.current.keyLeft = false;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') inputRef.current.keyRight = false;
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') {
        inputRef.current.keyJump = false;
      }
    };
    const resetAllInputs = () => {
      inputRef.current = {
        keyLeft: false,
        keyRight: false,
        keyJump: false,
        btnLeft: false,
        btnRight: false,
        btnJump: false,
        canvasLeft: false,
        canvasRight: false,
        canvasJump: false,
      };
      leftPointersRef.current.clear();
      rightPointersRef.current.clear();
      jumpPointersRef.current.clear();
      canvasPointerRef.current = null;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', resetAllInputs);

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

      // Adaptive camera scaling: comfortably zoomed on phones, panoramic on tablets/desktops
      const bottomClearance = isTouchRef.current ? 72 : 34;
      const usableH = Math.max(220, viewH - bottomClearance);
      const baseScale =
        viewW < 640
          ? Math.min(viewW / 540, usableH / 460)
          : Math.min(viewW / 960, usableH / 500);
      const scale = Math.max(0.52, baseScale);
      const logicalViewW = viewW / scale;
      const offsetY = Math.max(0, usableH - 490 * scale);

      if (!pausedRef.current && !modalActive) {
        const moveLeft =
          inputRef.current.keyLeft || inputRef.current.btnLeft || inputRef.current.canvasLeft;
        const moveRight =
          inputRef.current.keyRight || inputRef.current.btnRight || inputRef.current.canvasRight;
        const jumpHeld =
          inputRef.current.keyJump || inputRef.current.btnJump || inputRef.current.canvasJump;
        const jumpJustPressed = jumpHeld && !player.jumpHeldPrev;
        player.jumpHeldPrev = jumpHeld;

        if (jumpJustPressed) {
          player.jumpBuffer = 7.5;
        } else if (player.jumpBuffer > 0) {
          player.jumpBuffer = Math.max(0, player.jumpBuffer - dt);
        }

        // Smooth acceleration & deceleration
        const maxSpeed = 5.6;
        const accel = player.grounded ? 0.92 : 0.65;
        const friction = player.grounded ? 0.78 : 0.91;

        if (moveLeft && !moveRight) {
          player.vx = Math.max(-maxSpeed, player.vx - accel * dt);
          player.facing = -1;
        } else if (moveRight && !moveLeft) {
          player.vx = Math.min(maxSpeed, player.vx + accel * dt);
          player.facing = 1;
        } else {
          player.vx *= Math.pow(friction, dt);
          if (Math.abs(player.vx) < 0.08) player.vx = 0;
        }

        if (Math.abs(player.vx) > 0.3 && player.grounded) {
          player.walkCycle += Math.abs(player.vx) * 0.075 * dt;
        }

        if (player.grounded) {
          player.coyoteTimer = 7;
        } else if (player.coyoteTimer > 0) {
          player.coyoteTimer = Math.max(0, player.coyoteTimer - dt);
        }

        // Responsive jump with coyote time + buffer
        if (player.jumpBuffer > 0 && player.coyoteTimer > 0) {
          player.vy = -13.8;
          player.grounded = false;
          player.coyoteTimer = 0;
          player.jumpBuffer = 0;
          soundEngine.playJump();
        }

        // Variable jump height for snappy precision
        if (!jumpHeld && player.vy < -5.5) {
          player.vy += (0.85 * dt);
        }

        // Gravity
        player.vy = Math.min(14.5, player.vy + 0.6 * dt);

        player.x += player.vx * dt;
        if (player.x < 10) {
          player.x = 10;
          player.vx = 0;
        }
        if (player.x > worldWidth - player.w - 10) {
          player.x = worldWidth - player.w - 10;
          player.vx = 0;
        }

        const prevY = player.y;
        player.y += player.vy * dt;
        player.grounded = false;

        for (const p of platforms) {
          const overlapsX = player.x + player.w > p.x + 4 && player.x < p.x + p.w - 4;
          if (
            overlapsX &&
            player.vy >= 0 &&
            prevY + player.h <= p.y + 14 &&
            player.y + player.h >= p.y
          ) {
            player.y = p.y - player.h;
            player.vy = 0;
            player.grounded = true;
          }
        }

        // Kotak Prasasti (?)
        for (const box of boxes) {
          if (box.bounceOffset > 0) box.bounceOffset = Math.max(0, box.bounceOffset - 1.3 * dt);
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
            resetAllInputs();
            modalActive = true;
            callbacksRef.current.onTriggerQuestion((isCorrect) => {
              box.correct = isCorrect;
              if (isCorrect) callbacksRef.current.onScoreAdd(100);
              modalActive = false;
              lastTime = performance.now();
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
        if (player.invulnTimer > 0) player.invulnTimer = Math.max(0, player.invulnTimer - dt);
        for (const en of enemies) {
          if (!en.alive) continue;
          en.x += en.vx * dt;
          if (en.x < en.minX) {
            en.x = en.minX;
            en.vx = Math.abs(en.vx);
          } else if (en.x > en.maxX) {
            en.x = en.maxX;
            en.vx = -Math.abs(en.vx);
          }

          const hit =
            player.x + player.w > en.x + 4 &&
            player.x < en.x + en.w - 4 &&
            player.y + player.h > en.y + 4 &&
            player.y < en.y + en.h;

          if (hit) {
            if (player.vy > 1 && prevY + player.h <= en.y + 18) {
              en.alive = false;
              player.vy = -10.5;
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

        // Level Gate / Finish Portal
        if (portalCooldown > 0) portalCooldown = Math.max(0, portalCooldown - dt);
        if (player.x + player.w >= finishX && player.x <= finishX + 44) {
          const prog = progressRef.current;
          if (prog.canAdvanceLevel) {
            if (portalCooldown <= 0) {
              portalCooldown = 90;
              callbacksRef.current.onReachFinish();
            }
          } else {
            if (prog.answeredCount < prog.totalQuestions) {
              promptNotice = `Gerbang Level ${level + 1} Terkunci! Selesaikan ${prog.totalQuestions} soal & raih ${prog.requiredCorrect} benar (${prog.answeredCount}/${prog.totalQuestions} · Benar ${prog.correctCount}/${prog.requiredCorrect})`;
            } else {
              promptNotice = `Belum bisa naik level! Jawaban benar ${prog.correctCount}/${prog.totalQuestions} (min. ${prog.requiredCorrect}). Terus bermain atau klik Ulangi Soal Level ${level}.`;
            }
            promptTimer = 110;
          }
        }

        if (promptTimer > 0) promptTimer = Math.max(0, promptTimer - dt);

        // Smooth look-ahead camera
        const lookAhead = player.facing * 55;
        const targetCam = player.x + lookAhead - logicalViewW * 0.34;
        const maxCam = Math.max(0, worldWidth - logicalViewW);
        const clampedTarget = Math.max(0, Math.min(maxCam, targetCam));
        const camLerp = 1 - Math.pow(1 - 0.14, dt);
        cameraX += (clampedTarget - cameraX) * camLerp;
      }

      // RENDER with crisp DPR
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, viewW, viewH);

      const sky = ctx.createLinearGradient(0, 0, 0, viewH);
      sky.addColorStop(0, biome.skyTop);
      sky.addColorStop(0.6, biome.skyMid);
      sky.addColorStop(1, biome.skyBot);
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, viewW, viewH);

      ctx.save();
      ctx.translate(0, offsetY);
      ctx.scale(scale, scale);

      // Parallax distant mountains
      ctx.fillStyle = biome.hill;
      for (let mx = -((cameraX * 0.25) % 400); mx < logicalViewW + 400; mx += 400) {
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
        if (p.x + p.w < cameraX - 80 || p.x > cameraX + logicalViewW + 80) continue;
        if (i === 0) {
          ctx.fillStyle = '#3E2723';
          ctx.fillRect(p.x, p.y, p.w, p.h + 200);
          ctx.fillStyle = biome.grass;
          ctx.fillRect(p.x, p.y, p.w, 14);
        } else {
          ctx.fillStyle = '#78350F';
          ctx.beginPath();
          ctx.roundRect(p.x, p.y, p.w, p.h, 6);
          ctx.fill();
          ctx.fillStyle = biome.platTop;
          ctx.beginPath();
          ctx.roundRect(p.x, p.y, p.w, 7, [6, 6, 0, 0]);
          ctx.fill();
        }
      }

      // Level Gate / Finish Portal
      const unlocked = progressRef.current.canAdvanceLevel;
      ctx.fillStyle = '#E2E8F0';
      ctx.fillRect(finishX, groundY - 140, 8, 140);
      ctx.fillStyle = unlocked ? '#10B981' : '#EF4444';
      ctx.beginPath();
      ctx.moveTo(finishX + 8, groundY - 138);
      ctx.lineTo(finishX + 76, groundY - 116);
      ctx.lineTo(finishX + 8, groundY - 94);
      ctx.fill();
      ctx.fillStyle = '#FDF6E3';
      ctx.font = 'bold 12px Plus Jakarta Sans, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(unlocked ? `PORTAL LVL ${level + 1}` : 'TERKUNCI', finishX + 18, groundY - 150);

      // Gems
      const tFloat = now * 0.005;
      for (const gem of gems) {
        if (gem.collected) continue;
        if (gem.x < cameraX - 40 || gem.x > cameraX + logicalViewW + 40) continue;
        ctx.save();
        ctx.translate(gem.x, gem.y + Math.sin(tFloat + gem.x) * 3);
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
        if (box.x + box.w < cameraX - 40 || box.x > cameraX + logicalViewW + 40) continue;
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
        if (en.x + en.w < cameraX - 40 || en.x > cameraX + logicalViewW + 40) continue;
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
      if (Math.floor(player.invulnTimer) % 8 < 5) {
        ctx.save();
        ctx.translate(player.x + player.w / 2, player.y + player.h / 2);
        if (player.facing < 0) ctx.scale(-1, 1);

        const stride = player.grounded ? Math.sin(player.walkCycle) * 4 : 3;

        ctx.fillStyle = '#92400E';
        ctx.fillRect(-20, -4, 10, 20);
        ctx.fillStyle = '#F59E0B';
        ctx.beginPath();
        ctx.roundRect(-12, -8, 24, 24, 6);
        ctx.fill();

        ctx.fillStyle = '#1E293B';
        ctx.fillRect(-10 - stride * 0.5, 15, 8, 11);
        ctx.fillRect(2 + stride * 0.5, 15, 8, 11);

        ctx.fillStyle = '#FDBA74';
        ctx.beginPath();
        ctx.arc(0, -16, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1B4332';
        ctx.beginPath();
        ctx.arc(4, -17, 2, 0, Math.PI * 2);
        ctx.fill();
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
        const bannerW = Math.min(viewW - 24, 620);
        ctx.fillStyle = 'rgba(27, 67, 50, 0.94)';
        ctx.beginPath();
        ctx.roundRect(viewW / 2 - bannerW / 2, 74, bannerW, 44, 12);
        ctx.fill();
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.65)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = '#FDE68A';
        ctx.font = 'bold 12px Plus Jakarta Sans, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(promptNotice, viewW / 2, 96, bannerW - 24);
      }
    };

    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', resetAllInputs);
      window.removeEventListener('resize', resize);
    };
  }, [level, totalQuestions]);

  // Smooth drag / tap direct canvas interaction (works for both mouse & touch)
  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    canvasPointerRef.current = { id: e.pointerId, startX: e.clientX, startY: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);

    if (relY < rect.height * 0.36) {
      inputRef.current.canvasJump = true;
    } else if (relX < rect.width * 0.42) {
      inputRef.current.canvasLeft = true;
    } else if (relX > rect.width * 0.58) {
      inputRef.current.canvasRight = true;
    } else {
      inputRef.current.canvasJump = true;
    }
  };

  const handleCanvasPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const start = canvasPointerRef.current;
    if (!start || start.id !== e.pointerId) return;
    const dx = e.clientX - start.startX;
    const dy = e.clientY - start.startY;
    if (dy < -28) {
      inputRef.current.canvasJump = true;
    }
    if (dx < -20) {
      inputRef.current.canvasLeft = true;
      inputRef.current.canvasRight = false;
    } else if (dx > 20) {
      inputRef.current.canvasRight = true;
      inputRef.current.canvasLeft = false;
    }
  };

  const handleCanvasPointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (canvasPointerRef.current?.id === e.pointerId) {
      canvasPointerRef.current = null;
      inputRef.current.canvasLeft = false;
      inputRef.current.canvasRight = false;
      inputRef.current.canvasJump = false;
    }
  };

  // Multi-touch safe button bindings so holding Move + pressing Jump works smoothly on HP/Tablet
  const bindMoveButton = (
    setRef: React.MutableRefObject<Set<number>>,
    field: 'btnLeft' | 'btnRight' | 'btnJump'
  ) => ({
    onPointerDown: (e: React.PointerEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      e.currentTarget.setPointerCapture(e.pointerId);
      setRef.current.add(e.pointerId);
      inputRef.current[field] = true;
    },
    onPointerUp: (e: React.PointerEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      setRef.current.delete(e.pointerId);
      inputRef.current[field] = setRef.current.size > 0;
    },
    onPointerCancel: (e: React.PointerEvent<HTMLButtonElement>) => {
      setRef.current.delete(e.pointerId);
      inputRef.current[field] = setRef.current.size > 0;
    },
  });

  return (
    <div className="relative w-full h-full select-none overflow-hidden">
      <canvas
        ref={canvasRef}
        onPointerDown={handleCanvasPointerDown}
        onPointerMove={handleCanvasPointerMove}
        onPointerUp={handleCanvasPointerUp}
        onPointerCancel={handleCanvasPointerUp}
        className="w-full h-full block touch-none cursor-pointer"
      />

      {/* Adaptive Desktop vs Touch Hint */}
      {!isTouchDevice ? (
        <div className="pointer-events-none absolute bottom-4 left-4 text-xs text-[#FDF6E3]/85 bg-[#0D2118]/75 border border-[#2D6A4F]/60 px-3.5 py-2 rounded-xl backdrop-blur-xs">
          Keyboard: <span className="font-semibold text-[#FDE68A]">A / D</span> atau{' '}
          <span className="font-semibold text-[#FDE68A]">Panah</span> · Lompat:{' '}
          <span className="font-semibold text-[#FDE68A]">Spasi / W</span> · Mouse: Klik kiri/kanan/atas layar · Syarat naik level: 10 soal &amp; min. {requiredCorrect} benar
        </div>
      ) : (
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-3 pointer-events-auto">
            <button
              type="button"
              aria-label="Gerak ke kiri"
              {...bindMoveButton(leftPointersRef, 'btnLeft')}
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#1B4332]/85 hover:bg-[#1B4332] border-2 border-[#FDE68A]/50 text-[#FDF6E3] flex items-center justify-center active:scale-95 transition-transform shadow-lg touch-none"
            >
              <ArrowLeft className="w-7 h-7" />
            </button>
            <button
              type="button"
              aria-label="Gerak ke kanan"
              {...bindMoveButton(rightPointersRef, 'btnRight')}
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#1B4332]/85 hover:bg-[#1B4332] border-2 border-[#FDE68A]/50 text-[#FDF6E3] flex items-center justify-center active:scale-95 transition-transform shadow-lg touch-none"
            >
              <ArrowRight className="w-7 h-7" />
            </button>
          </div>

          <button
            type="button"
            {...bindMoveButton(jumpPointersRef, 'btnJump')}
            className="pointer-events-auto px-6 h-14 sm:h-16 rounded-2xl bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] font-bold text-sm inline-flex items-center gap-2 active:scale-95 transition-transform shadow-lg touch-none"
          >
            <ArrowUp className="w-5 h-5" />
            LOMPAT
          </button>
        </div>
      )}
    </div>
  );
};
