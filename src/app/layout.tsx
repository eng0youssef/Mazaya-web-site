import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import FloatingWhatsApp from "@/components/sections/FloatingWhatsApp";
import AOSInit from "@/components/ui/AOSInit";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import MicrosoftClarity from "@/components/MicrosoftClarity";
import { GoogleAnalytics } from "@next/third-parties/google";
import { SITE_URL, SITE_CONFIG } from "@/lib/site-config";

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-ibm-plex-arabic",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0A507A",
};

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "مزايا للبرمجيات | أنظمة الكاشير وإدارة المخازن والـ ERP المتكاملة",
    template: "%s | شركة مزايا للبرمجيات",
  },
  applicationName: SITE_CONFIG.name,
  description:
    "المنظومة البرمجية المتكاملة لإدارة المبيعات، المخازن، الخزينة، الحسابات العامة، والفاتورة والإيصال الإلكتروني في مصر والوطن العربي. برامج جاهزة للتشغيل الفوري مع إمكانية تفصيل وبرمجة أنظمة مخصصة ودعم فني مباشر.",
  icons: {
    icon: [
      { url: "/favicon-circle.png?v=3", type: "image/png" },
      { url: "/favicon.png?v=3", type: "image/png" },
      { url: "/favicon.ico?v=3" },
    ],
    shortcut: "/favicon-circle.png?v=3",
    apple: "/apple-touch-icon.png?v=3",
  },
  keywords: [
    "شركة مزايا للبرمجيات",
    "مزايا للبرمجيات",
    "شركة مزايا ماكس",
    "برنامج كاشير مزايا",
    "مزايا ماكس",
    "برنامج حسابات ومخازن",
    "برنامج كاشير ومخازن في مصر",
    "نظام نقاط البيع POS",
    "الفاتورة الإلكترونية والإيصال الإلكتروني",
    "برنامج الفاتورة الإلكترونية مصلحة الضرائب المصرية",
    "برنامج ERP للمصانع والشركات",
    "برنامج حسابات للمحلات",
    "برنامج مبيعات ومشتريات",
    "شاشات كاشير سريعة بالباركود",
    "كارت الصنف وجرد المخازن",
    "برنامج إدارة المحلات والمعارض",
    "برنامج حسابات مصانع زجاج",
    "مزايا جلاس",
    "برنامج كاشير مطاعم وكافيهات",
    "مزايا ريستورانت",
    "برنامج إدارة أقساط المدارس",
    "مزايا سكول",
    "برنامج معارض الموتوسيكلات والسيارات",
    "مزايا موتو",
    "برنامج إدارة الجيم والصالات الرياضية",
    "مزايا جيم",
    "برنامج إدارة القرى والمنتجعات",
    "مزايا للمنتجعات",
    "برنامج إدارة التطوير العقاري",
    "مزايا ريلتي",
    "هيئة الزكاة والضريبة والجمارك ZATCA",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_URL }],
  ...(googleVerification ? { verification: { google: googleVerification } } : {}),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "مزايا للبرمجيات | أنظمة الكاشير وإدارة المخازن والـ ERP المتكاملة",
    description:
      "المنظومة البرمجية المتكاملة لإدارة المبيعات، المخازن، الخزينة، والحسابات العامة. برامج جاهزة فوراً ومتوافقة مع الفاتورة الإلكترونية وهيئة الزكاة ZATCA.",
    url: SITE_URL,
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
    alternateLocale: SITE_CONFIG.alternateLocales,
    type: "website",
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: "شركة مزايا للبرمجيات — أنظمة الكاشير والمخازن وحسابات ERP",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "مزايا للبرمجيات | أنظمة الكاشير وإدارة المخازن والـ ERP المتكاملة",
    description:
      "المنظومة البرمجية المتكاملة لإدارة المبيعات والمخازن والـ ERP في مصر والسعودية.",
    images: [SITE_CONFIG.ogImage],
  },
};

const siteGraphJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_CONFIG.name,
      alternateName: SITE_CONFIG.alternateNames,
      url: `${SITE_URL}/`,
      inLanguage: "ar",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_CONFIG.legalName,
      alternateName: "Mazaya for programming",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}${SITE_CONFIG.logo}`,
      },
      image: `${SITE_URL}${SITE_CONFIG.ogImage}`,
      description:
        "حلول برمجيات الكاشير، وإدارة المخازن، والأنظمة المحاسبية والـ ERP المتكاملة في مصر والمملكة العربية السعودية.",
      telephone: "+201000503370",
      sameAs: SITE_CONFIG.sameAs,
      address: {
        "@type": "PostalAddress",
        addressCountry: "EG",
        addressRegion: "Cairo",
      },
      areaServed: ["EG", "SA"],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+201000503370",
          contactType: "sales",
          areaServed: ["EG", "SA"],
          availableLanguage: ["Arabic", "English"],
        },
        {
          "@type": "ContactPoint",
          telephone: "+201026535655",
          contactType: "technical support",
          areaServed: ["EG", "SA"],
          availableLanguage: ["Arabic", "English"],
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  return (
    <html lang="ar" dir="rtl" className={ibmPlexArabic.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteGraphJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#F8FAFC] text-slate-900 font-arabic selection:bg-[#F2C12E]/30 selection:text-[#0A507A] flex flex-col antialiased">
        <AOSInit />
        <Navbar />
        <main className="flex-1 w-full">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <Analytics />
        <SpeedInsights />
        <MicrosoftClarity />
      </body>
      {gaId && process.env.NODE_ENV === "production" && (
        <GoogleAnalytics gaId={gaId} />
      )}
    </html>
  );
}
