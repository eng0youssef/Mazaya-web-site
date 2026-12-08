const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://mazaya-sys.com";

export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");

export const SITE_CONFIG = {
  url: SITE_URL,
  name: "مزايا للبرمجيات",
  legalName: "شركة مزايا للبرمجيات",
  alternateNames: [
    "Mazaya Systems",
    "Mazaya for programming",
    "Mazaya Max",
    "مزايا ماكس",
    "شركة مزايا للبرمجيات",
  ],
  locale: "ar_EG",
  alternateLocales: ["ar_SA"] as string[],
  ogImage: "/og-image.png",
  logo: "/logo-clean.png",
  social: {
    youtube: "https://www.youtube.com/channel/UCLS54MqdOtVMaM_nNGb4_xQ",
    youtubePlaylist: "https://youtube.com/playlist?list=PLWpefE81eeVnRxdyuefLwACAH4bdOhXX6",
    facebook:
      "https://www.facebook.com/p/%D8%B4%D8%B1%D9%83%D8%A9-%D9%85%D8%B2%D8%A7%D9%8A%D8%A7-%D9%84%D9%84%D8%A8%D8%B1%D9%85%D8%AC%D9%8A%D8%A7%D8%AA-100090377602975/",
  },
  sameAs: [
    "https://www.youtube.com/channel/UCLS54MqdOtVMaM_nNGb4_xQ",
    "https://www.facebook.com/p/%D8%B4%D8%B1%D9%83%D8%A9-%D9%85%D8%B2%D8%A7%D9%8A%D8%A7-%D9%84%D9%84%D8%A8%D8%B1%D9%85%D8%AC%D9%8A%D8%A7%D8%AA-100090377602975/",
  ],
};
