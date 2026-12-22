'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Heart, Gamepad2, CalendarCheck2, Clock, UserRound } from 'lucide-react';
import type { TabId } from '@/lib/magazineData';
import { MagazineEmblem } from '@/components/Illustrations';
import { PageOne } from '@/components/PageOne';
import { PageTwo } from '@/components/PageTwo';
import { FunCorner } from '@/components/FunCorner';
import { WeeklyPlan } from '@/components/WeeklyPlan';

interface NavTab {
  id: TabId;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  activeClass: string;
  idleClass: string;
}

const NAV_TABS: NavTab[] = [
  {
    id: 'page1',
    label: 'Sayfa 1: Kapak ve Özet',
    shortLabel: 'Kapak ve Özet',
    icon: BookOpen,
    activeClass: 'bg-teal-600 text-white shadow-md shadow-teal-600/20',
    idleClass: 'bg-white text-teal-800 border border-teal-200 hover:bg-teal-50',
  },
  {
    id: 'page2',
    label: 'Sayfa 2: Faydalar ve Röportaj',
    shortLabel: 'Faydalar ve Röportaj',
    icon: Heart,
    activeClass: 'bg-rose-500 text-white shadow-md shadow-rose-500/20',
    idleClass: 'bg-white text-rose-800 border border-rose-200 hover:bg-rose-50',
  },
  {
    id: 'games',
    label: 'Eğlence & Oyun Köşesi',
    shortLabel: 'Oyun Köşesi',
    icon: Gamepad2,
    activeClass: 'bg-amber-500 text-white shadow-md shadow-amber-500/20',
    idleClass: 'bg-white text-amber-900 border border-amber-200 hover:bg-amber-50',
  },
  {
    id: 'plan',
    label: '1 Haftalık Plan',
    shortLabel: '1 Haftalık Plan',
    icon: CalendarCheck2,
    activeClass: 'bg-sky-600 text-white shadow-md shadow-sky-600/20',
    idleClass: 'bg-white text-sky-800 border border-sky-200 hover:bg-sky-50',
  },
];

export function MagazineShell() {
  const [activeTab, setActiveTab] = useState<TabId>('page1');

  const handleSelectTab = (tabId: TabId) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Magazine Masthead */}
      <header className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-5">
        <div className="rounded-3xl bg-white/95 border border-sky-100 shadow-sm p-5 sm:p-6 paper-dots">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            {/* Title & Issue */}
            <div className="flex items-start sm:items-center gap-4 min-w-0">
              <MagazineEmblem className="w-14 h-14 sm:w-16 sm:h-16 shrink-0" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-display text-2xl sm:text-3xl lg:text-[2.1rem] font-extrabold tracking-tight text-slate-900 leading-tight">
                    Huzur Vakti Dergisi
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold border border-amber-200 whitespace-nowrap">
                    Sayı: 1 • Özel Sayı
                  </span>
                </div>
                <p className="mt-1 text-sm sm:text-base font-medium text-teal-800">
                  2. Ünite Performans Görevi — Namazı Keşfediyoruz!
                </p>
              </div>
            </div>

            {/* Student Byline & Duration */}
            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center gap-2.5 shrink-0">
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-sky-50 border border-sky-200 text-xs sm:text-sm font-semibold text-sky-950">
                <UserRound className="w-4 h-4 text-sky-600 shrink-0" />
                <span>Hazırlayan: Barış Toprak Paksoy • 5/F • No: 941</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-teal-50 border border-teal-200 text-xs sm:text-sm font-semibold text-teal-900 whitespace-nowrap">
                <Clock className="w-4 h-4 text-teal-600 shrink-0" />
                <span>Hazırlık Süresi: 1 Hafta</span>
              </div>
            </div>
          </div>

          {/* Colorful Pill Navigation Tabs */}
          <nav
            aria-label="Dergi sayfaları"
            className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2.5 overflow-x-auto pb-1"
          >
            {NAV_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectTab(tab.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-sky-500 ${
                    isActive ? tab.activeClass : tab.idleClass
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className="sm:hidden">{tab.shortLabel}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'page1' && <PageOne />}
            {activeTab === 'page2' && <PageTwo />}
            {activeTab === 'games' && <FunCorner />}
            {activeTab === 'plan' && <WeeklyPlan />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Clean Magazine Footer */}
      <footer className="mt-auto border-t border-sky-100 bg-white/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="font-display text-sm sm:text-base font-bold text-slate-800">
            Huzur Vakti Dergisi — Barış Toprak Paksoy • 5/F • No: 941
          </p>
          <p className="text-xs sm:text-sm text-slate-500">
            5. Sınıf Din Kültürü ve Ahlak Bilgisi · 2. Ünite Performans Görevi
          </p>
        </div>
      </footer>
    </div>
  );
}
