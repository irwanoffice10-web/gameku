import React, { useEffect, useRef, useState } from 'react';
import { Shield, Sparkles, Sun, Zap } from 'lucide-react';
import { soundEngine } from '../../utils/audio';

export interface LaneDefenseProps {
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
}

type UnitKind = 'tree' | 'shooter' | 'wall' | 'crystal';

interface Defender {
  row: number;
  col: number;
  kind: UnitKind;
  hp: number;
  maxHp: number;
  cooldown: number;
}

interface Golem {
  id: number;
  row: number;
  x: number;
  hp: number;
  maxHp: number;
  speed: number;
  isPrasasti: boolean;
  triggered: boolean;
}

interface Projectile {
  row: number;
  x: number;
  vx: number;
  damage: number;
  color: string;
}

interface LightOrb {
  id: number;
  x: number;
  y: number;
  targetY: number;
  amount: number;
  life: number;
}

const UNIT_COSTS: Record<UnitKind, number> = {
  tree: 50,
  shooter: 100,
  wall: 50,
  crystal: 150,
};

const DEFENSE_BIOMES = [
  { bg: '#0F291E', cellA: '#1B4332', cellB: '#22543D' },
  { bg: '#0E2436', cellA: '#173A54', cellB: '#1E4C6E' },
  { bg: '#211533', cellA: '#32204D', cellB: '#412A63' },
  { bg: '#29150B', cellA: '#422212', cellB: '#562D18' },
];

