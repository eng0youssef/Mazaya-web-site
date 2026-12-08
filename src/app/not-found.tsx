import Link from "next/link";
import { Home, Layers, Youtube, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="py-20 lg:py-28 bg-[#F8FAFC] flex-1 flex items-center">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-[#0A507A]/10 text-[#0A507A] font-mono font-bold text-sm border border-[#0A507A]/20">
          404 — الصفحة غير موجودة
        </div>

        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight">
          عذراً، لم نتمكن من العثور على الصفحة المطلوبة
        </h1>

        <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
          ربما تم نقل الرابط أو تعديله. يمكنك العودة إلى الصفحة الرئيسية أو تصفح أنظمة مزايا المتخصصة ومكتبة فيديوهات الشرح.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0A507A] hover:bg-[#06324D] text-white font-bold text-sm shadow-navy transition"
          >
            <Home className="w-4 h-4 text-[#F2C12E]" />
            <span>العودة للرئيسية</span>
          </Link>

          <Link
            href="/#systems"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm border border-slate-200 shadow-soft transition"
          >
            <Layers className="w-4 h-4 text-[#0A507A]" />
            <span>استعرض الأنظمة الـ 8</span>
          </Link>

          <Link
            href="/videos"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm border border-slate-200 shadow-soft transition"
          >
            <Youtube className="w-4 h-4 text-rose-600" />
            <span>فيديوهات الشرح</span>
            <ArrowLeft className="w-4 h-4 text-slate-400" />
          </Link>
        </div>
      </div>
    </section>
  );
}
