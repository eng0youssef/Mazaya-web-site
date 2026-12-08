import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { 
  SYSTEM_MODULES, 
  VIDEO_TUTORIALS, 
  COMPANY_INFO, 
  VideoTutorial
} from "@/data/mazaya-data";
import SystemRelatedVideos from "@/components/sections/SystemRelatedVideos";
import SystemFaqSection from "@/components/sections/SystemFaqSection";
import { SITE_URL, SITE_CONFIG } from "@/lib/site-config";
import { 
  ArrowLeft, 
  CheckCircle2, 
  Sparkles, 
  TrendingUp,
  ScanLine,
  Printer,
  CreditCard,
  Clock,
  FileSpreadsheet,
  AlertTriangle,
  ArrowLeftRight,
  CalendarClock,
  Receipt,
  Calculator,
  RotateCcw,
  Calendar,
  FileCheck2,
  PieChart,
  Users,
  FileText,
  ShieldAlert,
  Truck,
  BarChart3,
  Network,
  BookOpen,
  BarChart,
  Lock,
  History,
  EyeOff,
  HardDriveDownload,
  QrCode,
  Building2,
  Smartphone,
  WifiOff,
  Boxes,
  ShoppingCart,
  Landmark,
  UserCheck,
  LineChart,
  CloudCog,
  UtensilsCrossed,
  GraduationCap,
  Dumbbell,
  Palmtree,
  Bike,
  Layers,
  Barcode
} from "lucide-react";

