'use client';

import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Gamepad2,
  Shuffle,
  CheckCircle2,
  XCircle,
  Trophy,
  HelpCircle,
  ArrowRight,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { NAMAZ_CONDITIONS, QUIZ_QUESTIONS, type NamazCondition } from '@/lib/magazineData';
import { TrophyBadgeIllustration } from '@/components/Illustrations';
import { ConfettiBurst } from '@/components/ConfettiBurst';

function deterministicShuffle<T>(arr: T[], seed: number): T[] {
  const copy = [...arr];
  let s = seed;
  for (let i = copy.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function FunCorner() {
  // --- Sorting Game State ---
  const [shuffleSeed, setShuffleSeed] = useState(42);
  const deck = useMemo(
    () => deterministicShuffle(NAMAZ_CONDITIONS, shuffleSeed),
    [shuffleSeed]
  );

  const [placed, setPlaced] = useState<Record<string, 'before' | 'inside'>>({});
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragOverBox, setDragOverBox] = useState<'before' | 'inside' | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [feedback, setFeedback] = useState<{
    type: 'correct' | 'wrong';
    text: string;
  } | null>(null);

  // --- Mini Quiz State ---
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // --- Shared Celebration Confetti ---
  const [confettiActive, setConfettiActive] = useState(false);

  const triggerConfetti = () => {
    setConfettiActive(true);
    window.setTimeout(() => setConfettiActive(false), 2600);
  };

  const remainingCards = deck.filter((c) => !placed[c.id]);
  const beforePlaced = deck.filter((c) => placed[c.id] === 'before');
  const insidePlaced = deck.filter((c) => placed[c.id] === 'inside');
  const sortingFinished = remainingCards.length === 0;

  const activeCardId = selectedId ?? remainingCards[0]?.id ?? null;

  const handleSortAttempt = (card: NamazCondition, target: 'before' | 'inside') => {
    if (placed[card.id]) return;

    if (card.category === target) {
      const nextPlaced = { ...placed, [card.id]: target };
      setPlaced(nextPlaced);
      setSelectedId(null);
      setScore((prev) => prev + 10);
      setStreak((prev) => prev + 1);
      setFeedback({
        type: 'correct',
        text: `Harika! “${card.title}” doğru kutuya yerleşti. (${card.term})`,
      });
      if (Object.keys(nextPlaced).length === deck.length) {
        triggerConfetti();
      }
    } else {
      setStreak(0);
      setFeedback({
        type: 'wrong',
        text: `Neredeyse! İpucu: ${card.shortHint}. Tekrar dene!`,
      });
    }
  };

  const handleDropOnBox = (target: 'before' | 'inside') => {
    setDragOverBox(null);
    const id = draggedId || selectedId;
    if (!id) return;
    const card = deck.find((c) => c.id === id);
    if (card) {
      handleSortAttempt(card, target);
    }
    setDraggedId(null);
  };

  const resetSortingGame = () => {
    setShuffleSeed((prev) => prev + 17);
    setPlaced({});
    setSelectedId(null);
    setDraggedId(null);
    setScore(0);
    setStreak(0);
    setFeedback(null);
  };

  // --- Quiz Handlers ---
  const currentQ = QUIZ_QUESTIONS[quizIndex];

  const handleAnswerQuiz = (optIndex: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optIndex);
    if (optIndex === currentQ.correctIndex) {
      setQuizScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (quizIndex + 1 < QUIZ_QUESTIONS.length) {
      setQuizIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setQuizFinished(true);
      triggerConfetti();
    }
  };

  const resetQuiz = () => {
    setQuizIndex(0);
    setSelectedOption(null);
    setQuizScore(0);
    setQuizFinished(false);
  };

  return (
    <div className="space-y-8 sm:space-y-10">
      <ConfettiBurst active={confettiActive} />

      {/* Game 1: Doğru Kutuya At! */}
      <section
        aria-labelledby="sorting-heading"
        className="rounded-3xl bg-white border border-teal-100 shadow-sm p-5 sm:p-7"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
          <div>
            <p className="text-sm font-semibold text-teal-700 mb-1 flex items-center gap-1.5">
              <Gamepad2 className="w-4 h-4" />
              Eşleştirme Oyunu
            </p>
            <h2 id="sorting-heading" className="text-2xl sm:text-3xl font-bold text-slate-900">
              Doğru Kutuya At!
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1">
              Bir karta tıkla (veya sürükle), sonra onu doğru kutuya bırak!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2 text-sm tabular-nums">
              <span className="font-bold text-teal-700">Puan: {score}</span>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span className="font-semibold text-slate-700">
                Kalan: {remainingCards.length}/{deck.length}
              </span>
              {streak >= 2 && (
                <>
                  <span className="text-slate-300" aria-hidden="true">·</span>
                  <span className="font-bold text-amber-700">Seri: {streak}</span>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={resetSortingGame}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold bg-sky-50 text-sky-800 border border-sky-200 hover:bg-sky-100 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Shuffle className="w-4 h-4" />
              Karıştır &amp; Yeniden
            </button>
          </div>
        </div>

        {/* Instant feedback message */}
        <AnimatePresence mode="wait">
          {feedback && (
            <motion.div
              key={feedback.text}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`mb-5 rounded-2xl px-4 py-3 text-sm font-semibold flex items-center gap-2 border ${
                feedback.type === 'correct'
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  : 'bg-amber-50 text-amber-900 border-amber-200'
              }`}
              role="status"
            >
              {feedback.type === 'correct' ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              ) : (
                <HelpCircle className="w-5 h-5 text-amber-600 shrink-0" />
              )}
              <span>{feedback.text}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Remaining Cards Pool OR Victory Badge */}
        {!sortingFinished ? (
          <div className="mb-6">
            <p className="text-xs font-semibold text-slate-500 mb-2.5">
              Seçili kart:{' '}
              <span className="text-slate-800">
                {deck.find((c) => c.id === activeCardId)?.title ?? 'Bir kart seç'}
              </span>
            </p>
            <div className="flex flex-wrap gap-2.5">
              {remainingCards.map((card) => {
                const isSelected = activeCardId === card.id;
                return (
                  <motion.button
                    key={card.id}
                    type="button"
                    draggable
                    onDragStart={() => {
                      setDraggedId(card.id);
                      setSelectedId(card.id);
                    }}
                    onDragEnd={() => {
                      setDraggedId(null);
                      setDragOverBox(null);
                    }}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setSelectedId(card.id)}
                    aria-pressed={isSelected}
                    className={`px-4 py-2.5 rounded-2xl text-sm font-semibold transition-all cursor-grab active:cursor-grabbing border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                      isSelected
                        ? 'bg-sky-600 text-white border-sky-700 shadow-md scale-[1.02]'
                        : 'bg-sky-50 text-sky-900 border-sky-200 hover:bg-sky-100'
                    }`}
                  >
                    {card.title}
                  </motion.button>
                );
              })}
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6 rounded-3xl bg-amber-50 border-2 border-amber-200 p-6 flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left"
          >
            <TrophyBadgeIllustration className="w-24 h-24 shrink-0" />
            <div className="flex-1">
              <p className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-800 mb-1">
                <Sparkles className="w-4 h-4" />
                Tebrikler, Namaz Şartları Uzmanı Oldun!
              </p>
              <h3 className="text-2xl font-bold text-slate-900">
                12 şartın tamamını doğru kutuya yerleştirdin!
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Toplam puanın: <strong className="text-teal-700 tabular-nums">{score} puan</strong>.
                İstersen tekrar karıştırıp hız rekorunu deneyebilirsin!
              </p>
            </div>
            <button
              type="button"
              onClick={resetSortingGame}
              className="px-5 py-2.5 rounded-xl text-sm font-bold bg-amber-500 text-white hover:bg-amber-600 transition-colors cursor-pointer whitespace-nowrap"
            >
              Tekrar Oyna
            </button>
          </motion.div>
        )}

        {/* Two Drop Target Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Box 1: Before Prayer */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragOverBox('before');
            }}
            onDragLeave={() => setDragOverBox(null)}
            onDrop={(e) => {
              e.preventDefault();
              handleDropOnBox('before');
            }}
            className={`rounded-3xl p-5 border-2 border-dashed transition-colors flex flex-col min-h-[210px] ${
              dragOverBox === 'before'
                ? 'bg-teal-100 border-teal-500'
                : 'bg-teal-50/75 border-teal-300'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="font-display text-lg font-bold text-teal-900">
                  Namazdan Önce (Hazırlık)
                </h3>
                <p className="text-xs text-teal-700 tabular-nums">
                  {beforePlaced.length} / 6 şart
                </p>
              </div>

              {!sortingFinished && activeCardId && (
                <button
                  type="button"
                  onClick={() => {
                    const card = deck.find((c) => c.id === activeCardId);
                    if (card) handleSortAttempt(card, 'before');
                  }}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold bg-teal-600 text-white hover:bg-teal-700 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Buraya Koy
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2 mt-1">
              {beforePlaced.length === 0 ? (
                <p className="text-xs text-teal-700/70 italic">
                  Kartları buraya sürükle veya seçip “Buraya Koy” düğmesine tıkla.
                </p>
              ) : (
                beforePlaced.map((c) => (
                  <span
                    key={c.id}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-teal-200 text-xs font-semibold text-teal-900"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                    {c.title}
                  </span>
                ))
              )}
            </div>
          </div>

          {/* Box 2: Inside Prayer */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragOverBox('inside');
            }}
            onDragLeave={() => setDragOverBox(null)}
            onDrop={(e) => {
              e.preventDefault();
              handleDropOnBox('inside');
            }}
            className={`rounded-3xl p-5 border-2 border-dashed transition-colors flex flex-col min-h-[210px] ${
              dragOverBox === 'inside'
                ? 'bg-rose-100 border-rose-500'
                : 'bg-rose-50/75 border-rose-300'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="font-display text-lg font-bold text-rose-900">
                  Namazın İçinde (Kılınış)
                </h3>
                <p className="text-xs text-rose-700 tabular-nums">
                  {insidePlaced.length} / 6 şart
                </p>
              </div>

              {!sortingFinished && activeCardId && (
                <button
                  type="button"
                  onClick={() => {
                    const card = deck.find((c) => c.id === activeCardId);
                    if (card) handleSortAttempt(card, 'inside');
                  }}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold bg-rose-500 text-white hover:bg-rose-600 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Buraya Koy
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2 mt-1">
              {insidePlaced.length === 0 ? (
                <p className="text-xs text-rose-700/70 italic">
                  Kartları buraya sürükle veya seçip “Buraya Koy” düğmesine tıkla.
                </p>
              ) : (
                insidePlaced.map((c) => (
                  <span
                    key={c.id}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-rose-200 text-xs font-semibold text-rose-900"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                    {c.title}
                  </span>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Game 2: Quick 4-Question Mini Quiz */}
      <section
        aria-labelledby="quiz-heading"
        className="rounded-3xl bg-white border border-amber-100 shadow-sm p-5 sm:p-7"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <p className="text-sm font-semibold text-amber-700 mb-1 flex items-center gap-1.5">
              <Trophy className="w-4 h-4" />
              Hızlı Bilgi Yarışması
            </p>
            <h2 id="quiz-heading" className="text-2xl sm:text-3xl font-bold text-slate-900">
              4 Soruluk Mini Test
            </h2>
          </div>

          {!quizFinished && (
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-600 tabular-nums">
              <span>
                Soru {quizIndex + 1} / {QUIZ_QUESTIONS.length}
              </span>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span className="text-emerald-700">Doğru: {quizScore}</span>
            </div>
          )}
        </div>

        {!quizFinished ? (
          <div>
            {/* Progress bar */}
            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden mb-6">
              <div
                className="h-full bg-amber-400 rounded-full transition-all duration-300"
                style={{
                  width: `${((quizIndex + (selectedOption !== null ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100}%`,
                }}
              />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentQ.id}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.2 }}
              >
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-4 leading-snug">
                  {currentQ.question}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentQ.options.map((option, idx) => {
                    const isPicked = selectedOption === idx;
                    const isCorrect = idx === currentQ.correctIndex;
                    const showResult = selectedOption !== null;

                    let style =
                      'bg-slate-50 border-slate-200 text-slate-800 hover:bg-sky-50 hover:border-sky-300';
                    if (showResult) {
                      if (isCorrect) {
                        style = 'bg-emerald-50 border-emerald-400 text-emerald-900';
                      } else if (isPicked && !isCorrect) {
                        style = 'bg-rose-50 border-rose-400 text-rose-900';
                      } else {
                        style = 'bg-slate-50 border-slate-200 text-slate-400';
                      }
                    }

                    const letter = String.fromCharCode(65 + idx);
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => handleAnswerQuiz(idx)}
                        disabled={showResult}
                        className={`text-left rounded-2xl border-2 p-4 transition-all flex items-center gap-3 cursor-pointer disabled:cursor-default ${style}`}
                      >
                        <span className="w-8 h-8 rounded-xl bg-white border border-current/20 font-display font-bold text-sm flex items-center justify-center shrink-0">
                          {letter}
                        </span>
                        <span className="flex-1 text-sm sm:text-base font-semibold">
                          {option}
                        </span>
                        {showResult && isCorrect && (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                        )}
                        {showResult && isPicked && !isCorrect && (
                          <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedOption !== null && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mt-5 rounded-2xl p-4 border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                      selectedOption === currentQ.correctIndex
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-sky-50 border-sky-200 text-sky-900'
                    }`}
                  >
                    <p className="text-sm font-medium leading-relaxed">
                      <strong>
                        {selectedOption === currentQ.correctIndex
                          ? 'Süper cevap! '
                          : 'Doğru bilgi: '}
                      </strong>
                      {currentQ.explanation}
                    </p>
                    <button
                      type="button"
                      onClick={handleNextQuestion}
                      className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-bold bg-slate-900 text-white hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {quizIndex + 1 < QUIZ_QUESTIONS.length ? 'Sonraki Soru' : 'Sonucu Gör'}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-3xl bg-sky-50 border-2 border-sky-200 p-6 sm:p-8 flex flex-col items-center text-center"
          >
            <TrophyBadgeIllustration className="w-24 h-24 mb-3" />
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {quizScore === QUIZ_QUESTIONS.length
                ? 'Muhteşem! Hepsi Doğru!'
                : quizScore >= 3
                ? 'Harika İş Çıkardın!'
                : 'Güzel Deneme! Tekrar Çözebilirsin!'}
            </h3>
            <p className="mt-2 text-base text-slate-700 tabular-nums">
              Toplam <strong>{QUIZ_QUESTIONS.length}</strong> sorudan{' '}
              <strong className="text-emerald-700">{quizScore} doğru</strong> cevap verdin!
            </p>
            <button
              type="button"
              onClick={resetQuiz}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-sky-600 text-white hover:bg-sky-700 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Testi Tekrar Çöz
            </button>
          </motion.div>
        )}
      </section>
    </div>
  );
}
