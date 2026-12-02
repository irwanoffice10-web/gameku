import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Flag,
  Heart,
  Lock,
  Monitor,
  Pause,
  Play,
  RotateCcw,
  Smartphone,
  Trophy,
  Unlock,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  AnswerRecord,
  ExamResult,
  ExamSettings,
  GameMode,
  Question,
  QuestionPackage,
  Student,
  TargetClass,
} from '../../types';
import { soundEngine } from '../../utils/audio';
import { formatTimeMMSS, getSecondsUntilCutoff, resolvePackageSubject } from '../../utils/security';
import { QuestionModal } from '../QuestionModal';
import { DirectExamArena, DirectExamItem } from './DirectExamArena';
import { LaneDefenseCanvas } from './LaneDefenseCanvas';
import { PlatformerCanvas } from './PlatformerCanvas';
import { SlingshotCanvas } from './SlingshotCanvas';

interface PreparedQuestion {
  question: Question;
  shuffledOptions: string[];
  optionOrder: number[];
  shuffledCorrectIndices: number[];
}

interface GameArenaProps {
  student: Student;
  pkg: QuestionPackage;
  gameMode: GameMode;
  settings: ExamSettings;
  isPreviewTest?: boolean;
  isGuestPlay?: boolean;
  availablePackages?: QuestionPackage[];
  focusGradeFilter?: TargetClass;
  onFocusGradeFilterChange?: (next: TargetClass) => void;
  onSelectPackage?: (pkg: QuestionPackage) => void;
  initialQuestionIdx?: number;
  onFinishExam: (result: ExamResult) => void;
  onExitPreview?: () => void;
  onExitGuest?: () => void;
}

const QUESTIONS_PER_LEVEL = 10;
const MIN_CORRECT_PER_LEVEL = 7;