interface PageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return SYSTEM_MODULES.map((module) => ({
    slug: module.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const module = SYSTEM_MODULES.find((m) => m.slug === params.slug);
  if (!module) {
    return {
      title: "النظام غير موجود",
      robots: { index: false, follow: false },
    };
  }

  const pageUrl = `${SITE_URL}/systems/${module.slug}`;
  const fullTitle = `${module.seoTitle} | ${SITE_CONFIG.legalName}`;

  return {
    title: module.seoTitle,
    description: module.seoDescription,
    keywords: module.seoKeywords,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: fullTitle,
      description: module.seoDescription,
      url: pageUrl,
      siteName: SITE_CONFIG.name,
      locale: SITE_CONFIG.locale,
      alternateLocale: SITE_CONFIG.alternateLocales,
      type: "website",
      images: [
        {
          url: SITE_CONFIG.ogImage,
          width: 1200,
          height: 630,
          alt: `${module.title} | ${SITE_CONFIG.legalName}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: module.seoDescription,
      images: [SITE_CONFIG.ogImage],
    },
    icons: {
      icon: "/favicon-circle.png?v=3",
      shortcut: "/favicon-circle.png?v=3",
      apple: "/apple-touch-icon.png?v=3",
    },
  };
}

const iconComponentMap: Record<string, React.ReactNode> = {
  ScanLine: <ScanLine className="w-6 h-6" />,
  Printer: <Printer className="w-6 h-6" />,
  CreditCard: <CreditCard className="w-6 h-6" />,
  Clock: <Clock className="w-6 h-6" />,
  FileSpreadsheet: <FileSpreadsheet className="w-6 h-6" />,
  AlertTriangle: <AlertTriangle className="w-6 h-6" />,
  ArrowLeftRight: <ArrowLeftRight className="w-6 h-6" />,
  CalendarClock: <CalendarClock className="w-6 h-6" />,
  Receipt: <Receipt className="w-6 h-6" />,
  Calculator: <Calculator className="w-6 h-6" />,
  RotateCcw: <RotateCcw className="w-6 h-6" />,
  Calendar: <Calendar className="w-6 h-6" />,
  FileCheck2: <FileCheck2 className="w-6 h-6" />,
  PieChart: <PieChart className="w-6 h-6" />,
  Users: <Users className="w-6 h-6" />,
  FileText: <FileText className="w-6 h-6" />,
  ShieldAlert: <ShieldAlert className="w-6 h-6" />,
  Truck: <Truck className="w-6 h-6" />,
  BarChart3: <BarChart3 className="w-6 h-6" />,
  Network: <Network className="w-6 h-6" />,
  TrendingUp: <TrendingUp className="w-6 h-6" />,
  BookOpen: <BookOpen className="w-6 h-6" />,
  BarChart: <BarChart className="w-6 h-6" />,
  Lock: <Lock className="w-6 h-6" />,
  History: <History className="w-6 h-6" />,
  EyeOff: <EyeOff className="w-6 h-6" />,
  HardDriveDownload: <HardDriveDownload className="w-6 h-6" />,
  QrCode: <QrCode className="w-6 h-6" />,
  Building2: <Building2 className="w-6 h-6" />,
  Smartphone: <Smartphone className="w-6 h-6" />,
  WifiOff: <WifiOff className="w-6 h-6" />,
  Boxes: <Boxes className="w-6 h-6" />,
  ShoppingCart: <ShoppingCart className="w-6 h-6" />,
  Landmark: <Landmark className="w-6 h-6" />,
  UserCheck: <UserCheck className="w-6 h-6" />,
  LineChart: <LineChart className="w-6 h-6" />,
  CloudCog: <CloudCog className="w-6 h-6" />,
  UtensilsCrossed: <UtensilsCrossed className="w-6 h-6" />,
  GraduationCap: <GraduationCap className="w-6 h-6" />,
  Dumbbell: <Dumbbell className="w-6 h-6" />,
  Palmtree: <Palmtree className="w-6 h-6" />,
  Bike: <Bike className="w-6 h-6" />,
  Layers: <Layers className="w-6 h-6" />,
  Barcode: <Barcode className="w-6 h-6" />,
  Sparkles: <Sparkles className="w-6 h-6" />,
};

export default function SystemDetailPage({ params }: PageProps) {
  const currentModule = SYSTEM_MODULES.find((m) => m.slug === params.slug);

  if (!currentModule) {
    notFound();
  }

  // Selected featured videos for Mazaya Max
  const mazayaMaxFeaturedVideoIds = [
    "X0mdQtelSdk", // 1. فيديو الهوك ونظرة عامة على مزايا ماكس
    "HMh0sv441YI", // 2. فيديو فاتورة المبيعات والكاشير (D01)
    "LiFoLHeyJIM", // 3. فيديو أوامر التصنيع والتشغيل (E01)
    "D_neGmohWU4", // 4. فيديو البيع بالتقسيط (D11)
    "M2CH59FEUNE", // 5. فيديو فواتير المشتريات (C01)
    "JWoxyVqdMSw", // 6. فيديو ازاي نسجل صنف وبيانات الأصناف (A07)
  ];

  // Related videos
  const relatedVideos = currentModule.slug === "mazaya-gym"
    ? VIDEO_TUTORIALS.filter((v) => v.category === "gym")
    : currentModule.slug === "mazaya-max"
    ? mazayaMaxFeaturedVideoIds
        .map((ytId) => VIDEO_TUTORIALS.find((v) => v.youtubeId === ytId))
        .filter((v): v is VideoTutorial => Boolean(v))
    : [];

  const otherModules = SYSTEM_MODULES.filter((m) => m.slug !== currentModule.slug);

  const operatingSystem =
    currentModule.slug === "mazaya-max" || currentModule.slug === "mazaya-resorts"
      ? "Windows 10, Windows 11, Windows Server, Android"
      : "Windows 10, Windows 11, Windows Server";

  const systemGraphJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "الرئيسية",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "الأنظمة المتخصصة",
            item: `${SITE_URL}/#systems`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: currentModule.title,
            item: `${SITE_URL}/systems/${currentModule.slug}`,
          },
        ],
      },
      {
        "@type": "SoftwareApplication",
        name: `${currentModule.title} - ${SITE_CONFIG.legalName}`,
        description: currentModule.seoDescription,
        url: `${SITE_URL}/systems/${currentModule.slug}`,
        image: `${SITE_URL}${SITE_CONFIG.ogImage}`,
        applicationCategory: "BusinessApplication",
        operatingSystem,
        featureList: currentModule.keyBenefits,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "EGP",
          description: "نسخة تجريبية وديمو مجاني",
        },
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      ...(currentModule.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: currentModule.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <div className="w-full bg-[#F8FAFC]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(systemGraphJsonLd) }}
      />
      
      {/* Breadcrumb Navigation */}
      <div className="border-b border-slate-200/80 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Link href="/" className="hover:text-[#0A507A] transition">
              الرئيسية
            </Link>
            <span>/</span>
            <Link href="/#systems" className="hover:text-[#0A507A] transition">
              الأنظمة المتخصصة
            </Link>
            <span>/</span>
            <span className="font-bold text-slate-800">{currentModule.title}</span>
          </div>

          <div className="hidden sm:flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span className="font-semibold text-emerald-700">نسخة جاهزة للتشغيل والتسليم الفوري</span>
          </div>
        </div>
      </div>

      {/* Module Hero Section */}
      <section className="relative overflow-hidden pt-10 pb-16 lg:pt-14 lg:pb-20 border-b border-slate-200/80 bg-gradient-to-b from-white to-[#F0F7FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Right text info */}
            <div data-aos="fade-up" className="lg:col-span-7 space-y-5">
              
              <div className="flex items-center gap-2.5">
                <span className="px-3 py-1 rounded-lg bg-[#0A507A] text-white font-mono tabular-nums font-bold text-xs shadow-soft">
                  {currentModule.number}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#F2C12E]/15 text-[#946c00] font-bold text-xs border border-[#F2C12E]/30">
                  {currentModule.badge}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
                {currentModule.heroHeadline}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {currentModule.heroSubtitle}
              </p>

              {/* CTAs */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  href={`/?system=${currentModule.slug}#lead-capture`}
                  className="px-6 py-3.5 rounded-xl bg-[#0A507A] hover:bg-[#06324D] text-white font-bold text-sm shadow-navy transition-all inline-flex items-center gap-2"
                >
                  <span>اطلب تجربة نظام {currentModule.title}</span>
                  <ArrowLeft className="w-4 h-4 text-[#F2C12E]" />
                </Link>
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsapp.sales}?text=${encodeURIComponent(
                    `أهلاً مزايا، محتاج استفسر عن سعر وتفاصيل نظام ${currentModule.title}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm border border-slate-200 shadow-soft transition"
                >
                  استفسر عبر الواتساب فوراً
                </a>
              </div>

            </div>

            {/* Left Highlights Card */}
            <div data-aos="fade-up" data-aos-delay="150" className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-4">
                <h2 className="font-bold text-base text-slate-900 pb-3 border-b border-slate-100 flex items-center justify-between">
                  <span>أبرز مزايا التشغيل لنظام {currentModule.title}</span>
                  <Sparkles className="w-4 h-4 text-[#F2C12E]" />
                </h2>

                <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
                  {currentModule.keyBenefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                      <span className="leading-snug">{benefit}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>دعم فني وتدريب مجاني عند الاستلام</span>
                  <span className="font-bold text-emerald-600 tabular-nums">ضمان 100%</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4 Deep-Dive Sub-Features Section */}
      <section className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div data-aos="fade-up" className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            أدق التفاصيل التشغيلية المصممة لواقع العمل في مصر والدول العربية
          </h2>
          <p className="text-sm text-slate-600">
            كل شاشة وكل تقرير في نظام {currentModule.title} تم تصميمه بعناية فائقة لتنظيم دورة العمل ومنع أي أخطاء.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {currentModule.subFeatures.map((sub, idx) => (
            <div
              key={idx}
              data-aos="fade-up"
              data-aos-delay={(idx % 2) * 100}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-soft hover:shadow-lg transition-all space-y-3"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#0A507A]/10 text-[#0A507A] flex items-center justify-center shadow-soft">
                {iconComponentMap[sub.iconName] || <Sparkles className="w-6 h-6" />}
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                {sub.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {sub.description}
              </p>
            </div>
          ))}
        </div>

      </section>

      {/* Mobile App Feature Showcase (Exclusively for Mazaya Max) */}
      {currentModule.slug === "mazaya-max" && (
        <section className="pb-16 lg:pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div 
            data-aos="fade-up"
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#061826] via-[#0A2E46] to-[#0A507A] text-white p-6 sm:p-10 lg:p-12 border-2 border-[#F2C12E]/30 shadow-[0_25px_60px_-15px_rgba(10,80,122,0.5)]"
          >
            {/* Ambient Background Glows */}
            <div 
              aria-hidden="true" 
              className="absolute -top-24 -end-24 w-96 h-96 bg-[#F2C12E]/15 rounded-full blur-3xl pointer-events-none" 
            />
            <div 
              aria-hidden="true" 
              className="absolute -bottom-24 -start-24 w-96 h-96 bg-[#0284C7]/20 rounded-full blur-3xl pointer-events-none" 
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Text & Value Props */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#F2C12E]/40 text-[#F2C12E] text-xs font-bold w-fit">
                  <Smartphone className="w-4 h-4 text-[#F2C12E]" />
                  <span>متاح الآن: تطبيق الموبايل (Mazaya Mobile App)</span>
                </div>

                {/* Headline */}
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-black leading-tight tracking-tight">
                  شغلك وفواتيرك في جيبك.. تابع نشاطك <span className="text-[#F2C12E]">من أي مكان في العالم</span>
                </h2>

                <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                  تحكم في مبيعاتك ببساطة وبدون أي تعقيدات؛ يتيح لك التطبيق إصدار فواتير بيع فورية ومشاركتها لعملائك، متابعة الخزينة، مراقبة المخزون، وحساب صافي أرباحك في أي وقت ومن أي مكان.
                </p>

                {/* 4 Feature Points */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                  <div className="flex items-start gap-3 bg-white/5 backdrop-blur-sm p-3.5 rounded-2xl border border-white/10">
                    <div className="w-8 h-8 rounded-xl bg-[#F2C12E]/20 text-[#F2C12E] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Receipt className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white mb-0.5">إصدار ومشاركة الفواتير</h4>
                      <p className="text-xs text-slate-300">اعمل فاتورة بيع من موبايلك وشاركها مباشرة للعميل عبر واتساب.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-white/5 backdrop-blur-sm p-3.5 rounded-2xl border border-white/10">
                    <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <BarChart3 className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white mb-0.5">متابعة الخزينة والمبيعات</h4>
                      <p className="text-xs text-slate-300">تقارير حية بإجمالي مبيعات اليوم وأرصدة الصناديق في ثوانٍ.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-white/5 backdrop-blur-sm p-3.5 rounded-2xl border border-white/10">
                    <div className="w-8 h-8 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Boxes className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white mb-0.5">استعلام أرصدة المخازن</h4>
                      <p className="text-xs text-slate-300">ابحث عن أسعار وكميات الأصناف المتوفرة بكل الفروع في أي وقت.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-white/5 backdrop-blur-sm p-3.5 rounded-2xl border border-white/10">
                    <div className="w-8 h-8 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white mb-0.5">حساب ومتابعة الأرباح</h4>
                      <p className="text-xs text-slate-300">معرفة أرباح مبيعاتك وصافي الدخل بدقة وبساطة لاتخاذ قراراتك فوراً.</p>
                    </div>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <a
                    href={`https://wa.me/${COMPANY_INFO.whatsapp.sales}?text=${encodeURIComponent(
                      "أهلاً مزايا، محتاج تفاصيل وتجربة تطبيق الموبايل لنظام مزايا ماكس"
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F2C12E] hover:bg-[#DEAA20] active:scale-95 text-slate-950 font-black text-sm shadow-[0_10px_25px_-5px_rgba(242,193,46,0.5)] transition-all hover:scale-105"
                  >
                    <Smartphone className="w-4 h-4 text-slate-950" />
                    <span>طلب تفعيل تطبيق الموبايل</span>
                  </a>
                  <span className="text-xs text-slate-300 font-medium">
                    يدعم أجهزة Android و iPhone (قريباً)
                  </span>
                </div>

              </div>

              {/* Real Mobile App Screenshot Showcase */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-[270px] sm:max-w-[290px] rounded-[42px] p-2.5 sm:p-3 bg-gradient-to-b from-slate-700 via-slate-800 to-slate-950 border-[3px] border-slate-600/70 shadow-[0_25px_60px_rgba(0,0,0,0.85),0_0_35px_rgba(242,193,46,0.2)] group hover:scale-[1.02] transition-all duration-300">
                  {/* Phone Speaker Notch */}
                  <div className="w-20 h-3.5 bg-slate-900 rounded-full mx-auto mb-2.5 border border-slate-700/60 flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-slate-950" />
                  </div>

                  {/* Real Mobile App Screenshot Container */}
                  <div className="relative overflow-hidden rounded-[30px] bg-emerald-950/40 border border-white/10 shadow-inner">
                    <img
                      src="/screenshots/mazaya-mobile-app.jpg"
                      alt="شاشة تطبيق مزايا ماكس للموبايل"
                      width={540}
                      height={1031}
                      className="w-full h-auto block select-none rounded-[30px]"
                      loading="eager"
                      decoding="async"
                    />

                    {/* Subtle Overlay Depth */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-white/5 rounded-[30px]" />
                  </div>

                  {/* Phone Bottom Home Indicator */}
                  <div className="w-28 h-1 bg-white/20 rounded-full mx-auto mt-2.5" />
                </div>
              </div>

            </div>
          </div>
        </section>
      )}

      {/* Per-System FAQs (SEO & Rich Snippets) */}
      <SystemFaqSection
        moduleTitle={currentModule.title}
        faqs={currentModule.faqs}
      />

      {/* Related Video Tutorials (Interactive with modal) */}
      <SystemRelatedVideos
        moduleTitle={currentModule.title}
        moduleSlug={currentModule.slug}
        videos={relatedVideos}
      />

      {/* Internal Linking to Other Mazaya Systems */}
      <section className="py-14 bg-[#F8FAFC] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                استكشف أنظمة مزايا المتخصصة الأخرى
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                حلول برمجية متكاملة مصممة لكل نشاط تجاري وصناعي في مصر والسعودية.
              </p>
            </div>
            <Link
              href="/#systems"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A507A] hover:underline"
            >
              <span>عرض كافة الأنظمة</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherModules.map((mod) => (
              <Link
                key={mod.id}
                href={`/systems/${mod.slug}`}
                className="group bg-white rounded-2xl p-4 border border-slate-200/90 hover:border-[#0A507A]/40 shadow-soft hover:shadow-md transition-all flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[11px] font-mono font-bold text-[#0A507A] bg-[#0A507A]/10 px-2 py-0.5 rounded-md">
                      {mod.number}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-500 truncate">
                      {mod.badge}
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-slate-900 group-hover:text-[#0A507A] transition-colors">
                    {mod.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                    {mod.shortDesc}
                  </p>
                </div>
                <div className="flex items-center justify-end gap-1 text-xs font-bold text-[#0A507A]">
                  <span>تفاصيل النظام</span>
                  <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Module CTA Banner */}
      <section className="py-14 bg-gradient-to-r from-[#0A507A] to-[#06324D] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold">
            جاهز لتشغيل نظام {currentModule.title} في شركتك أو مشروعك؟
          </h2>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed">
            تواصل معنا اليوم وسيقوم مهندس مزايا بتثبيت النسخة التجريبية وتدريب فريق عملك بالكامل دون أي رسوم مسبقة.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href={`/?system=${currentModule.slug}#lead-capture`}
              className="px-7 py-3.5 rounded-xl bg-[#F2C12E] hover:bg-[#DEAA20] text-slate-900 font-bold text-sm shadow-gold transition"
            >
              احجز موعد تجربة البرنامج الآن
            </Link>
            <Link
              href="/"
              className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition"
            >
              العودة للصفحة الرئيسية
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
