"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, ZoomOut, RotateCcw, Move } from "lucide-react";

interface ImageLightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
  imageAlt: string;
  title: string;
  subtitle?: string;
}

const MIN_SCALE = 0.6;
const MAX_SCALE = 4;

export default function ImageLightboxModal({
  isOpen,
  onClose,
  imageSrc,
  imageAlt,
  title,
  subtitle,
}: ImageLightboxModalProps) {
  const [mounted, setMounted] = useState(false);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const viewportRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const hasMovedRef = useRef(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleResetView = useCallback(() => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
    setIsDragging(false);
  }, []);

  // Reset scale and pan position whenever modal is opened
  useEffect(() => {
    if (isOpen) {
      handleResetView();
    }
  }, [isOpen, handleResetView]);

  // Zoom towards a specific screen coordinate (or viewport center if omitted)
  const zoomToPoint = useCallback(
    (targetScale: number, clientX?: number, clientY?: number) => {
      const clampedScale = Math.min(Math.max(targetScale, MIN_SCALE), MAX_SCALE);

      if (clampedScale === 1) {
        setScale(1);
        setPosition({ x: 0, y: 0 });
        return;
      }

      const viewport = viewportRef.current;
      if (!viewport || clientX === undefined || clientY === undefined) {
        setScale(clampedScale);
        return;
      }

      const rect = viewport.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const mx = clientX - centerX;
      const my = clientY - centerY;

      setScale((prevScale) => {
        setPosition((prevPos) => ({
          x: mx - ((mx - prevPos.x) / prevScale) * clampedScale,
          y: my - ((my - prevPos.y) / prevScale) * clampedScale,
        }));
        return clampedScale;
      });
    },
    []
  );

  const handleZoomIn = useCallback(() => {
    setScale((prev) => Math.min(+(prev + 0.25).toFixed(2), MAX_SCALE));
  }, []);

  const handleZoomOut = useCallback(() => {
    setScale((prev) => {
      const next = Math.max(+(prev - 0.25).toFixed(2), MIN_SCALE);
      if (next <= 1) {
        setPosition({ x: 0, y: 0 });
      }
      return next;
    });
  }, []);

  // Close on Escape key press, handle +/-/0/arrows keyboard shortcuts, and prevent background scrolling
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "+" || e.key === "=") {
        handleZoomIn();
      } else if (e.key === "-") {
        handleZoomOut();
      } else if (e.key === "0") {
        handleResetView();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose, handleZoomIn, handleZoomOut, handleResetView]);

  // Native non-passive wheel listener for smooth Wheel Zoom to Cursor
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!isOpen || !viewport) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = -e.deltaY;
      const zoomFactor = delta > 0 ? 1.15 : 1 / 1.15;

      setScale((prevScale) => {
        const nextScale = Math.min(
          Math.max(+(prevScale * zoomFactor).toFixed(3), MIN_SCALE),
          MAX_SCALE
        );

        if (Math.abs(nextScale - 1) < 0.04 && delta < 0) {
          setPosition({ x: 0, y: 0 });
          return 1;
        }

        const rect = viewport.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const mx = e.clientX - centerX;
        const my = e.clientY - centerY;

        setPosition((prevPos) => ({
          x: mx - ((mx - prevPos.x) / prevScale) * nextScale,
          y: my - ((my - prevPos.y) / prevScale) * nextScale,
        }));

        return nextScale;
      });
    };

    viewport.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      viewport.removeEventListener("wheel", handleWheel);
    };
  }, [isOpen]);

  // Click & Drag Panning handlers (Pointer Events for mouse + touch)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    hasMovedRef.current = false;
    dragStartRef.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const nextX = e.clientX - dragStartRef.current.x;
    const nextY = e.clientY - dragStartRef.current.y;

    if (
      Math.abs(nextX - position.x) > 2 ||
      Math.abs(nextY - position.y) > 2
    ) {
      hasMovedRef.current = true;
    }

    setPosition({ x: nextX, y: nextY });
  };

  const handlePointerUpOrCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  // Double-Click to Toggle Zoom (100% <-> 200%) towards cursor
  const handleDoubleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (hasMovedRef.current) return;
    if (scale > 1.05) {
      handleResetView();
    } else {
      zoomToPoint(2, e.clientX, e.clientY);
    }
  };

  const isModified =
    Math.round(scale * 100) !== 100 ||
    Math.abs(position.x) > 2 ||
    Math.abs(position.y) > 2;

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-[99999] bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 select-none"
          role="dialog"
          aria-modal="true"
        >
          {/* Backdrop click listener to close */}
          <div className="absolute inset-0 cursor-pointer" onClick={onClose} />

          {/* Modal Container: strictly bounded to 88vh */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 w-full max-w-6xl h-[88vh] max-h-[88vh] bg-slate-900 rounded-2xl sm:rounded-3xl border border-slate-700/80 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Modal Header */}
            <div className="h-14 sm:h-16 px-4 sm:px-6 bg-slate-900/95 border-b border-slate-800 flex items-center justify-between flex-shrink-0 text-white z-20">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-[#0A507A] text-[#F2C12E] flex items-center justify-center shadow-soft flex-shrink-0">
                  <ZoomIn className="w-4 h-4 text-[#F2C12E]" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-xs sm:text-sm text-white truncate">
                    {title}
                  </h3>
                  {subtitle && (
                    <p className="text-[11px] text-slate-400 truncate">
                      {subtitle}
                    </p>
                  )}
                </div>
              </div>

              {/* Close Button Only in Header (Zoom controls moved to bottom Floating Pill) */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700/70 text-[11px] text-slate-300">
                  <Move className="w-3.5 h-3.5 text-[#38BDF8]" />
                  <span>اسحب بالماوس للتحريك • دبل كليك أو بكرة الماوس للتكبير</span>
                </span>

                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-rose-900/40 text-slate-300 hover:text-rose-300 transition cursor-pointer"
                  title="إغلاق (Esc)"
                  aria-label="إغلاق"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Interactive Pan & Zoom Viewport (No native scrollbars, grab/grabbing affordance) */}
            <div
              ref={viewportRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUpOrCancel}
              onPointerCancel={handlePointerUpOrCancel}
              onDoubleClick={handleDoubleClick}
              className={`flex-1 min-h-0 w-full relative bg-slate-950/90 flex items-center justify-center p-3 sm:p-6 overflow-hidden no-scrollbar touch-none ${
                isDragging ? "cursor-grabbing" : "cursor-grab"
              }`}
            >
              <img
                src={imageSrc}
                alt={imageAlt}
                className={`w-auto h-auto object-contain rounded-xl select-none shadow-2xl pointer-events-none ${
                  isDragging
                    ? "transition-none"
                    : "transition-transform duration-150 ease-out"
                }`}
                style={{
                  maxHeight: "calc(84vh - 130px)",
                  maxWidth: "100%",
                  transform: `translate3d(${position.x}px, ${position.y}px, 0) scale(${scale})`,
                  transformOrigin: "center center",
                }}
                draggable={false}
              />

              {/* Floating Control Pill (Bottom-Center of Viewport) */}
              <div
                onPointerDown={(e) => e.stopPropagation()}
                onDoubleClick={(e) => e.stopPropagation()}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5 px-2.5 py-1.5 rounded-2xl bg-slate-900/85 backdrop-blur-md border border-slate-700/80 shadow-2xl text-white"
              >
                {/* Zoom Out (-) */}
                <button
                  type="button"
                  onClick={handleZoomOut}
                  disabled={scale <= MIN_SCALE}
                  className="w-8 h-8 rounded-xl bg-slate-800/80 hover:bg-[#0A507A] text-slate-200 hover:text-white disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center transition cursor-pointer"
                  title="تصغير (-)"
                  aria-label="تصغير"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>

                {/* Current Zoom Percentage */}
                <button
                  type="button"
                  onClick={handleResetView}
                  className="min-w-[58px] px-2.5 h-8 rounded-xl bg-slate-800/60 hover:bg-slate-800 text-xs font-mono tabular-nums font-bold text-[#F2C12E] flex items-center justify-center transition cursor-pointer"
                  title="اضغط لإعادة النسبة إلى 100%"
                >
                  {Math.round(scale * 100)}%
                </button>

                {/* Zoom In (+) */}
                <button
                  type="button"
                  onClick={handleZoomIn}
                  disabled={scale >= MAX_SCALE}
                  className="w-8 h-8 rounded-xl bg-slate-800/80 hover:bg-[#0A507A] text-slate-200 hover:text-white disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center transition cursor-pointer"
                  title="تكبير (+)"
                  aria-label="تكبير"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>

                {/* Quick Reset / Fit to Screen Button */}
                {isModified && (
                  <>
                    <div className="h-5 w-px bg-slate-700/80 mx-0.5" />
                    <button
                      type="button"
                      onClick={handleResetView}
                      className="px-2.5 h-8 rounded-xl bg-[#0A507A] hover:bg-[#0c6396] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition cursor-pointer animate-in fade-in duration-150"
                      title="إعادة التقرير لوضعه الأصلي (0)"
                    >
                      <RotateCcw className="w-3.5 h-3.5 text-[#F2C12E]" />
                      <span>إعادة ضبط</span>
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Modal Slim Footer */}
            <div className="h-8 sm:h-9 px-4 sm:px-6 bg-slate-900/95 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 flex-shrink-0 select-none z-20">
              <span className="truncate">
                💡 أمسك الصورة واسحبها بالماوس في أي اتجاه — أو اضغط مرتين للتكبير السريع (200%)
              </span>
              <span className="hidden sm:inline flex-shrink-0 text-slate-400">
                اضغط <kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-white font-mono text-[10px]">Esc</kbd> أو انقر بالخارج للإغلاق
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
