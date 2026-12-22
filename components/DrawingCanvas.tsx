'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Eraser, Trash2, Download, Undo2, Paintbrush, Sparkles } from 'lucide-react';

const PALETTE = [
  { name: 'Turkuaz', hex: '#0D9488' },
  { name: 'Gökyüzü', hex: '#0EA5E9' },
  { name: 'Safran Sarı', hex: '#F59E0B' },
  { name: 'Mercan', hex: '#F43F5E' },
  { name: 'Nane Yeşili', hex: '#10B981' },
  { name: 'Lacivert', hex: '#1E3A8A' },
  { name: 'Kahverengi', hex: '#92400E' },
  { name: 'Koyu Gri', hex: '#334155' },
];

type StencilType = 'none' | 'mosque' | 'rug';

export function DrawingCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const historyRef = useRef<string[]>([]);

  const [color, setColor] = useState('#0D9488');
  const [brushSize, setBrushSize] = useState(7);
  const [isEraser, setIsEraser] = useState(false);
  const [stencil, setStencil] = useState<StencilType>('mosque');
  const [historyCount, setHistoryCount] = useState(0);
  const [savedToast, setSavedToast] = useState(false);

  const canvasHeight = 320;

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect();
      const targetWidth = Math.max(280, Math.floor(rect.width));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      // Preserve existing drawing on resize
      let snapshot: string | null = null;
      if (canvas.width > 0 && canvas.height > 0) {
        snapshot = canvas.toDataURL();
      }

      canvas.width = targetWidth * dpr;
      canvas.height = canvasHeight * dpr;
      canvas.style.width = `${targetWidth}px`;
      canvas.style.height = `${canvasHeight}px`;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (snapshot) {
        const img = new Image();
        img.onload = () => {
          ctx.drawImage(img, 0, 0, targetWidth, canvasHeight);
        };
        img.src = snapshot;
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, []);

  const pushSnapshot = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    historyRef.current.push(canvas.toDataURL());
    if (historyRef.current.length > 18) {
      historyRef.current.shift();
    }
    setHistoryCount(historyRef.current.length);
  };

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    pushSnapshot();
    isDrawingRef.current = true;
    const point = getPoint(e);
    lastPointRef.current = point;

    ctx.beginPath();
    ctx.globalCompositeOperation = isEraser ? 'destination-out' : 'source-over';
    ctx.fillStyle = color;
    ctx.arc(point.x, point.y, (isEraser ? brushSize * 2 : brushSize) / 2, 0, Math.PI * 2);
    ctx.fill();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || !lastPointRef.current) return;

    const point = getPoint(e);
    ctx.beginPath();
    ctx.globalCompositeOperation = isEraser ? 'destination-out' : 'source-over';
    ctx.strokeStyle = color;
    ctx.lineWidth = isEraser ? brushSize * 2.2 : brushSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(point.x, point.y);
    ctx.stroke();
    lastPointRef.current = point;
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
  };

  const handleUndo = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || historyRef.current.length === 0) return;

    const prev = historyRef.current.pop();
    setHistoryCount(historyRef.current.length);
    const rect = canvas.getBoundingClientRect();
    ctx.clearRect(0, 0, rect.width, canvasHeight);

    if (prev) {
      const img = new Image();
      img.onload = () => {
        ctx.globalCompositeOperation = 'source-over';
        ctx.drawImage(img, 0, 0, rect.width, canvasHeight);
      };
      img.src = prev;
    }
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    pushSnapshot();
    const rect = canvas.getBoundingClientRect();
    ctx.clearRect(0, 0, rect.width, canvasHeight);
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const out = document.createElement('canvas');
    out.width = Math.max(1, Math.floor(rect.width));
    out.height = canvasHeight;
    const outCtx = out.getContext('2d');
    if (!outCtx) return;

    outCtx.fillStyle = '#FFFFFF';
    outCtx.fillRect(0, 0, out.width, out.height);
    outCtx.drawImage(canvas, 0, 0, out.width, out.height);

    const link = document.createElement('a');
    link.download = 'huzur-vakti-cizimim.png';
    link.href = out.toDataURL('image/png');
    link.click();
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 2400);
  };

  return (
    <section
      aria-labelledby="drawing-heading"
      className="rounded-3xl bg-white p-5 sm:p-7 shadow-sm border border-sky-100"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
        <div>
          <p className="text-sm font-semibold text-teal-700 mb-1 flex items-center gap-1.5">
            <Paintbrush className="w-4 h-4" />
            Yaratıcı Köşe
          </p>
          <h2 id="drawing-heading" className="text-2xl sm:text-3xl font-bold text-slate-900">
            Çizim ve Boyama Alanı
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-1">
            Kendi renkli camini veya seccadeni çiz! İstersen arka plana silik bir şablon açıp boyayabilirsin.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setStencil(stencil === 'mosque' ? 'none' : 'mosque')}
            className={`px-3 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              stencil === 'mosque'
                ? 'bg-teal-600 text-white'
                : 'bg-teal-50 text-teal-800 hover:bg-teal-100'
            }`}
          >
            Cami Şablonu
          </button>
          <button
            type="button"
            onClick={() => setStencil(stencil === 'rug' ? 'none' : 'rug')}
            className={`px-3 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              stencil === 'rug'
                ? 'bg-amber-500 text-white'
                : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
            }`}
          >
            Seccade Şablonu
          </button>
        </div>
      </div>

      {/* Controls Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-slate-50 rounded-2xl p-3.5 sm:p-4 mb-4 border border-slate-200/80">
        {/* Color Palette */}
        <div className="flex items-center gap-2 flex-wrap" role="group" aria-label="Boya renkleri">
          {PALETTE.map((swatch) => {
            const active = !isEraser && color === swatch.hex;
            return (
              <button
                key={swatch.hex}
                type="button"
                title={swatch.name}
                aria-label={`${swatch.name} rengini seç`}
                aria-pressed={active}
                onClick={() => {
                  setColor(swatch.hex);
                  setIsEraser(false);
                }}
                className={`w-9 h-9 rounded-full transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-sky-500 ${
                  active ? 'scale-110 ring-2 ring-offset-2 ring-slate-800' : 'hover:scale-105'
                }`}
                style={{ backgroundColor: swatch.hex }}
              />
            );
          })}
        </div>

        {/* Brush size + Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <span className="whitespace-nowrap">Fırça: {brushSize} px</span>
            <input
              type="range"
              min={2}
              max={24}
              value={brushSize}
              onChange={(e) => setBrushSize(Number(e.target.value))}
              className="w-24 sm:w-28 accent-teal-600 cursor-pointer"
            />
          </label>

          <button
            type="button"
            onClick={() => setIsEraser((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              isEraser
                ? 'bg-rose-600 text-white'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-rose-50 hover:text-rose-700'
            }`}
          >
            <Eraser className="w-4 h-4" />
            {isEraser ? 'Silgi Açık' : 'Silgi'}
          </button>

          <button
            type="button"
            onClick={handleUndo}
            disabled={historyCount === 0}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
          >
            <Undo2 className="w-4 h-4" />
            Geri Al
          </button>

          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold bg-white text-rose-700 border border-rose-200 hover:bg-rose-50 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Trash2 className="w-4 h-4" />
            Temizle
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold bg-sky-600 text-white hover:bg-sky-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            İndir
          </button>
        </div>
      </div>

      {/* Canvas Stage */}
      <div
        ref={containerRef}
        className="relative w-full h-[320px] rounded-2xl border-2 border-dashed border-sky-200 bg-white overflow-hidden select-none"
      >
        {/* Optional faint tracing stencil */}
        {stencil === 'mosque' && (
          <svg
            viewBox="0 0 600 320"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-25"
            fill="none"
            aria-hidden="true"
          >
            <g stroke="#0D9488" strokeWidth="3" strokeDasharray="8 8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="190" y="180" width="220" height="105" rx="6" />
              <path d="M215 180C215 120 250 84 300 84C350 84 385 120 385 180" />
              <line x1="300" y1="84" x2="300" y2="54" />
              <circle cx="300" cy="46" r="8" />
              <rect x="145" y="106" width="26" height="179" rx="4" />
              <path d="M145 106L158 66L171 106" />
              <rect x="429" y="106" width="26" height="179" rx="4" />
              <path d="M429 106L442 66L455 106" />
              <path d="M276 285V238C276 223 287 212 300 212C313 212 324 223 324 238V285" />
              <line x1="60" y1="285" x2="540" y2="285" />
            </g>
          </svg>
        )}

        {stencil === 'rug' && (
          <svg
            viewBox="0 0 600 320"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-25"
            fill="none"
            aria-hidden="true"
          >
            <g stroke="#F59E0B" strokeWidth="3" strokeDasharray="8 8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="200" y="34" width="200" height="252" rx="14" />
              <rect x="218" y="52" width="164" height="216" rx="10" />
              <path d="M242 250V145C242 108 268 82 300 82C332 82 358 108 358 145V250H242Z" />
              <path d="M300 140L326 174L300 208L274 174L300 140Z" />
              <circle cx="300" cy="174" r="10" />
            </g>
          </svg>
        )}

        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative z-10 block w-full h-full touch-none cursor-crosshair"
          aria-label="Serbest çizim ve boyama tuvali"
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-slate-500">
        <span>Fare, parmak veya tablet kalemi ile kolayca çizebilirsin.</span>
        {savedToast && (
          <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
            <Sparkles className="w-4 h-4" />
            Resmin bilgisayar veya tabletine indirildi!
          </span>
        )}
      </div>
    </section>
  );
}
