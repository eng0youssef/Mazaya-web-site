"use client";

import React, { useState, useEffect, useRef } from "react";
import { ZoomIn, Receipt, Sparkles, CheckCircle2 } from "lucide-react";
import ImageLightboxModal from "./ImageLightboxModal";

interface HotspotData {
  id: number;
  shortLabel: string;
  title: string;
  desc: string;
  top: string;
  left: string;
  isBottom?: boolean;
  tooltipAlign?: "center" | "left" | "right";
}

const HOTSPOTS: HotspotData[] = [
  {
    id: 1,
    shortLabel: "إدخال الأصناف والباركود",
    title: "إدخال ذكي وفوري للأصناف",
    desc: "بحث سريع بالاسم أو الكود أو قارئ الباركود في جزء من الثانية، مع خيار إخفاء الأرصدة الصفرية تلقائياً.",
    top: "39%",
    left: "66%",
    isBottom: false,
    tooltipAlign: "center",
  },
  {
    id: 2,
    shortLabel: "طرق السداد والترحيل",
    title: "مرونة كاملة في السداد",
    desc: "بيع نقدي (كاش) أو آجل بضغطة زر، مع تحديد الخزينة المحصل عليها وقيمة المدفوع في نفس اللحظة.",
    top: "91%",
    left: "86%",
    isBottom: false,
    tooltipAlign: "left",
  },
  {
    id: 3,
    shortLabel: "مديونية العميل اللحظية",
    title: "متابعة لحظية لمديونية العميل",
    desc: "بمجرد اختيار العميل يظهر رصيده الحالي فوراً أمام الكاشير مع إمكانية ربط الفاتورة بمندوب مبيعات محدد.",
    top: "19%",
    left: "28%",
    isBottom: false,
    tooltipAlign: "right",
  },
  {
    id: 4,
    shortLabel: "المخازن وشرائح الأسعار",
    title: "تعدد المخازن وقوائم الأسعار",
    desc: "تحكم في البيع من أي مخزن، وبدّل بين شرائح الأسعار (جملة / نص جملة / مستهلك) مع كشف رصيد الصنف بكل المخازن.",
    top: "31%",
    left: "53%",
    isBottom: false,
    tooltipAlign: "center",
  },
  {
    id: 5,
    shortLabel: "اختصارات الكيبورد السريعة",
    title: "اختصارات سريعة للكاشير",
    desc: "دعم كامل لأزرار الكيبورد (F9 للطباعة، F10 للحفظ، F12 لفاتورة جديدة) مع إمكانية طباعة إذن صرف مخزني مستقل.",
    top: "6%",
    left: "73%",
    isBottom: true,
    tooltipAlign: "left",
  },
  {
    id: 6,
    shortLabel: "الخصومات وصافي الفاتورة",
    title: "حسابات دقيقة للخصم والإضافات",
    desc: "إمكانية تطبيق الخصم كنسبة مئوية (%) أو كمبلغ ثابت، مع حساب فوري للإجمالي وصافي الفاتورة النهائي.",
    top: "86%",
    left: "45%",
    isBottom: false,
    tooltipAlign: "center",
  },
];

