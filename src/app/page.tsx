import React from "react";
import type { Metadata } from "next";
import HeroSection from "@/components/sections/HeroSection";
import SystemsBentoGrid from "@/components/sections/SystemsBentoGrid";
import ZigZagShowcase from "@/components/sections/ZigZagShowcase";
import ReadyVsCustomSection from "@/components/sections/ReadyVsCustomSection";
import SupportHubSection from "@/components/sections/SupportHubSection";
import FaqAccordion from "@/components/sections/FaqAccordion";
import LeadCaptureSection from "@/components/sections/LeadCaptureSection";
import { FAQ_ITEMS, SYSTEM_MODULES } from "@/data/mazaya-data";
import { SITE_URL, SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const homeGraphJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "مزايا ماكس ERP",
        url: `${SITE_URL}/systems/mazaya-max`,
        image: `${SITE_URL}${SITE_CONFIG.ogImage}`,
        screenshot: `${SITE_URL}/screenshots/mazaya-pos-invoice.png`,
        operatingSystem: "Windows 10, Windows 11, Windows Server, Android",
        applicationCategory: "BusinessApplication",
        featureList: SYSTEM_MODULES[0]?.keyBenefits || [],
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
      {
        "@type": "ItemList",
        name: "أنظمة شركة مزايا للبرمجيات",
        itemListElement: SYSTEM_MODULES.map((mod, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: mod.title,
          url: `${SITE_URL}/systems/${mod.slug}`,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="w-full flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeGraphJsonLd) }}
      />
      <HeroSection />
      <SystemsBentoGrid />
      <ZigZagShowcase />
      <ReadyVsCustomSection />
      <SupportHubSection />
      <FaqAccordion />
      <LeadCaptureSection />
    </div>
  );
}
