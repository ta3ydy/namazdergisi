'use client';

import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { CalendarDays, Check, RotateCcw, Sparkles } from 'lucide-react';
import { WEEKLY_PLAN } from '@/lib/magazineData';
import { useLocalStorage } from '@/lib/useLocalStorage';

const EMPTY_PLAN: Record<string, boolean> = {};

export function WeeklyPlan() {
  const [checkedMap, setCheckedMap] = useLocalStorage<Record<string, boolean>>(
    'huzur-vakti-weekly-plan-v1',
    EMPTY_PLAN
  );

  const totalTasks = useMemo(
    () => WEEKLY_PLAN.reduce((sum, stage) => sum + stage.tasks.length, 0),
    []
  );

  const completedTasks = useMemo(
    () =>
      WEEKLY_PLAN.reduce(
        (sum, stage) => sum + stage.tasks.filter((t) => checkedMap[t.id]).length,
        0
      ),
    [checkedMap]
  );

  const percentage = Math.round((completedTasks / Math.max(1, totalTasks)) * 100);

  const toggleTask = (taskId: string) => {
    setCheckedMap((prev) => ({
      ...prev,
      [taskId]: !prev[taskId],
    }));
  };

  const resetPlan = () => {
    setCheckedMap({});
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header + Progress Summary */}
      <section className="rounded-3xl bg-white border border-sky-100 shadow-sm p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <div>
            <p className="text-sm font-semibold text-sky-700 mb-1 flex items-center gap-1.5">
              <CalendarDays className="w-4 h-4" />
              Hazırlık Süresi: 1 Hafta
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              1 Haftalık Çalışma Planım
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1">
              Tamamladığın adımları işaretle; ilerlemen otomatik olarak kaydedilir!
            </p>
          </div>

          <button
            type="button"
            onClick={resetPlan}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" />
            Planı Sıfırla
          </button>
        </div>

        {/* Overall Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm font-bold tabular-nums">
            <span className="text-slate-800">
              Genel İlerleme: {completedTasks} / {totalTasks} görev
            </span>
            <span className={percentage === 100 ? 'text-emerald-700' : 'text-sky-700'}>
              %{percentage}
            </span>
          </div>
          <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden p-0.5">
            <motion.div
              className={`h-full rounded-full ${
                percentage === 100 ? 'bg-emerald-500' : 'bg-gradient-to-r from-sky-500 via-teal-500 to-amber-400'
              }`}
              initial={false}
              animate={{ width: `${percentage}%` }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            />
          </div>
          {percentage === 100 && (
            <p className="text-sm font-semibold text-emerald-700 inline-flex items-center gap-1.5 pt-1">
              <Sparkles className="w-4 h-4" />
              Harikasın Barış Toprak! 1 haftalık performans görevin tamamen hazır!
            </p>
          )}
        </div>
      </section>

      {/* 4-Stage Timeline Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {WEEKLY_PLAN.map((stage) => {
          const doneCount = stage.tasks.filter((t) => checkedMap[t.id]).length;
          const stageDone = doneCount === stage.tasks.length;
          const stagePct = Math.round((doneCount / stage.tasks.length) * 100);

          return (
            <motion.section
              key={stage.id}
              whileHover={{ y: -2 }}
              className={`rounded-3xl bg-white border p-5 sm:p-6 shadow-xs transition-colors ${
                stageDone ? 'border-emerald-300' : 'border-slate-200/80'
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <span
                    className={`inline-block px-3 py-1 rounded-xl text-xs font-bold mb-2 ${stage.accentBg} ${stage.accentText}`}
                  >
                    {stage.days}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900">{stage.title}</h3>
                  <p className="text-sm text-slate-600 mt-1">{stage.subtitle}</p>
                </div>
                <span className="font-display text-sm font-extrabold text-slate-700 tabular-nums shrink-0 mt-1">
                  {doneCount}/{stage.tasks.length}
                </span>
              </div>

              {/* Mini stage progress bar */}
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-4">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    stageDone ? 'bg-emerald-500' : stage.barColor
                  }`}
                  style={{ width: `${stagePct}%` }}
                />
              </div>

              {/* Task checkboxes */}
              <ul className="space-y-2.5">
                {stage.tasks.map((task) => {
                  const checked = !!checkedMap[task.id];
                  return (
                    <li key={task.id}>
                      <button
                        type="button"
                        onClick={() => toggleTask(task.id)}
                        role="checkbox"
                        aria-checked={checked}
                        className={`w-full text-left rounded-2xl p-3.5 border transition-all flex items-start gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                          checked
                            ? 'bg-emerald-50/75 border-emerald-200'
                            : 'bg-slate-50/70 border-slate-200/70 hover:bg-sky-50/60'
                        }`}
                      >
                        <span
                          className={`mt-0.5 w-6 h-6 rounded-lg flex items-center justify-center shrink-0 border-2 transition-colors ${
                            checked
                              ? 'bg-emerald-600 border-emerald-600 text-white'
                              : 'bg-white border-slate-300'
                          }`}
                        >
                          {checked && <Check className="w-4 h-4 stroke-[3]" />}
                        </span>
                        <span
                          className={`text-sm font-medium leading-snug ${
                            checked ? 'line-through text-slate-500' : 'text-slate-800'
                          }`}
                        >
                          {task.label}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </motion.section>
          );
        })}
      </div>
    </div>
  );
}
