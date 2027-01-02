import type { Metadata } from "next";
import PronunciationGuide from "@/components/khoshhachi/pronunciation/PronunciationGuide";

export const metadata: Metadata = {
  title: "صعوبات نطق الإنجليزية للمتحدثين بالعربية | خوش حچي",
  description:
    "دليل عربي يشرح صعوبات نطق الإنجليزية الشائعة عند المتحدثين بالعربية: الفرق بين /p/ و /b/، وبين /v/ و /f/، والصوامت المتجاورة، مع تمارين قصيرة وكيف يساعد خوش حچي.",
  alternates: { canonical: "/khoshhachi/pronunciation" },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "صعوبات نطق الإنجليزية للمتحدثين بالعربية",
  inLanguage: "ar",
  dateModified: "2027-01-02",
  author: {
    "@type": "Organization",
    name: "Cyber Ethos LLC",
    url: "https://cyberethos.org",
  },
  publisher: {
    "@type": "Organization",
    name: "Cyber Ethos LLC",
    url: "https://cyberethos.org",
  },
  mainEntityOfPage: "https://cyberethos.org/khoshhachi/pronunciation",
};

export default function KhoshhachiPronunciationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <PronunciationGuide />
    </>
  );
}