export default function InteractiveScreenHotspots() {
  const [activeHotspotId, setActiveHotspotId] = useState<number>(1);
  const [hoveredHotspotId, setHoveredHotspotId] = useState<number | null>(null);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const currentDisplayedId = hoveredHotspotId ?? activeHotspotId;
  const activeHotspotData =
    HOTSPOTS.find((h) => h.id === currentDisplayedId) || HOTSPOTS[0];

  // Close hover tooltip when clicking outside
  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setHoveredHotspotId(null);
      }
    };

    document.addEventListener("click", handleDocumentClick);
    return () => {
      document.removeEventListener("click", handleDocumentClick);
    };
  }, []);

  return (
    <div className="interactive-showcase-container w-full">
      {/* Luxury Modern Desktop Window Frame matching reports */}
      <div className="relative bg-white rounded-3xl border border-slate-200/90 shadow-2xl overflow-hidden group hover:border-[#0A507A]/40 transition-all duration-300 text-start">
        
        {/* Desktop Window Header Strip */}
        <div className="flex items-center justify-between px-4 py-3 bg-slate-100/90 border-b border-slate-200 text-xs select-none">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block shadow-2xs" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block shadow-2xs" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block shadow-2xs" />
            <span className="font-bold text-slate-800 ms-2 flex items-center gap-1.5">
              <Receipt className="w-4 h-4 text-[#0A507A]" />
              <span>شاشة نقاط البيع وفاتورة المبيعات — نظام مزايا ماكس</span>
            </span>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            شاشة تفاعلية حية
          </span>
        </div>

        {/* Screen Content Wrapper */}
        <div className="p-3 sm:p-4 bg-gradient-to-b from-[#F8FAFC] to-white space-y-3.5">
          <div
            ref={wrapperRef}
            onClick={() => setIsZoomOpen(true)}
            className="screen-wrapper cursor-zoom-in relative group/pos"
            title="اضغط في أي مكان لتكبير الشاشة بدقة كاملة"
          >
            {/* Real Screenshot */}
            <img
              src="/screenshots/mazaya-pos-invoice.png"
              alt="شاشة فاتورة المبيعات — نظام مزايا ماكس"
              width={1006}
              height={622}
              className="w-full h-auto block select-none rounded-xl group-hover/pos:scale-[1.005] transition-transform duration-200"
              loading="lazy"
              decoding="async"
            />

            {/* 6 Branded Hotspots */}
            {HOTSPOTS.map((h) => {
              const isSelected = currentDisplayedId === h.id;
              const isTooltipVisible = hoveredHotspotId === h.id;

              return (
                <div
                  key={h.id}
                  style={{ top: h.top, left: h.left }}
                  onMouseEnter={() => setHoveredHotspotId(h.id)}
                  onMouseLeave={() => setHoveredHotspotId(null)}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveHotspotId(h.id);
                    setHoveredHotspotId((prev) => (prev === h.id ? null : h.id));
                  }}
                  className={`hotspot tabular-nums ${
                    h.isBottom ? "tooltip-bottom" : ""
                  } ${
                    h.tooltipAlign === "left"
                      ? "align-left"
                      : h.tooltipAlign === "right"
                      ? "align-right"
                      : ""
                  } ${isSelected ? "selected" : ""} ${
                    isTooltipVisible ? "show-tooltip" : ""
                  }`}
                  aria-label={h.title}
                >
                  {h.id}

                  <div className="tooltip-card">
                    <strong>
                      <span className="inline-block me-1 text-[#F2C12E]">#{h.id}</span>
                      {h.title}
                    </strong>
                    {h.desc}
                  </div>
                </div>
              );
            })}

            {/* Floating Zoom Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsZoomOpen(true);
              }}
              className="absolute bottom-3 start-3 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-950 text-white text-xs font-bold border border-white/20 shadow-lg backdrop-blur-md transition-all hover:scale-105 cursor-pointer"
              title="اضغط لتكبير الشاشة بدقة كاملة"
            >
              <ZoomIn className="w-3.5 h-3.5 text-[#F2C12E]" />
              <span>تكبير الشاشة</span>
            </button>
          </div>

          {/* Active Hotspot Details Banner */}
          <div className="p-3.5 rounded-2xl bg-gradient-to-l from-[#0A507A] to-[#06324D] text-white border border-[#F2C12E]/40 shadow-soft flex items-start gap-3 transition-all">
            <div className="w-7 h-7 rounded-xl bg-[#F2C12E] text-slate-950 font-black text-xs flex items-center justify-center flex-shrink-0 mt-0.5 shadow-xs tabular-nums">
              {activeHotspotData.id}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-bold text-xs sm:text-sm text-[#F2C12E]">
                  {activeHotspotData.title}
                </h4>
                <span className="text-[10px] text-slate-300 font-mono hidden sm:inline">
                  ميزة {activeHotspotData.id} من 6
                </span>
              </div>
              <p className="text-xs text-slate-100 leading-relaxed mt-0.5">
                {activeHotspotData.desc}
              </p>
            </div>
          </div>

          {/* Interactive 6-Feature Quick Explorer Pills */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 px-1">
              <span className="flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-[#F2C12E]" />
                <span>اضغط على أي ميزة لتحديد موقعها على الشاشة:</span>
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {HOTSPOTS.map((h) => {
                const isSelected = currentDisplayedId === h.id;
                return (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => {
                      setActiveHotspotId(h.id);
                      setHoveredHotspotId(null);
                    }}
                    onMouseEnter={() => setHoveredHotspotId(h.id)}
                    onMouseLeave={() => setHoveredHotspotId(null)}
                    className={`flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer text-start border ${
                      isSelected
                        ? "bg-[#0A507A]/10 text-[#0A507A] border-[#0A507A] shadow-2xs"
                        : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200/80"
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full text-[11px] font-extrabold flex items-center justify-center flex-shrink-0 tabular-nums transition-colors ${
                        isSelected
                          ? "bg-[#F2C12E] text-slate-950"
                          : "bg-[#0A507A] text-white"
                      }`}
                    >
                      {h.id}
                    </span>
                    <span className="truncate">{h.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Full-Resolution Viewing (Portal-enabled) */}
      <ImageLightboxModal
        isOpen={isZoomOpen}
        onClose={() => setIsZoomOpen(false)}
        imageSrc="/screenshots/mazaya-pos-invoice.png"
        imageAlt="شاشة فاتورة البيع ونقاط البيع (POS) — نظام مزايا ماكس"
        title="شاشة فاتورة البيع ونقاط البيع (POS) — نظام مزايا ماكس"
        subtitle="معاينة عالية الدقة لكافة حقول الفاتورة، الباركود، وطرق السداد"
      />

      {/* Scoped CSS */}
      <style jsx>{`
        .interactive-showcase-container {
          max-width: 1000px;
          margin: 0 auto;
        }

        .screen-wrapper {
          position: relative;
          display: inline-block;
          width: 100%;
          border-radius: 12px;
          box-shadow: 0 10px 25px rgba(10, 80, 122, 0.08);
          border: 1px solid rgba(226, 232, 240, 0.9);
          background: #ffffff;
        }

        .screen-wrapper img {
          width: 100%;
          height: auto;
          display: block;
          border-radius: 11px;
        }

        /* Sovereign Branded Hotspot Pin */
        .hotspot {
          position: absolute;
          width: 28px;
          height: 28px;
          background: #0A507A;
          color: #ffffff;
          border: 2px solid #ffffff;
          border-radius: 50%;
          cursor: pointer;
          transform: translate(-50%, -50%);
          z-index: 15;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          font-weight: 800;
          box-shadow: 0 4px 12px rgba(10, 80, 122, 0.55);
          transition: transform 0.25s ease, background 0.25s ease, color 0.25s ease;
          user-select: none;
        }

        .hotspot:hover,
        .hotspot.selected {
          background: #F2C12E;
          color: #0F172A;
          border-color: #0A507A;
          transform: translate(-50%, -50%) scale(1.22);
          z-index: 30;
          box-shadow: 0 6px 16px rgba(242, 193, 46, 0.65);
        }

        /* Continuous Pulse Animation */
        .hotspot::before,
        .hotspot::after {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: rgba(10, 80, 122, 0.55);
          transform: translate(-50%, -50%);
          z-index: -1;
          animation: pulse-ring 2.2s infinite cubic-bezier(0.215, 0.61, 0.355, 1);
        }

        .hotspot::after {
          animation-delay: 0.7s;
        }

        .hotspot:hover::before,
        .hotspot:hover::after,
        .hotspot.selected::before,
        .hotspot.selected::after {
          background: rgba(242, 193, 46, 0.75);
        }

        @keyframes pulse-ring {
          0% {
            width: 100%;
            height: 100%;
            opacity: 0.9;
          }
          100% {
            width: 260%;
            height: 260%;
            opacity: 0;
          }
        }

        /* Tooltip Card */
        .tooltip-card {
          position: absolute;
          bottom: 145%;
          left: 50%;
          transform: translateX(-50%) translateY(8px);
          width: 250px;
          background: rgba(15, 23, 42, 0.96);
          backdrop-filter: blur(8px);
          color: #ffffff;
          padding: 12px 14px;
          border-radius: 12px;
          font-size: 12.5px;
          font-weight: 500;
          line-height: 1.55;
          text-align: right;
          box-shadow: 0 14px 30px rgba(0, 0, 0, 0.35);
          opacity: 0;
          visibility: hidden;
          transition: all 0.22s cubic-bezier(0.165, 0.84, 0.44, 1);
          pointer-events: none;
          border-inline-start: 4px solid #F2C12E;
          z-index: 40;
        }

        /* Safe horizontal alignment for pins near screen edges */
        .hotspot.align-left .tooltip-card {
          left: auto;
          right: -12px;
          transform: translateX(0) translateY(8px);
        }

        .hotspot.align-right .tooltip-card {
          left: -12px;
          right: auto;
          transform: translateX(0) translateY(8px);
        }

        .tooltip-card strong {
          display: block;
          color: #ffffff;
          font-size: 13.5px;
          font-weight: 800;
          margin-bottom: 4px;
        }

        /* Show on hover or explicit active click */
        .hotspot:hover .tooltip-card,
        .hotspot.show-tooltip .tooltip-card {
          opacity: 1;
          visibility: visible;
          transform: translateX(-50%) translateY(0);
        }

        .hotspot.align-left:hover .tooltip-card,
        .hotspot.align-left.show-tooltip .tooltip-card,
        .hotspot.align-right:hover .tooltip-card,
        .hotspot.align-right.show-tooltip .tooltip-card {
          transform: translateX(0) translateY(0);
        }

        /* Adjust direction for points near top */
        .hotspot.tooltip-bottom .tooltip-card {
          bottom: auto;
          top: 145%;
        }

        /* Mobile responsiveness */
        @media (max-width: 600px) {
          .hotspot {
            width: 24px;
            height: 24px;
            font-size: 11px;
          }
          .tooltip-card {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
