import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "شركة مزايا للبرمجيات — أنظمة الكاشير والمخازن والـ ERP",
    short_name: "مزايا للبرمجيات",
    description:
      "المنظومة البرمجية المتكاملة لإدارة المبيعات، المخازن، الخزينة، الحسابات العامة، والفاتورة والإيصال الإلكتروني في مصر والسعودية.",
    start_url: "/",
    display: "standalone",
    dir: "rtl",
    lang: "ar",
    background_color: "#F8FAFC",
    theme_color: "#0A507A",
    icons: [
      {
        src: "/favicon-circle.png",
        sizes: "256x256",
        type: "image/png",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "256x256",
        type: "image/png",
      },
    ],
  };
}