export const LaneDefenseCanvas: React.FC<LaneDefenseProps> = ({
  level,
  paused,
  isTouchDevice,
  totalQuestions,
  requiredCorrect,
  onTriggerQuestion,
  onScoreAdd,
  onLoseLife,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  const totalRef = useRef(totalQuestions);
  totalRef.current = totalQuestions;

  const callbacksRef = useRef({
    onTriggerQuestion,
    onScoreAdd,
    onLoseLife,
  });
  callbacksRef.current = { onTriggerQuestion, onScoreAdd, onLoseLife };

  const [selectedUnit, setSelectedUnit] = useState<UnitKind>('shooter');
  const selectedUnitRef = useRef<UnitKind>('shooter');
  selectedUnitRef.current = selectedUnit;

  const [energyDisplay, setEnergyDisplay] = useState(150);
  const energyRef = useRef(150);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const biome = DEFENSE_BIOMES[(Math.max(1, level) - 1) % DEFENSE_BIOMES.length];
    const baseW = 1000;
    const baseH = 520;
    const rows = 4;
    const cols = 8;
    const gridX = 135;
    const gridY = 85;
    const cellW = 98;
    const cellH = 88;
    const golemSpeedScale = 1 + (level - 1) * 0.12;

    const defenders: Defender[] = [
      { row: 1, col: 0, kind: 'tree', hp: 100, maxHp: 100, cooldown: 120 },
      { row: 2, col: 1, kind: 'shooter', hp: 120, maxHp: 120, cooldown: 40 },
    ];
    const golems: Golem[] = [];
    const projectiles: Projectile[] = [];
    const orbs: LightOrb[] = [{ id: 1, x: 340, y: 80, targetY: 200, amount: 25, life: 500 }];
    const laneFlash: number[] = [0, 0, 0, 0];

    let orbClock = 0;
    let spawnClock = 75;
    let prasastiSpawned = 0;
    let nextId = 10;
    let modalActive = false;
    let animId = 0;
    let lastTime = performance.now();
    let hoverCell: { row: number; col: number } | null = null;
    let viewW = 1000;
    let viewH = 520;
    let dpr = 1;

    const updateEnergy = (delta: number) => {
      energyRef.current = Math.max(0, energyRef.current + delta);
      setEnergyDisplay(energyRef.current);
    };

    const triggerPrasasti = (golem: Golem) => {
      if (golem.triggered || modalActive) return;
      golem.triggered = true;
      modalActive = true;
      callbacksRef.current.onTriggerQuestion((isCorrect) => {
        if (isCorrect) {
          laneFlash[golem.row] = 35;
          updateEnergy(100);
          callbacksRef.current.onScoreAdd(120);
          for (let i = golems.length - 1; i >= 0; i--) {
            if (golems[i].row === golem.row) {
              golems.splice(i, 1);
            }
          }
        } else {
          const idx = golems.indexOf(golem);
          if (idx >= 0) golems.splice(idx, 1);
        }
        modalActive = false;
        lastTime = performance.now();
      });
    };

    const getTransform = () => {
      const usableH = Math.max(220, viewH - 72);
      const scale = Math.min(viewW / baseW, usableH / baseH);
      const offX = (viewW - baseW * scale) / 2;
      const offY = Math.max(0, (usableH - baseH * scale) / 2);
      return { scale, offX, offY };
    };

    const toLogical = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const { scale, offX, offY } = getTransform();
      return {
        x: (clientX - rect.left - offX) / scale,
        y: (clientY - rect.top - offY) / scale,
      };
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        hoverCell = null;
        return;
      }
      const pt = toLogical(e.clientX, e.clientY);
      const col = Math.floor((pt.x - gridX) / cellW);
      const row = Math.floor((pt.y - gridY) / cellH);
      if (col >= 0 && col < cols && row >= 0 && row < rows) {
        hoverCell = { row, col };
      } else {
        hoverCell = null;
      }
    };

    const handlePointerLeave = () => {
      hoverCell = null;
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (pausedRef.current || modalActive) return;
      const pt = toLogical(e.clientX, e.clientY);

      // 1. Check Orb click/tap (generous touch radius)
      const orbHitRadius = e.pointerType === 'touch' ? 40 : 30;
      for (let i = orbs.length - 1; i >= 0; i--) {
        const orb = orbs[i];
        if (Math.hypot(pt.x - orb.x, pt.y - orb.y) <= orbHitRadius) {
          updateEnergy(orb.amount);
          soundEngine.playGem();
          orbs.splice(i, 1);
          return;
        }
      }

      // 2. Check Pembawa Prasasti click/tap
      const prasastiRadius = e.pointerType === 'touch' ? 44 : 36;
      for (const g of golems) {
        if (g.isPrasasti && !g.triggered) {
          const gy = gridY + g.row * cellH + cellH / 2;
          if (Math.hypot(pt.x - g.x, pt.y - gy) <= prasastiRadius) {
            triggerPrasasti(g);
            return;
          }
        }
      }

      // 3. Place Defender on Grid
      const col = Math.floor((pt.x - gridX) / cellW);
      const row = Math.floor((pt.y - gridY) / cellH);
      if (col >= 0 && col < cols && row >= 0 && row < rows) {
        const occupied = defenders.some((d) => d.row === row && d.col === col);
        if (occupied) return;
        const kind = selectedUnitRef.current;
        const cost = UNIT_COSTS[kind];
        if (energyRef.current >= cost) {
          updateEnergy(-cost);
          soundEngine.playGem();
          defenders.push({
            row,
            col,
            kind,
            hp: kind === 'wall' ? 350 : 120,
            maxHp: kind === 'wall' ? 350 : 120,
            cooldown: kind === 'tree' ? 160 : 45,
          });
        }
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '1') setSelectedUnit('tree');
      else if (e.key === '2') setSelectedUnit('shooter');
      else if (e.key === '3') setSelectedUnit('wall');
      else if (e.key === '4') setSelectedUnit('crystal');
    };

    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerleave', handlePointerLeave);
    canvas.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);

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
        orbClock += dt;
        spawnClock += dt;

        if (orbClock >= 260) {
          orbClock = 0;
          orbs.push({
            id: nextId++,
            x: gridX + 80 + Math.random() * (cols * cellW - 160),
            y: 40,
            targetY: gridY + 60 + Math.random() * (rows * cellH - 120),
            amount: 25,
            life: 600,
          });
        }

        // Continuous waves so students can defend & play freely as long as desired
        if (spawnClock >= 165) {
          spawnClock = 0;
          const activePrasasti = golems.filter((g) => g.isPrasasti && !g.triggered);
          const needMore = prasastiSpawned < totalRef.current;
          const spawnPrasasti = needMore && activePrasasti.length < 2;
          const busyRows = new Set(activePrasasti.map((g) => g.row));
          const candidateRows = [0, 1, 2, 3].filter((r) => !busyRows.has(r));
          const row =
            candidateRows.length > 0
              ? candidateRows[Math.floor(Math.random() * candidateRows.length)]
              : Math.floor(Math.random() * rows);

          if (spawnPrasasti) prasastiSpawned++;
          golems.push({
            id: nextId++,
            row,
            x: gridX + cols * cellW + 30,
            hp: spawnPrasasti ? 110 : 80,
            maxHp: spawnPrasasti ? 110 : 80,
            speed: (spawnPrasasti ? 0.58 : 0.64) * golemSpeedScale,
            isPrasasti: spawnPrasasti,
            triggered: false,
          });
        }

        // Defenders action
        for (const d of defenders) {
          d.cooldown -= dt;
          if (d.cooldown <= 0) {
            if (d.kind === 'tree') {
              orbs.push({
                id: nextId++,
                x: gridX + d.col * cellW + cellW / 2,
                y: gridY + d.row * cellH + cellH / 2 - 15,
                targetY: gridY + d.row * cellH + cellH / 2 + 12,
                amount: 25,
                life: 520,
              });
              d.cooldown = 300;
            } else if (d.kind === 'shooter' || d.kind === 'crystal') {
              const hasTarget = golems.some(
                (g) => g.row === d.row && g.x > gridX + d.col * cellW
              );
              if (hasTarget) {
                projectiles.push({
                  row: d.row,
                  x: gridX + d.col * cellW + cellW * 0.72,
                  vx: d.kind === 'crystal' ? 7 : 5.5,
                  damage: d.kind === 'crystal' ? 42 : 24,
                  color: d.kind === 'crystal' ? '#38BDF8' : '#FBBF24',
                });
                soundEngine.playShoot();
                d.cooldown = d.kind === 'crystal' ? 72 : 58;
              } else {
                d.cooldown = 15;
              }
            }
          }
        }

        // Projectiles update
        for (let i = projectiles.length - 1; i >= 0; i--) {
          const p = projectiles[i];
          p.x += p.vx * dt;
          let hit = false;
          for (let j = golems.length - 1; j >= 0; j--) {
            const g = golems[j];
            if (g.row === p.row && Math.abs(g.x - p.x) < 22) {
              hit = true;
              if (g.isPrasasti && !g.triggered) {
                triggerPrasasti(g);
              } else {
                g.hp -= p.damage;
                if (g.hp <= 0) {
                  golems.splice(j, 1);
                  callbacksRef.current.onScoreAdd(20);
                }
              }
              break;
            }
          }
          if (hit || p.x > baseW) projectiles.splice(i, 1);
        }

        // Golems advance & attack defenders
        for (let i = golems.length - 1; i >= 0; i--) {
          const g = golems[i];
          const blocking = defenders.find(
            (d) =>
              d.row === g.row &&
              g.x - (gridX + d.col * cellW + cellW / 2) < 34 &&
              g.x - (gridX + d.col * cellW + cellW / 2) > -10
          );
          if (blocking) {
            blocking.hp -= 0.65 * dt;
            if (blocking.hp <= 0) {
              const dIdx = defenders.indexOf(blocking);
              if (dIdx >= 0) defenders.splice(dIdx, 1);
            }
          } else {
            g.x -= g.speed * dt;
          }

          if (g.x < gridX - 24) {
            if (g.isPrasasti && !g.triggered) {
              triggerPrasasti(g);
            } else {
              golems.splice(i, 1);
              soundEngine.playWrong();
              callbacksRef.current.onLoseLife();
            }
          }
        }

        // Orbs fall
        for (let i = orbs.length - 1; i >= 0; i--) {
          const o = orbs[i];
          if (o.y < o.targetY) o.y += 1.4 * dt;
          o.life -= dt;
          if (o.life <= 0) orbs.splice(i, 1);
        }

        for (let r = 0; r < rows; r++) {
          if (laneFlash[r] > 0) laneFlash[r] = Math.max(0, laneFlash[r] - dt);
        }
      }

      // RENDER with crisp DPR
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, viewW, viewH);
      ctx.fillStyle = biome.bg;
      ctx.fillRect(0, 0, viewW, viewH);

      const { scale, offX, offY } = getTransform();

      ctx.save();
      ctx.translate(offX, offY);
      ctx.scale(scale, scale);

      // Left Tower Zone
      ctx.fillStyle = '#78350F';
      ctx.fillRect(40, gridY - 6, 72, rows * cellH + 12);
      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(46, gridY, 60, rows * cellH);
      ctx.fillStyle = '#1B4332';
      ctx.font = 'bold 13px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('BENTENG', 76, gridY + (rows * cellH) / 2);

      // Grid lanes
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = gridX + c * cellW;
          const y = gridY + r * cellH;
          ctx.fillStyle = (r + c) % 2 === 0 ? biome.cellA : biome.cellB;
          ctx.fillRect(x, y, cellW - 2, cellH - 2);

          // Desktop mouse hover preview
          if (hoverCell && hoverCell.row === r && hoverCell.col === c) {
            const occupied = defenders.some((d) => d.row === r && d.col === c);
            const affordable = energyRef.current >= UNIT_COSTS[selectedUnitRef.current];
            ctx.strokeStyle = !occupied && affordable ? '#FDE68A' : '#F87171';
            ctx.lineWidth = 2.5;
            ctx.strokeRect(x + 2, y + 2, cellW - 6, cellH - 6);
          }
        }
        if (laneFlash[r] > 0) {
          ctx.fillStyle = `rgba(251, 191, 36, ${laneFlash[r] / 45})`;
          ctx.fillRect(gridX, gridY + r * cellH, cols * cellW, cellH);
        }
      }

      // Defenders
      for (const d of defenders) {
        const cx = gridX + d.col * cellW + cellW / 2;
        const cy = gridY + d.row * cellH + cellH / 2;
        ctx.save();
        if (d.kind === 'tree') {
          ctx.fillStyle = '#F59E0B';
          ctx.beginPath();
          ctx.arc(cx, cy - 4, 20, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#FEF3C7';
          ctx.font = 'bold 16px Fredoka';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('☀', cx, cy - 4);
        } else if (d.kind === 'shooter') {
          ctx.fillStyle = '#10B981';
          ctx.beginPath();
          ctx.arc(cx, cy, 20, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#34D399';
          ctx.fillRect(cx + 8, cy - 6, 18, 12);
        } else if (d.kind === 'wall') {
          ctx.fillStyle = '#64748B';
          ctx.beginPath();
          ctx.roundRect(cx - 18, cy - 24, 36, 48, 8);
          ctx.fill();
          ctx.strokeStyle = '#CBD5E1';
          ctx.lineWidth = 2;
          ctx.stroke();
        } else {
          ctx.fillStyle = '#0284C7';
          ctx.beginPath();
          ctx.moveTo(cx, cy - 24);
          ctx.lineTo(cx + 22, cy);
          ctx.lineTo(cx, cy + 24);
          ctx.lineTo(cx - 22, cy);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      // Projectiles
      for (const p of projectiles) {
        const py = gridY + p.row * cellH + cellH / 2;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, py, 7, 0, Math.PI * 2);
        ctx.fill();
      }

      // Golems & Pembawa Prasasti
      for (const g of golems) {
        const gy = gridY + g.row * cellH + cellH / 2;
        ctx.save();
        if (g.isPrasasti) {
          ctx.fillStyle = '#F59E0B';
          ctx.strokeStyle = '#FDF6E3';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.roundRect(g.x - 20, gy - 24, 40, 48, 8);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#1B4332';
          ctx.font = 'bold 24px Fredoka';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('?', g.x, gy + 1);
        } else {
          ctx.fillStyle = '#DC2626';
          ctx.beginPath();
          ctx.roundRect(g.x - 16, gy - 22, 32, 44, 8);
          ctx.fill();
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(g.x - 9, gy - 10, 6, 6);
          ctx.fillRect(g.x + 2, gy - 10, 6, 6);
        }
        ctx.fillStyle = 'rgba(0,0,0,0.4)';
        ctx.fillRect(g.x - 16, gy - 31, 32, 4);
        ctx.fillStyle = g.isPrasasti ? '#FDE68A' : '#EF4444';
        ctx.fillRect(g.x - 16, gy - 31, 32 * Math.max(0, g.hp / g.maxHp), 4);
        ctx.restore();
      }

      // Orbs
      for (const o of orbs) {
        ctx.fillStyle = '#FBBF24';
        ctx.strokeStyle = '#FEF3C7';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(o.x, o.y, 17, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#1B4332';
        ctx.font = 'bold 11px Plus Jakarta Sans';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('+25', o.x, o.y);
      }

      ctx.restore();
    };

    animId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
      canvas.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', resize);
    };
  }, [level]);

  const cards: { id: UnitKind; keyHint: string; label: string; cost: number; icon: React.FC<{ className?: string }> }[] = [
    { id: 'tree', keyHint: '1', label: 'Pohon Cahaya', cost: 50, icon: Sun },
    { id: 'shooter', keyHint: '2', label: 'Penembak Cahaya', cost: 100, icon: Zap },
    { id: 'wall', keyHint: '3', label: 'Perisai Batu', cost: 50, icon: Shield },
    { id: 'crystal', keyHint: '4', label: 'Katapel Kristal', cost: 150, icon: Sparkles },
  ];

  return (
    <div className="relative w-full h-full select-none overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full block touch-none cursor-crosshair" />

      {/* Bottom Unit Selection Dock */}
      <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="pointer-events-auto px-3 py-2 rounded-xl bg-[#143627]/95 border border-[#F59E0B]/50 text-[#FDE68A] font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 tabular-nums">
          <Sun className="w-4 h-4 text-[#F59E0B]" />
          <span>Energi: {energyDisplay}</span>
          {!isTouchDevice && (
            <span className="hidden lg:inline text-[11px] font-normal text-[#FDF6E3]/75 ml-1">
              · Tombol 1–4 · Min. {requiredCorrect} benar untuk naik level
            </span>
          )}
        </div>

        <div className="pointer-events-auto flex flex-wrap items-center gap-1.5 sm:gap-2">
          {cards.map((c) => {
            const Icon = c.icon;
            const active = selectedUnit === c.id;
            const affordable = energyDisplay >= c.cost;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedUnit(c.id)}
                className={`px-2.5 sm:px-3 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#F59E0B] text-[#1B4332] border-[#FDF6E3] shadow-md'
                    : affordable
                    ? 'bg-[#1B4332]/90 text-[#FDF6E3] border-[#2D6A4F] hover:border-[#F59E0B]'
                    : 'bg-[#143627]/70 text-[#FDF6E3]/50 border-[#2D6A4F]/40'
                }`}
              >
                {!isTouchDevice && (
                  <span className="hidden sm:inline font-mono text-[10px] opacity-75">
                    [{c.keyHint}]
                  </span>
                )}
                <Icon className="w-4 h-4" />
                <span>{c.label}</span>
                <span className="font-mono">({c.cost})</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
