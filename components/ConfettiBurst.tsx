'use client';

import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const COLORS = ['#0EA5E9', '#14B8A6', '#F59E0B', '#FB7185', '#10B981', '#FBBF24'];

export function ConfettiBurst({ active }: { active: boolean }) {
  const pieces = useMemo(() => {
    return Array.from({ length: 28 }, (_, i) => {
      const left = ((i * 37) % 92) + 4;
      const drift = ((i % 2 === 0 ? 1 : -1) * (18 + (i % 5) * 14));
      const delay = (i % 7) * 0.06;
      const duration = 1.6 + (i % 4) * 0.25;
      const rotate = (i % 2 === 0 ? 1 : -1) * (220 + (i % 3) * 90);
      const color = COLORS[i % COLORS.length];
      const isRound = i % 3 === 0;
      const size = 8 + (i % 3) * 3;
      return { id: i, left, drift, delay, duration, rotate, color, isRound, size };
    });
  }, []);

  return (
    <AnimatePresence>
      {active && (
        <div
          className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
          aria-hidden="true"
        >
          {pieces.map((p) => (
            <motion.span
              key={p.id}
              initial={{ opacity: 1, y: -24, x: 0, rotate: 0, scale: 1 }}
              animate={{
                opacity: [1, 1, 0],
                y: '92vh',
                x: p.drift,
                rotate: p.rotate,
                scale: [1, 1.1, 0.85],
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                ease: 'easeOut',
              }}
              style={{
                position: 'absolute',
                top: 0,
                left: `${p.left}%`,
                width: `${p.size}px`,
                height: `${p.isRound ? p.size : Math.round(p.size * 0.55)}px`,
                borderRadius: p.isRound ? '9999px' : '3px',
                backgroundColor: p.color,
              }}
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}
