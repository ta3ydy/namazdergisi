'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle2,
  BookOpen,
  NotebookPen,
  Sparkles,
  RotateCcw,
  Save,
  ChevronDown,
  Wand2,
} from 'lucide-react';
import {
  PRAYER_TIMES,
  NAMAZ_CONDITIONS,
  DEFAULT_OBSERVATIONS,
  EXAMPLE_OBSERVATIONS,
  type ObservationNotes,
  type PrayerTimeInfo,
} from '@/lib/magazineData';
import { useLocalStorage } from '@/lib/useLocalStorage';
import { HeroMosqueScene, PrayerTimeIllustration } from '@/components/Illustrations';
import { DrawingCanvas } from '@/components/DrawingCanvas';

export function PageOne() {
  const [selectedPrayer, setSelectedPrayer] = useState<PrayerTimeInfo['id']>('sabah');
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [observations, setObservations] = useLocalStorage<ObservationNotes>(
    'huzur-vakti-observations-v1',
    DEFAULT_OBSERVATIONS
  );
  const [savedIndicator, setSavedIndicator] = useState(false);

  const beforeConditions = NAMAZ_CONDITIONS.filter((c) => c.category === 'before');
  const insideConditions = NAMAZ_CONDITIONS.filter((c) => c.category === 'inside');
  const activePrayer = PRAYER_TIMES.find((p) => p.id === selectedPrayer) ?? PRAYER_TIMES[0];

  const allFlipped = NAMAZ_CONDITIONS.every((c) => flippedIds[c.id]);

  const toggleCard = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAllCards = () => {
    if (allFlipped) {
      setFlippedIds({});
    } else {
      const next: Record<string, boolean> = {};
      NAMAZ_CONDITIONS.forEach((c) => {
        next[c.id] = true;
      });
      setFlippedIds(next);
    }
  };

  const updateObservation = (field: keyof ObservationNotes, value: string) => {
    setObservations((prev) => ({
      ...prev,
      [field]: value,
      updatedAt: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
    }));
  };

  const handleManualSave = () => {
    setObservations((prev) => ({
      ...prev,
      updatedAt: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
    }));
    setSavedIndicator(true);
    window.setTimeout(() => setSavedIndicator(false), 2400);
  };

  const handleFillExample = () => {
    setObservations({
      ...EXAMPLE_OBSERVATIONS,
      updatedAt: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
    });
    setSavedIndicator(true);
    window.setTimeout(() => setSavedIndicator(false), 2400);
  };

  const handleResetNotes = () => {
    setObservations(DEFAULT_OBSERVATIONS);
  };

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Hero Cover Card */}
      <section
        aria-labelledby="cover-heading"
        className="rounded-3xl bg-white border border-sky-100 shadow-sm overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 mb-3">
              <Sparkles className="w-4 h-4 text-amber-500" />
              Hoş Geldin! Haydi Namazı Keşfedelim
            </p>
            <h1
              id="cover-heading"
              className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-slate-900 leading-[1.15] tracking-tight text-balance"
            >
              Namaz Nedir? Neden Önemlidir?
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Namaz, bizi yaratan Allah’a sevgimizi ve teşekkürümüzü göstermenin en güzel yoludur.
              Günde beş vakit namaza durduğumuzda günümüzü daha düzenli yaşar, temizlenir,
              dinlenir ve kalbimizde büyük bir huzur hissederiz.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600">
              <span className="inline-flex items-center gap-1.5 font-semibold text-teal-800">
                <CheckCircle2 className="w-4 h-4 text-teal-600" />
                Günde 5 güzel mola
              </span>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-amber-800">
                <CheckCircle2 className="w-4 h-4 text-amber-500" />
                12 temel şart
              </span>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-sky-800">
                <CheckCircle2 className="w-4 h-4 text-sky-500" />
                Temizlik ve huzur
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 p-4 sm:p-6 lg:p-8 bg-sky-50/60 flex items-center justify-center">
            <HeroMosqueScene className="w-full max-w-md h-auto rounded-2xl shadow-sm" />
          </div>
        </div>

        {/* 5 Daily Prayer Times Interactive Strip */}
        <div className="border-t border-slate-100 bg-slate-50/70 p-5 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              Günün 5 Namaz Vakti
            </h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Bir vakte dokunarak gün içindeki anlamını keşfet!
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {PRAYER_TIMES.map((prayer) => {
              const isActive = prayer.id === selectedPrayer;
              return (
                <motion.button
                  key={prayer.id}
                  type="button"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedPrayer(prayer.id)}
                  aria-pressed={isActive}
                  className={`flex flex-col items-center text-center p-3.5 rounded-2xl border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                    prayer.surfaceClass
                  } ${isActive ? prayer.activeBorderClass : 'hover:shadow-sm'}`}
                >
                  <PrayerTimeIllustration id={prayer.id} className="w-12 h-12 mb-2.5" />
                  <span className={`font-display text-base font-bold ${prayer.textClass}`}>
                    {prayer.name}
                  </span>
                  <span className="text-xs text-slate-600 mt-0.5 tabular-nums">
                    {prayer.rekat}
                  </span>
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activePrayer.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="mt-4 rounded-2xl bg-white border border-slate-200/80 px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center gap-3"
            >
              <PrayerTimeIllustration id={activePrayer.id} className="w-11 h-11 shrink-0" />
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-900">
                  {activePrayer.name} Namazı{' '}
                  <span className="font-normal text-slate-500">
                    · {activePrayer.timeHint} · {activePrayer.rekat}
                  </span>
                </p>
                <p className="text-sm text-slate-600 mt-0.5 leading-relaxed">
                  {activePrayer.description}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Interactive "Namazın 12 Şartı" Flip / Reveal Grid */}
      <section aria-labelledby="conditions-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-sky-700 mb-1 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" />
              Konu Özeti
            </p>
            <h2 id="conditions-heading" className="text-2xl sm:text-3xl font-bold text-slate-900">
              Namazın 12 Şartı
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1">
              Bir kartın üzerine tıklayarak hem açıklamasını hem de kavram adını görebilirsin!
            </p>
          </div>

          <button
            type="button"
            onClick={toggleAllCards}
            className="self-start sm:self-auto px-4 py-2 rounded-xl text-sm font-semibold bg-white text-slate-800 border border-slate-200 hover:bg-sky-50 hover:border-sky-200 transition-colors cursor-pointer whitespace-nowrap"
          >
            {allFlipped ? 'Tüm İpuçlarını Gizle' : 'Tüm İpuçlarını Aç'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* Column 1: Before Prayer (Soft Teal) */}
          <div className="rounded-3xl bg-teal-50/75 border border-teal-200/80 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-xl font-bold text-teal-900">
                  Namazdan Önce (Hazırlık Şartları)
                </h3>
                <p className="text-xs sm:text-sm text-teal-700 mt-0.5">
                  Dışındaki 6 şart · Namaza başlamadan hazır oluruz
                </p>
              </div>
              <span className="font-display text-lg font-extrabold text-teal-700 tabular-nums shrink-0">
                6 Şart
              </span>
            </div>

            <div className="space-y-3">
              {beforeConditions.map((item) => {
                const isOpen = !!flippedIds[item.id];
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => toggleCard(item.id)}
                    aria-expanded={isOpen}
                    className={`w-full text-left rounded-2xl p-4 transition-all cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                      isOpen
                        ? 'bg-white border-teal-400 shadow-md'
                        : 'bg-white/95 border-teal-200/80 hover:border-teal-300 shadow-xs'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-9 h-9 rounded-xl bg-teal-600 text-white font-display font-bold text-base flex items-center justify-center shrink-0 tabular-nums">
                          {item.number}
                        </span>
                        <div className="min-w-0">
                          <span className="block font-display text-base sm:text-lg font-bold text-slate-900">
                            {item.title}
                          </span>
                          <span className="block text-xs text-teal-700 font-medium">
                            {isOpen ? item.term : item.shortHint}
                          </span>
                        </div>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-teal-600 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <p className="mt-3 pt-3 border-t border-teal-100 text-sm text-slate-700 leading-relaxed">
                            {item.tip}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Column 2: Inside Prayer (Warm Amber / Coral) */}
          <div className="rounded-3xl bg-amber-50/75 border border-amber-200/80 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-xl font-bold text-amber-950">
                  Namazın İçinde (Kılınış Şartları)
                </h3>
                <p className="text-xs sm:text-sm text-amber-800 mt-0.5">
                  İçindeki 6 şart · Namazı sırasıyla kılarız
                </p>
              </div>
              <span className="font-display text-lg font-extrabold text-rose-600 tabular-nums shrink-0">
                6 Şart
              </span>
            </div>

            <div className="space-y-3">
              {insideConditions.map((item) => {
                const isOpen = !!flippedIds[item.id];
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => toggleCard(item.id)}
                    aria-expanded={isOpen}
                    className={`w-full text-left rounded-2xl p-4 transition-all cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                      isOpen
                        ? 'bg-white border-rose-300 shadow-md'
                        : 'bg-white/95 border-amber-200/80 hover:border-amber-300 shadow-xs'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-9 h-9 rounded-xl bg-rose-500 text-white font-display font-bold text-base flex items-center justify-center shrink-0 tabular-nums">
                          {item.number}
                        </span>
                        <div className="min-w-0">
                          <span className="block font-display text-base sm:text-lg font-bold text-slate-900">
                            {item.title}
                          </span>
                          <span className="block text-xs text-rose-700 font-medium">
                            {isOpen ? item.term : item.shortHint}
                          </span>
                        </div>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-rose-500 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <p className="mt-3 pt-3 border-t border-amber-100 text-sm text-slate-700 leading-relaxed">
                            {item.tip}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive "Benim Gözlem Notlarım" */}
      <section
        aria-labelledby="observation-heading"
        className="rounded-3xl bg-white border border-emerald-100 shadow-sm p-5 sm:p-7"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <p className="text-sm font-semibold text-emerald-700 mb-1 flex items-center gap-1.5">
              <NotebookPen className="w-4 h-4" />
              Gözlem Defterim
            </p>
            <h2 id="observation-heading" className="text-2xl sm:text-3xl font-bold text-slate-900">
              Benim Gözlem Notlarım
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1">
              Evde veya camide gözlemlediğin bir namazı kendi cümlelerinle yaz. Notların otomatik kaydedilir!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleFillExample}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold bg-amber-50 text-amber-900 hover:bg-amber-100 border border-amber-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Wand2 className="w-4 h-4" />
              Örnek Doldur
            </button>
            <button
              type="button"
              onClick={handleResetNotes}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              Temizle
            </button>
            <button
              type="button"
              onClick={handleManualSave}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Save className="w-4 h-4" />
              Kaydet
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Field 1: Gözlemlenen vakit */}
          <div className="rounded-2xl bg-sky-50/75 border border-sky-200/80 p-4">
            <label htmlFor="obs-vakit" className="block font-display text-base font-bold text-sky-900 mb-2">
              1. Gözlemlenen vakit
            </label>
            <div className="flex flex-wrap gap-1.5 mb-2.5">
              {PRAYER_TIMES.map((p) => {
                const selected = observations.vakit === p.name;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => updateObservation('vakit', p.name)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      selected
                        ? 'bg-sky-600 text-white'
                        : 'bg-white text-sky-800 border border-sky-200 hover:bg-sky-100'
                    }`}
                  >
                    {p.name}
                  </button>
                );
              })}
            </div>
            <input
              id="obs-vakit"
              type="text"
              value={observations.vakit}
              onChange={(e) => updateObservation('vakit', e.target.value)}
              placeholder="Örn: Akşam namazı"
              className="w-full rounded-xl bg-white border border-sky-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            />
          </div>

          {/* Field 2: Namazdan önce yapılanlar */}
          <div className="rounded-2xl bg-teal-50/75 border border-teal-200/80 p-4">
            <label htmlFor="obs-before" className="block font-display text-base font-bold text-teal-900 mb-2">
              2. Namazdan önce yapılanlar
            </label>
            <textarea
              id="obs-before"
              rows={3}
              value={observations.beforeNotes}
              onChange={(e) => updateObservation('beforeNotes', e.target.value)}
              placeholder="Abdest alındı mı? Seccade nasıl serildi? Niyet edildi mi?"
              className="w-full rounded-xl bg-white border border-teal-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 resize-y"
            />
          </div>

          {/* Field 3: Kılınış gözlemi */}
          <div className="rounded-2xl bg-amber-50/75 border border-amber-200/80 p-4">
            <label htmlFor="obs-during" className="block font-display text-base font-bold text-amber-950 mb-2">
              3. Kılınış gözlemi
            </label>
            <textarea
              id="obs-during"
              rows={3}
              value={observations.duringNotes}
              onChange={(e) => updateObservation('duringNotes', e.target.value)}
              placeholder="Tekbir, ayakta durma, rükû ve secde nasıldı?"
              className="w-full rounded-xl bg-white border border-amber-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 resize-y"
            />
          </div>

          {/* Field 4: Namaz sonunda yapılanlar */}
          <div className="rounded-2xl bg-rose-50/75 border border-rose-200/80 p-4">
            <label htmlFor="obs-after" className="block font-display text-base font-bold text-rose-900 mb-2">
              4. Namaz sonunda yapılanlar
            </label>
            <textarea
              id="obs-after"
              rows={3}
              value={observations.afterNotes}
              onChange={(e) => updateObservation('afterNotes', e.target.value)}
              placeholder="Selam verdikten sonra tesbihat veya dua yapıldı mı?"
              className="w-full rounded-xl bg-white border border-rose-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 resize-y"
            />
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between text-xs sm:text-sm text-slate-500 min-h-[20px]">
          <span>
            {observations.updatedAt
              ? `Son kayıt: ${observations.updatedAt}`
              : 'Yazdıkların tarayıcına otomatik kaydedilir.'}
          </span>
          {savedIndicator && (
            <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
              <CheckCircle2 className="w-4 h-4" />
              Gözlem notların kaydedildi!
            </span>
          )}
        </div>
      </section>

      {/* Fun Drawing Corner */}
      <DrawingCanvas />
    </div>
  );
}
