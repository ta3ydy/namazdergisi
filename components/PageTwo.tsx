'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Heart,
  MessageCircle,
  Feather,
  Plus,
  Trash2,
  RotateCcw,
  CheckCircle2,
  Edit3,
  BookOpenText,
} from 'lucide-react';
import {
  BENEFITS_LIST,
  DEFAULT_INTERVIEW,
  DEFAULT_POEM,
  type InterviewData,
} from '@/lib/magazineData';
import { useLocalStorage } from '@/lib/useLocalStorage';
import { BenefitIllustration, PrayerRugIllustration } from '@/components/Illustrations';

const INTERVIEWEE_PRESETS = ['Anne', 'Baba', 'Dedem', 'Anneanne', 'Babaanne', 'Öğretmen'];

export function PageTwo() {
  const [expandedBenefit, setExpandedBenefit] = useState<string | null>(null);
  const [interview, setInterview] = useLocalStorage<InterviewData>(
    'huzur-vakti-interview-v1',
    DEFAULT_INTERVIEW
  );
  const [poem, setPoem] = useLocalStorage<string>('huzur-vakti-poem-v1', DEFAULT_POEM);
  const [isEditingPoem, setIsEditingPoem] = useState(false);
  const [newQuestion, setNewQuestion] = useState('');
  const [savedBanner, setSavedBanner] = useState<string | null>(null);

  const flashSaved = (msg: string) => {
    setSavedBanner(msg);
    window.setTimeout(() => setSavedBanner(null), 2200);
  };

  const updateInterviewee = (name: string) => {
    setInterview((prev) => ({ ...prev, interviewee: name }));
  };

  const updateEntry = (id: string, field: 'question' | 'answer', value: string) => {
    setInterview((prev) => ({
      ...prev,
      entries: prev.entries.map((entry) =>
        entry.id === id ? { ...entry, [field]: value } : entry
      ),
    }));
  };

  const addQuestion = () => {
    const trimmed = newQuestion.trim();
    if (!trimmed) return;
    setInterview((prev) => ({
      ...prev,
      entries: [
        ...prev.entries,
        {
          id: `q-${Date.now()}`,
          question: trimmed,
          answer: '',
        },
      ],
    }));
    setNewQuestion('');
    flashSaved('Yeni soru eklendi!');
  };

  const removeQuestion = (id: string) => {
    setInterview((prev) => ({
      ...prev,
      entries: prev.entries.filter((entry) => entry.id !== id),
    }));
  };

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Section 1: Namazın Bize Faydaları */}
      <section aria-labelledby="benefits-heading" className="space-y-5">
        <div>
          <p className="text-sm font-semibold text-rose-600 mb-1 flex items-center gap-1.5">
            <Heart className="w-4 h-4" />
            Hayatımıza Kattıkları
          </p>
          <h2 id="benefits-heading" className="text-2xl sm:text-3xl font-bold text-slate-900">
            Namazın Bize Faydaları
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-1">
            Namaz sadece bir ibadet değil; kalbimizi, zamanımızı ve arkadaşlığımızı güzelleştiren harika bir alışkanlıktır.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BENEFITS_LIST.map((benefit) => {
            const isOpen = expandedBenefit === benefit.id;
            return (
              <motion.article
                key={benefit.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.18 }}
                className={`rounded-3xl border p-5 flex flex-col justify-between shadow-xs ${benefit.cardBg}`}
              >
                <div>
                  <div className="mb-4">
                    <BenefitIllustration id={benefit.id} className="w-16 h-16" />
                  </div>
                  <h3 className={`font-display text-xl font-bold ${benefit.accentText}`}>
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                    {benefit.summary}
                  </p>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="mt-3 pt-3 border-t border-black/10 text-sm text-slate-700 leading-relaxed">
                          {benefit.detail}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <button
                  type="button"
                  onClick={() => setExpandedBenefit(isOpen ? null : benefit.id)}
                  className={`mt-4 self-start px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${benefit.buttonClass}`}
                >
                  {isOpen ? 'Kapat' : 'Daha Fazla Gör'}
                </button>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Section 2: Kısa Röportajım & Namaz Şiirim */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Kısa Röportajım (7 cols) */}
        <section
          aria-labelledby="interview-heading"
          className="lg:col-span-7 rounded-3xl bg-white border border-sky-100 shadow-sm p-5 sm:p-7"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <p className="text-sm font-semibold text-sky-700 mb-1 flex items-center gap-1.5">
                <MessageCircle className="w-4 h-4" />
                Dergi Köşesi
              </p>
              <h2 id="interview-heading" className="text-2xl font-bold text-slate-900">
                Kısa Röportajım
              </h2>
            </div>

            {savedBanner && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                <CheckCircle2 className="w-4 h-4" />
                {savedBanner}
              </span>
            )}
          </div>

          {/* Interviewee selector */}
          <div className="rounded-2xl bg-sky-50/70 border border-sky-200/70 p-4 mb-5">
            <label
              htmlFor="interviewee-input"
              className="block text-sm font-bold text-sky-900 mb-2"
            >
              Röportaj yaptığım kişi:
            </label>
            <div className="flex flex-wrap gap-1.5 mb-2.5">
              {INTERVIEWEE_PRESETS.map((preset) => {
                const active = interview.interviewee === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => updateInterviewee(preset)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-sky-600 text-white'
                        : 'bg-white text-sky-800 border border-sky-200 hover:bg-sky-100'
                    }`}
                  >
                    {preset}
                  </button>
                );
              })}
            </div>
            <input
              id="interviewee-input"
              type="text"
              value={interview.interviewee}
              onChange={(e) => updateInterviewee(e.target.value)}
              placeholder="Örn: Anne, Baba, Dede..."
              className="w-full rounded-xl bg-white border border-sky-200 px-3.5 py-2 text-sm font-medium text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            />
          </div>

          {/* Speech Bubble Q&A List */}
          <div className="space-y-5">
            {interview.entries.map((entry, idx) => (
              <div key={entry.id} className="space-y-2.5">
                {/* Student Question Bubble */}
                <div className="flex items-start gap-2.5">
                  <div className="w-9 h-9 rounded-2xl bg-teal-600 text-white font-display font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    S{idx + 1}
                  </div>
                  <div className="flex-1 rounded-2xl rounded-tl-sm bg-teal-50 border border-teal-200 p-3.5">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-bold text-teal-800">Benim Sorum</span>
                      {interview.entries.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeQuestion(entry.id)}
                          aria-label="Soruyu sil"
                          className="text-slate-400 hover:text-rose-600 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                    <input
                      type="text"
                      value={entry.question}
                      onChange={(e) => updateEntry(entry.id, 'question', e.target.value)}
                      className="w-full bg-transparent text-sm font-semibold text-slate-900 focus-visible:outline-none focus-visible:underline"
                    />
                  </div>
                </div>

                {/* Guest Answer Bubble */}
                <div className="flex items-start gap-2.5 pl-4 sm:pl-8">
                  <div className="flex-1 rounded-2xl rounded-tr-sm bg-amber-50 border border-amber-200 p-3.5">
                    <span className="block text-xs font-bold text-amber-800 mb-1">
                      {interview.interviewee || 'Konuğum'}’in Cevabı
                    </span>
                    <textarea
                      rows={3}
                      value={entry.answer}
                      onChange={(e) => updateEntry(entry.id, 'answer', e.target.value)}
                      placeholder="Cevabını buraya yazabilirsin..."
                      className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 leading-relaxed resize-y focus-visible:outline-none"
                    />
                  </div>
                  <div className="w-9 h-9 rounded-2xl bg-amber-500 text-white font-display font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    C
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Add new question bar */}
          <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              value={newQuestion}
              onChange={(e) => setNewQuestion(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addQuestion();
                }
              }}
              placeholder="Yeni bir röportaj sorusu ekle..."
              className="flex-1 rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
            />
            <button
              type="button"
              onClick={addQuestion}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold bg-sky-600 text-white hover:bg-sky-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              Soru Ekle
            </button>
          </div>
        </section>

        {/* Namaz Şiirim Clipping Card (5 cols) */}
        <section
          aria-labelledby="poem-heading"
          className="lg:col-span-5 rounded-3xl poem-paper border-2 border-amber-200 shadow-sm p-6 sm:p-7 relative"
        >
          {/* Decorative tape strip at top */}
          <div
            aria-hidden="true"
            className="w-24 h-5 bg-rose-200/80 rounded-sm absolute -top-2.5 left-1/2 -translate-x-1/2 rotate-[-1.5deg]"
          />

          <div className="flex items-start justify-between gap-3 mb-5">
            <div>
              <p className="text-sm font-semibold text-amber-800 mb-1 flex items-center gap-1.5">
                <Feather className="w-4 h-4" />
                Dergi Kupürü
              </p>
              <h2 id="poem-heading" className="text-2xl font-bold text-slate-900">
                Namaz Şiirim
              </h2>
            </div>
            <PrayerRugIllustration className="w-12 h-16 shrink-0" />
          </div>

          {!isEditingPoem ? (
            <blockquote className="py-2 text-lg sm:text-[1.22rem] font-medium text-slate-800 leading-[2] whitespace-pre-line font-display">
              {poem}
            </blockquote>
          ) : (
            <div className="space-y-3">
              <label htmlFor="poem-editor" className="sr-only">
                Kendi şiirini yaz veya düzenle
              </label>
              <textarea
                id="poem-editor"
                rows={7}
                value={poem}
                onChange={(e) => setPoem(e.target.value)}
                className="w-full rounded-2xl bg-white/95 border border-amber-300 p-4 text-base text-slate-800 leading-relaxed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 resize-y"
              />
              <p className="text-xs text-amber-900/80">
                İstersen mevcut şiirin altına kendi dörtlüğünü ekleyebilirsin. Otomatik kaydedilir!
              </p>
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-amber-200/80 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setIsEditingPoem((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-amber-500 text-white hover:bg-amber-600 transition-colors cursor-pointer"
            >
              {isEditingPoem ? (
                <>
                  <BookOpenText className="w-4 h-4" />
                  Şiiri Göster
                </>
              ) : (
                <>
                  <Edit3 className="w-4 h-4" />
                  Kendi Şiirimi Yaz
                </>
              )}
            </button>

            {poem !== DEFAULT_POEM && (
              <button
                type="button"
                onClick={() => {
                  setPoem(DEFAULT_POEM);
                  setIsEditingPoem(false);
                  flashSaved('İlk şiire dönüldü.');
                }}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-amber-900 hover:bg-amber-100 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Varsayılana Dön
              </button>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