export const GameArena: React.FC<GameArenaProps> = ({
  student,
  pkg,
  gameMode,
  settings,
  isPreviewTest = false,
  isGuestPlay = false,
  availablePackages,
  focusGradeFilter,
  onFocusGradeFilterChange,
  onSelectPackage,
  initialQuestionIdx = 0,
  onFinishExam,
  onExitPreview,
  onExitGuest,
}) => {
  const preparedQuestions = useMemo<PreparedQuestion[]>(() => {
    const limit = Math.max(1, Math.min(pkg.questionsPerSession, pkg.questions.length));
    const slice = pkg.questions.slice(0, limit);
    return slice.map((q) => {
      if (!pkg.shuffleOptions || q.type === 'BS') {
        const order = q.options.map((_, i) => i);
        return {
          question: q,
          shuffledOptions: q.options,
          optionOrder: order,
          shuffledCorrectIndices: q.correctIndices,
        };
      }
      const order = q.options.map((_, i) => i);
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
      }
      const shuffledOptions = order.map((origIdx) => q.options[origIdx]);
      const shuffledCorrectIndices = order
        .map((origIdx, newIdx) => (q.correctIndices.includes(origIdx) ? newIdx : -1))
        .filter((idx) => idx >= 0);

      return {
        question: q,
        shuffledOptions,
        optionOrder: order,
        shuffledCorrectIndices,
      };
    });
  }, [pkg]);

  const totalLevels = Math.max(1, Math.ceil(preparedQuestions.length / QUESTIONS_PER_LEVEL));

  const initialSeconds = useMemo(() => {
    const durationSec = Math.max(60, settings.durationMinutes * 60);
    const cutoffSec = getSecondsUntilCutoff(settings);
    if (cutoffSec !== null) {
      return Math.max(10, Math.min(durationSec, cutoffSec));
    }
    return durationSec;
  }, [settings]);

  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [lives, setLives] = useState(3);
  const [gameScore, setGameScore] = useState(0);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(soundEngine.isMuted());
  const [hudHidden, setHudHidden] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const [currentLevel, setCurrentLevel] = useState(1);
  const [levelAttempt, setLevelAttempt] = useState(1);
  const [levelGateToast, setLevelGateToast] = useState<string | null>(null);

  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const answersRef = useRef<AnswerRecord[]>([]);
  answersRef.current = answers;

  const [activeQuestionIdx, setActiveQuestionIdx] = useState<number | null>(null);
  const pendingResolveRef = useRef<((isCorrect: boolean) => void) | null>(null);
  const finishedRef = useRef(false);
  const startTimestampRef = useRef(Date.now());

  // Reactive device detection: adapts seamlessly between HP/Tablet touch and Desktop keyboard+mouse
  useEffect(() => {
    const detectInitial = () => {
      const coarse = window.matchMedia?.('(pointer: coarse)').matches;
      const smallViewport = window.innerWidth < 820 && ('ontouchstart' in window || navigator.maxTouchPoints > 0);
      setIsTouchDevice(Boolean(coarse || smallViewport));
    };
    detectInitial();

    const handlePointer = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || e.pointerType === 'pen') {
        setIsTouchDevice(true);
      } else if (e.pointerType === 'mouse' && window.innerWidth >= 820) {
        setIsTouchDevice(false);
      }
    };
    const handleKey = () => {
      if (window.innerWidth >= 768) {
        setIsTouchDevice(false);
      }
    };

    window.addEventListener('pointerdown', handlePointer, { passive: true });
    window.addEventListener('keydown', handleKey, { passive: true });
    window.addEventListener('resize', detectInitial);
    return () => {
      window.removeEventListener('pointerdown', handlePointer);
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('resize', detectInitial);
    };
  }, []);

  // Level slicing & gating computation
  const levelStartIdx = (currentLevel - 1) * QUESTIONS_PER_LEVEL;
  const levelEndIdx = Math.min(preparedQuestions.length, levelStartIdx + QUESTIONS_PER_LEVEL);
  const levelQuestions = preparedQuestions.slice(levelStartIdx, levelEndIdx);
  const levelQuestionIds = useMemo(
    () => new Set(levelQuestions.map((item) => item.question.id)),
    [levelQuestions]
  );

  const levelAnswers = useMemo(
    () => answers.filter((a) => levelQuestionIds.has(a.questionId)),
    [answers, levelQuestionIds]
  );

  const requiredQuestions = levelQuestions.length;
  const requiredCorrect =
    requiredQuestions >= QUESTIONS_PER_LEVEL
      ? MIN_CORRECT_PER_LEVEL
      : Math.max(1, Math.ceil(requiredQuestions * 0.7));

  const levelAnsweredCount = levelAnswers.length;
  const levelCorrectCount = levelAnswers.filter((a) => a.isCorrect).length;
  const canAdvanceLevel =
    requiredQuestions > 0 &&
    levelAnsweredCount >= requiredQuestions &&
    levelCorrectCount >= requiredCorrect;
  const levelFailedGate =
    requiredQuestions > 0 &&
    levelAnsweredCount >= requiredQuestions &&
    levelCorrectCount < requiredCorrect;

  const finalizeExam = (finalAnswers: AnswerRecord[]) => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    if (isPreviewTest && onExitPreview) {
      onExitPreview();
      return;
    }

    const total = preparedQuestions.length;
    const correctCount = finalAnswers.filter((a) => a.isCorrect).length;
    const wrongCount = total - correctCount;
    const score = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const durationUsedSeconds = Math.max(
      1,
      Math.round((Date.now() - startTimestampRef.current) / 1000)
    );

    if (score >= 75) soundEngine.playVictory();

    onFinishExam({
      id: `res-${Date.now()}`,
      nis: student.nis,
      nisn: student.nisn,
      studentName: student.name,
      grade: student.grade,
      absentNo: student.absentNo,
      packageId: pkg.id,
      packageCode: pkg.code,
      packageTitle: pkg.title,
      subject: resolvePackageSubject(pkg),
      gameMode,
      score,
      correctCount,
      wrongCount,
      totalQuestions: total,
      durationUsedSeconds,
      status: score >= 75 ? 'TUNTAS' : 'REMEDIAL',
      completedAt: new Date().toISOString(),
      answers: finalAnswers,
    });
  };

  // Timer & Hard Cutoff Enforcement
  useEffect(() => {
    const interval = setInterval(() => {
      if (paused || finishedRef.current) return;
      const cutoff = getSecondsUntilCutoff(settings);
      if (cutoff !== null && cutoff <= 0) {
        clearInterval(interval);
        finalizeExam(answersRef.current);
        return;
      }
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          finalizeExam(answersRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [paused, settings]);

  // Trigger the next unanswered question inside the current level
  const handleTriggerQuestion = (onResolved: (isCorrect: boolean) => void) => {
    const answeredIds = new Set(answersRef.current.map((a) => a.questionId));
    let nextIdx: number | null = null;
    for (let i = levelStartIdx; i < levelEndIdx; i++) {
      if (!answeredIds.has(preparedQuestions[i].question.id)) {
        nextIdx = i;
        break;
      }
    }
    if (nextIdx === null) {
      onResolved(true);
      return;
    }
    soundEngine.playPrasasti();
    pendingResolveRef.current = onResolved;
    setActiveQuestionIdx(nextIdx);
  };

  const handleAnswerLocked = (selectedIndices: number[], isCorrect: boolean) => {
    if (activeQuestionIdx === null) return;
    const item = preparedQuestions[activeQuestionIdx];
    const record: AnswerRecord = {
      questionId: item.question.id,
      prompt: item.question.prompt,
      topic: item.question.topic,
      cognitiveLevel: item.question.cognitiveLevel,
      type: item.question.type,
      stimulus: item.question.stimulus,
      options: item.shuffledOptions,
      correctIndices: item.shuffledCorrectIndices,
      selectedIndices,
      isCorrect,
      explanation: item.question.explanation,
      optionOrder: item.optionOrder,
    };

    const filtered = answersRef.current.filter((a) => a.questionId !== record.questionId);
    const nextAnswers = [...filtered, record];
    answersRef.current = nextAnswers;
    setAnswers(nextAnswers);
  };

  const handleContinueAfterModal = (isCorrect: boolean) => {
    setActiveQuestionIdx(null);
    const cb = pendingResolveRef.current;
    pendingResolveRef.current = null;
    if (cb) cb(isCorrect);
  };

  const handleDirectAnswerLocked = (
    item: DirectExamItem,
    selectedIndices: number[],
    isCorrect: boolean
  ) => {
    const record: AnswerRecord = {
      questionId: item.question.id,
      prompt: item.question.prompt,
      topic: item.question.topic,
      cognitiveLevel: item.question.cognitiveLevel,
      type: item.question.type,
      stimulus: item.question.stimulus,
      options: item.shuffledOptions,
      correctIndices: item.shuffledCorrectIndices,
      selectedIndices,
      isCorrect,
      explanation: item.question.explanation,
      optionOrder: item.optionOrder,
    };

    const filtered = answersRef.current.filter((a) => a.questionId !== record.questionId);
    const nextAnswers = [...filtered, record];
    answersRef.current = nextAnswers;
    setAnswers(nextAnswers);
  };

  // Allow free play: when hearts drop to 0, recover hearts cleanly at checkpoint so students can play as much as they want
  const handleLoseLife = () => {
    setLives((prev) => {
      if (prev <= 1) {
        setLevelGateToast('Energi pulih! Terus lanjutkan petualanganmu di level ini.');
        setTimeout(() => setLevelGateToast(null), 2800);
        return 3;
      }
      return prev - 1;
    });
  };

  const handleAdvanceLevel = () => {
    if (!canAdvanceLevel) {
      setLevelGateToast(
        `Syarat naik level belum terpenuhi: selesaikan ${requiredQuestions} soal dan minimal ${requiredCorrect} benar.`
      );
      setTimeout(() => setLevelGateToast(null), 3500);
      return;
    }

    if (currentLevel < totalLevels) {
      soundEngine.playVictory();
      setCurrentLevel((lvl) => lvl + 1);
      setLevelAttempt(1);
      setLives(3);
      setGameScore((s) => s + 250);
      setLevelGateToast(`Selamat! Naik ke Level ${currentLevel + 1}.`);
      setTimeout(() => setLevelGateToast(null), 3000);
    } else {
      finalizeExam(answersRef.current);
    }
  };

  const handleRetryCurrentLevel = () => {
    const remaining = answersRef.current.filter((a) => !levelQuestionIds.has(a.questionId));
    answersRef.current = remaining;
    setAnswers(remaining);
    setLives(3);
    setLevelAttempt((a) => a + 1);
    setLevelGateToast(
      `Tantangan Level ${currentLevel} diulang! Capai minimal ${requiredCorrect} jawaban benar dari ${requiredQuestions} soal.`
    );
    setTimeout(() => setLevelGateToast(null), 3500);
  };

  const estScore =
    preparedQuestions.length > 0
      ? Math.round((answers.filter((a) => a.isCorrect).length / preparedQuestions.length) * 100)
      : 0;

  const isLowTime = secondsLeft <= 60;
  const arenaKey = `${gameMode}-${currentLevel}-${levelAttempt}`;

  return (
    <div className="fixed inset-0 z-40 bg-[#0D2118] flex flex-col overflow-hidden">
      {/* Universal HUD */}
      {!hudHidden ? (
        <header className="bg-[#143627]/95 border-b border-[#2D6A4F] px-2.5 sm:px-5 py-2 flex flex-wrap items-center justify-between gap-2 text-[#FDF6E3] z-20">
          <div className="flex items-center gap-2 min-w-0">
            <span className="px-2 py-1 rounded-lg bg-[#F59E0B] text-[#1B4332] font-mono font-bold text-xs shrink-0">
              {pkg.code}
            </span>
            {gameMode === 'direct' ? (
              <span className="px-2 py-1 rounded-lg bg-[#2D6A4F] text-[#FDE68A] font-bold text-xs shrink-0">
                Tanpa Game
              </span>
            ) : (
              <span className="px-2 py-1 rounded-lg bg-[#2D6A4F] text-[#FDE68A] font-bold text-xs shrink-0 tabular-nums">
                Level {currentLevel}/{totalLevels}
              </span>
            )}
            <div className="min-w-0 hidden sm:block">
              <div className="text-xs sm:text-sm font-bold truncate">
                {isGuestPlay
                  ? `Latihan Terbuka · Tanpa Login · Kelas ${student.grade}`
                  : `${student.name} · Kelas ${student.grade}`}
              </div>
              <div className="text-[11px] text-[#FDF6E3]/75 flex items-center gap-2">
                {gameMode === 'direct' ? (
                  <span>
                    {isGuestPlay
                      ? 'Mode Latihan Fokus Tanpa Login'
                      : 'Mode Latihan & Ujian Langsung'}
                  </span>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => setIsTouchDevice((v) => !v)}
                      title="Klik untuk beralih tampilan kontrol Sentuh / Desktop"
                      className="inline-flex items-center gap-1 hover:text-[#FDE68A] transition-colors"
                    >
                      {isTouchDevice ? (
                        <>
                          <Smartphone className="w-3 h-3" /> Kontrol Sentuh
                        </>
                      ) : (
                        <>
                          <Monitor className="w-3 h-3" /> Keyboard & Mouse
                        </>
                      )}
                    </button>
                    <span>·</span>
                    <span className="tabular-nums">Skor Game: {gameScore}</span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2.5">
            {gameMode !== 'direct' && (
              <>
                {/* Level Gate Indicator */}
                <div
                  className={`px-2.5 py-1 rounded-lg border text-xs font-bold tabular-nums inline-flex items-center gap-1.5 ${
                    canAdvanceLevel
                      ? 'bg-emerald-700/90 border-emerald-400 text-emerald-50'
                      : levelFailedGate
                      ? 'bg-rose-800/90 border-rose-400 text-rose-100'
                      : 'bg-[#1B4332] border-[#2D6A4F] text-[#FDF6E3]'
                  }`}
                  title="Syarat naik level: selesaikan 10 soal dan minimal 7 benar"
                >
                  {canAdvanceLevel ? (
                    <Unlock className="w-3.5 h-3.5 text-emerald-200" />
                  ) : (
                    <Lock className="w-3.5 h-3.5 text-[#FDE68A]" />
                  )}
                  <span>
                    L{currentLevel}: {levelAnsweredCount}/{requiredQuestions}
                  </span>
                  <span className="opacity-60">·</span>
                  <span
                    className={
                      levelCorrectCount >= requiredCorrect ? 'text-emerald-200' : 'text-[#FDE68A]'
                    }
                  >
                    Benar {levelCorrectCount}/{requiredCorrect}
                  </span>
                </div>

                {/* Lives */}
                <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-[#1B4332] border border-[#2D6A4F] text-xs font-bold tabular-nums">
                  <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" />
                  <span>{lives}</span>
                </div>
              </>
            )}

            {/* Total Progress */}
            <div className="px-2.5 py-1 rounded-lg bg-[#1B4332] border border-[#2D6A4F] text-xs font-semibold tabular-nums">
              {gameMode === 'direct' ? 'Soal' : 'Total'} {answers.length}/{preparedQuestions.length} · Est. {estScore}
            </div>

            {/* Countdown Timer */}
            <div
              className={`px-2.5 py-1 rounded-lg font-mono font-bold text-xs sm:text-sm tabular-nums border ${
                isLowTime
                  ? 'bg-red-600 text-white border-red-400 animate-pulse'
                  : 'bg-[#1B4332] text-[#FDE68A] border-[#2D6A4F]'
              }`}
            >
              {formatTimeMMSS(secondsLeft)}
            </div>

            {/* Controls */}
            <button
              type="button"
              onClick={() => setIsTouchDevice((v) => !v)}
              aria-label="Ubah mode kontrol sentuh atau desktop"
              className="sm:hidden p-1.5 rounded-lg bg-[#1B4332] hover:bg-[#2D6A4F] border border-[#2D6A4F]"
            >
              {isTouchDevice ? <Smartphone className="w-4 h-4" /> : <Monitor className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setMuted(soundEngine.toggleMute())}
              aria-label={muted ? 'Nyalakan suara' : 'Bisukan suara'}
              className="p-1.5 rounded-lg bg-[#1B4332] hover:bg-[#2D6A4F] border border-[#2D6A4F]"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Lanjutkan permainan' : 'Jeda permainan'}
              className="p-1.5 rounded-lg bg-[#1B4332] hover:bg-[#2D6A4F] border border-[#2D6A4F]"
            >
              {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setHudHidden(true)}
              aria-label="Sembunyikan HUD"
              className="p-1.5 rounded-lg bg-[#1B4332] hover:bg-[#2D6A4F] border border-[#2D6A4F]"
            >
              <EyeOff className="w-4 h-4" />
            </button>

            {isGuestPlay && onExitGuest && (
              <button
                type="button"
                onClick={onExitGuest}
                className="px-2.5 py-1.5 rounded-lg bg-[#1B4332] hover:bg-[#2D6A4F] border border-[#2D6A4F] text-[#FDF6E3] font-semibold text-xs inline-flex items-center gap-1 whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Keluar</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => finalizeExam(answersRef.current)}
              className="px-2.5 sm:px-3 py-1.5 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] font-bold text-xs inline-flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <Flag className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isPreviewTest ? 'Tutup Uji' : 'Selesaikan'}</span>
            </button>
          </div>
        </header>
      ) : (
        <button
          type="button"
          onClick={() => setHudHidden(false)}
          className={`fixed top-3 right-3 z-30 px-3.5 py-2 rounded-full border shadow-lg text-xs font-bold inline-flex items-center gap-2 tabular-nums ${
            isLowTime
              ? 'bg-red-600 text-white border-red-400 animate-pulse'
              : 'bg-[#143627]/95 text-[#FDF6E3] border-[#F59E0B]/50'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          <span>L{currentLevel}</span>
          <span>·</span>
          <span>{formatTimeMMSS(secondsLeft)}</span>
          <span>·</span>
          <span>
            {levelAnsweredCount}/{requiredQuestions}
          </span>
        </button>
      )}

      {/* Active Game Canvas or Direct Exam */}
      <div className="relative flex-1 w-full overflow-hidden">
        {gameMode === 'direct' && (
          <DirectExamArena
            items={preparedQuestions}
            answers={answers}
            onAnswerLocked={handleDirectAnswerLocked}
            onFinish={() => finalizeExam(answersRef.current)}
            availablePackages={availablePackages}
            currentPackage={pkg}
            gradeFilter={focusGradeFilter}
            onGradeFilterChange={onFocusGradeFilterChange}
            onSelectPackage={onSelectPackage}
            initialQuestionIdx={initialQuestionIdx}
          />
        )}

        {gameMode === 'platformer' && (
          <PlatformerCanvas
            key={arenaKey}
            level={currentLevel}
            paused={paused || activeQuestionIdx !== null}
            isTouchDevice={isTouchDevice}
            totalQuestions={requiredQuestions}
            answeredCount={levelAnsweredCount}
            correctCount={levelCorrectCount}
            requiredCorrect={requiredCorrect}
            canAdvanceLevel={canAdvanceLevel}
            onTriggerQuestion={handleTriggerQuestion}
            onScoreAdd={(pts) => setGameScore((s) => s + pts)}
            onLoseLife={handleLoseLife}
            onReachFinish={handleAdvanceLevel}
          />
        )}

        {gameMode === 'slingshot' && (
          <SlingshotCanvas
            key={arenaKey}
            level={currentLevel}
            paused={paused || activeQuestionIdx !== null}
            isTouchDevice={isTouchDevice}
            totalQuestions={requiredQuestions}
            answeredCount={levelAnsweredCount}
            correctCount={levelCorrectCount}
            requiredCorrect={requiredCorrect}
            canAdvanceLevel={canAdvanceLevel}
            onTriggerQuestion={handleTriggerQuestion}
            onScoreAdd={(pts) => setGameScore((s) => s + pts)}
          />
        )}

        {gameMode === 'defense' && (
          <LaneDefenseCanvas
            key={arenaKey}
            level={currentLevel}
            paused={paused || activeQuestionIdx !== null}
            isTouchDevice={isTouchDevice}
            totalQuestions={requiredQuestions}
            answeredCount={levelAnsweredCount}
            correctCount={levelCorrectCount}
            requiredCorrect={requiredCorrect}
            canAdvanceLevel={canAdvanceLevel}
            onTriggerQuestion={handleTriggerQuestion}
            onScoreAdd={(pts) => setGameScore((s) => s + pts)}
            onLoseLife={handleLoseLife}
          />
        )}

        {/* Level Gate Banner (Unlock Next Level OR Retry when < 7 correct) */}
        {gameMode !== 'direct' && activeQuestionIdx === null && canAdvanceLevel && (
          <div className="pointer-events-none absolute top-3 left-3 right-3 flex justify-center z-20">
            <div className="pointer-events-auto bg-emerald-900/95 border border-emerald-400 text-emerald-50 rounded-2xl px-4 py-2.5 shadow-xl flex flex-wrap items-center justify-center gap-3 max-w-2xl">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
                {currentLevel < totalLevels ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
                ) : (
                  <Trophy className="w-4 h-4 text-[#FDE68A] shrink-0" />
                )}
                <span>
                  {currentLevel < totalLevels
                    ? `Level ${currentLevel} Tuntas (${levelCorrectCount}/${requiredQuestions} Benar)! Gerbang Level ${currentLevel + 1} Terbuka.`
                    : `Semua Level Selesai (${levelCorrectCount}/${requiredQuestions} Benar di Level ${currentLevel})!`}
                </span>
              </div>
              <button
                type="button"
                onClick={handleAdvanceLevel}
                className="px-3.5 py-1.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] font-bold text-xs inline-flex items-center gap-1.5 shadow-sm"
              >
                {currentLevel < totalLevels ? (
                  <>
                    Naik ke Level {currentLevel + 1}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                ) : (
                  <>
                    <Flag className="w-3.5 h-3.5" />
                    Selesaikan Ujian
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {gameMode !== 'direct' && activeQuestionIdx === null && levelFailedGate && (
          <div className="pointer-events-none absolute top-3 left-3 right-3 flex justify-center z-20">
            <div className="pointer-events-auto bg-[#451A1A]/95 border border-rose-400/70 text-rose-50 rounded-2xl px-4 py-2.5 shadow-xl flex flex-wrap items-center justify-center gap-3 max-w-2xl">
              <div className="flex items-center gap-2 text-xs sm:text-sm">
                <Lock className="w-4 h-4 text-[#FDE68A] shrink-0" />
                <span>
                  Belum bisa naik level: jawaban benar baru{' '}
                  <strong>
                    {levelCorrectCount}/{requiredQuestions}
                  </strong>{' '}
                  (minimal <strong>{requiredCorrect} benar</strong>). Tetap bermain bebas atau ulangi soal level ini!
                </span>
              </div>
              <button
                type="button"
                onClick={handleRetryCurrentLevel}
                className="px-3.5 py-1.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] font-bold text-xs inline-flex items-center gap-1.5 shadow-sm shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Ulangi Soal Level {currentLevel}
              </button>
            </div>
          </div>
        )}

        {/* Transient Gate Toast */}
        {levelGateToast && !canAdvanceLevel && !levelFailedGate && (
          <div className="pointer-events-none absolute top-3 left-3 right-3 flex justify-center z-20">
            <div className="bg-[#143627]/95 border border-[#F59E0B]/60 text-[#FDE68A] rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold shadow-lg text-center max-w-xl">
              {levelGateToast}
            </div>
          </div>
        )}

        {/* Pause Overlay */}
        {paused && activeQuestionIdx === null && (
          <div className="absolute inset-0 z-20 bg-[#0D2118]/75 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-[#FFFDF7] text-[#1B4332] rounded-2xl p-6 max-w-sm w-full text-center space-y-4 shadow-2xl">
              <h3 className="font-display text-2xl font-bold">Petualangan Dijeda</h3>
              <p className="text-sm text-[#40594D]">
                Level {currentLevel}/{totalLevels} · Sisa waktu:{' '}
                <span className="font-mono font-bold">{formatTimeMMSS(secondsLeft)}</span>
              </p>
              <button
                type="button"
                onClick={() => setPaused(false)}
                className="w-full py-3 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] font-bold text-sm"
              >
                Lanjutkan Permainan
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Question Modal */}
      {activeQuestionIdx !== null && preparedQuestions[activeQuestionIdx] && (
        <QuestionModal
          questionNumber={activeQuestionIdx + 1}
          totalQuestions={preparedQuestions.length}
          question={preparedQuestions[activeQuestionIdx].question}
          options={preparedQuestions[activeQuestionIdx].shuffledOptions}
          correctIndices={preparedQuestions[activeQuestionIdx].shuffledCorrectIndices}
          onAnswerLocked={handleAnswerLocked}
          onContinue={handleContinueAfterModal}
        />
      )}
    </div>
  );
};
