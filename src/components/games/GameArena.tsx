import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Eye,
  EyeOff,
  Flag,
  Heart,
  Monitor,
  Pause,
  Play,
  Smartphone,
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
} from '../../types';
import { soundEngine } from '../../utils/audio';
import { formatTimeMMSS, getSecondsUntilCutoff } from '../../utils/security';
import { QuestionModal } from '../QuestionModal';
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
  onFinishExam: (result: ExamResult) => void;
  onExitPreview?: () => void;
}

export const GameArena: React.FC<GameArenaProps> = ({
  student,
  pkg,
  gameMode,
  settings,
  isPreviewTest = false,
  onFinishExam,
  onExitPreview,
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

  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const answersRef = useRef<AnswerRecord[]>([]);
  answersRef.current = answers;

  const [activeQuestionIdx, setActiveQuestionIdx] = useState<number | null>(null);
  const pendingResolveRef = useRef<((isCorrect: boolean) => void) | null>(null);
  const finishedRef = useRef(false);
  const startTimestampRef = useRef(Date.now());

  useEffect(() => {
    const coarse = window.matchMedia?.('(pointer: coarse)').matches || 'ontouchstart' in window;
    setIsTouchDevice(Boolean(coarse));
  }, []);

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

  const handleTriggerQuestion = (onResolved: (isCorrect: boolean) => void) => {
    const nextIdx = answersRef.current.length;
    if (nextIdx >= preparedQuestions.length) {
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
    const nextAnswers = [...answersRef.current, record];
    answersRef.current = nextAnswers;
    setAnswers(nextAnswers);
  };

  const handleContinueAfterModal = (isCorrect: boolean) => {
    setActiveQuestionIdx(null);
    const cb = pendingResolveRef.current;
    pendingResolveRef.current = null;
    if (cb) cb(isCorrect);
  };

  const handleLoseLife = () => {
    setLives((prev) => {
      const next = prev - 1;
      if (next <= 0) {
        setTimeout(() => finalizeExam(answersRef.current), 250);
        return 0;
      }
      return next;
    });
  };

  const estScore =
    preparedQuestions.length > 0
      ? Math.round((answers.filter((a) => a.isCorrect).length / preparedQuestions.length) * 100)
      : 0;

  const isLowTime = secondsLeft <= 60;

  return (
    <div className="fixed inset-0 z-40 bg-[#0D2118] flex flex-col overflow-hidden">
      {/* Universal HUD */}
      {!hudHidden ? (
        <header className="bg-[#143627]/95 border-b border-[#2D6A4F] px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[#FDF6E3] z-20">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="px-2.5 py-1 rounded-lg bg-[#F59E0B] text-[#1B4332] font-mono font-bold text-xs shrink-0">
              {pkg.code}
            </span>
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-bold truncate">
                {student.name} · Kelas {student.grade}
              </div>
              <div className="text-[11px] text-[#FDF6E3]/75 flex items-center gap-2">
                <span className="inline-flex items-center gap-1">
                  {isTouchDevice ? (
                    <>
                      <Smartphone className="w-3 h-3" /> Mode Sentuh
                    </>
                  ) : (
                    <>
                      <Monitor className="w-3 h-3" /> Mode Desktop
                    </>
                  )}
                </span>
                <span>·</span>
                <span className="tabular-nums">Skor Game: {gameScore}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {/* Lives */}
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#1B4332] border border-[#2D6A4F] text-xs font-bold tabular-nums">
              <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" />
              <span>{lives}</span>
            </div>

            {/* Question Progress & Est Score */}
            <div className="px-2.5 py-1 rounded-lg bg-[#1B4332] border border-[#2D6A4F] text-xs font-semibold tabular-nums">
              Soal {answers.length}/{preparedQuestions.length} · Est. {estScore}
            </div>

            {/* Countdown Timer */}
            <div
              className={`px-3 py-1 rounded-lg font-mono font-bold text-xs sm:text-sm tabular-nums border ${
                isLowTime
                  ? 'bg-red-600 text-white border-red-400 animate-pulse'
                  : 'bg-[#1B4332] text-[#FDE68A] border-[#2D6A4F]'
              }`}
            >
              ⏳ {formatTimeMMSS(secondsLeft)}
            </div>

            {/* Controls */}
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

            <button
              type="button"
              onClick={() => finalizeExam(answersRef.current)}
              className="px-3 py-1.5 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] font-bold text-xs inline-flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <Flag className="w-3.5 h-3.5" />
              {isPreviewTest ? 'Tutup Uji' : 'Selesaikan'}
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
          <span>{formatTimeMMSS(secondsLeft)}</span>
          <span>·</span>
          <span>
            {answers.length}/{preparedQuestions.length}
          </span>
        </button>
      )}

      {/* Active Game Canvas */}
      <div className="relative flex-1 w-full overflow-hidden">
        {gameMode === 'platformer' && (
          <PlatformerCanvas
            paused={paused || activeQuestionIdx !== null}
            totalQuestions={preparedQuestions.length}
            answeredCount={answers.length}
            onTriggerQuestion={handleTriggerQuestion}
            onScoreAdd={(pts) => setGameScore((s) => s + pts)}
            onLoseLife={handleLoseLife}
            onReachFinish={() => finalizeExam(answersRef.current)}
          />
        )}

        {gameMode === 'slingshot' && (
          <SlingshotCanvas
            paused={paused || activeQuestionIdx !== null}
            totalQuestions={preparedQuestions.length}
            answeredCount={answers.length}
            onTriggerQuestion={handleTriggerQuestion}
            onScoreAdd={(pts) => setGameScore((s) => s + pts)}
            onReachFinish={() => finalizeExam(answersRef.current)}
          />
        )}

        {gameMode === 'defense' && (
          <LaneDefenseCanvas
            paused={paused || activeQuestionIdx !== null}
            totalQuestions={preparedQuestions.length}
            answeredCount={answers.length}
            onTriggerQuestion={handleTriggerQuestion}
            onScoreAdd={(pts) => setGameScore((s) => s + pts)}
            onLoseLife={handleLoseLife}
            onReachFinish={() => finalizeExam(answersRef.current)}
          />
        )}

        {/* Pause Overlay */}
        {paused && activeQuestionIdx === null && (
          <div className="absolute inset-0 z-20 bg-[#0D2118]/75 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-[#FFFDF7] text-[#1B4332] rounded-2xl p-6 max-w-sm w-full text-center space-y-4 shadow-2xl">
              <h3 className="font-display text-2xl font-bold">Petualangan Dijeda</h3>
              <p className="text-sm text-[#40594D]">
                Sisa waktu ujian: <span className="font-mono font-bold">{formatTimeMMSS(secondsLeft)}</span>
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
