import type { Metadata } from "next";
import LandingPage from "@/components/khoshhachi/landing/LandingPage";
import type { Lang } from "@/components/khoshhachi/landing/copy";

function first(value: string | string[] | undefined) {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

function langFromParam(value: string | string[] | undefined): Lang {
  return first(value).toLowerCase() === "en" ? "en" : "ar";
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const params = await searchParams;
  const lang = langFromParam(params.lang);
  return {
    title:
      lang === "en"
        ? "Khoshhachi | Speak English with confidence, every day"
        : "خوش حچي | تكلّم إنجليزي بثقة كل يوم",
    description:
      "Khoshhachi (خوش حچي) is a 5-minute daily English speaking coach with Arabic explanations, word-by-word pronunciation scores, and a 7-day free trial.",
    alternates: { canonical: "/khoshhachi" },
  };
}

export default async function KhoshhachiLandingPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const initialLang = langFromParam(params.lang);
  const initialQuery: Record<string, string> = {};

  for (const [key, value] of Object.entries(params)) {
    const next = first(value);
    if (next) initialQuery[key] = next;
  }

  return <LandingPage initialLang={initialLang} initialQuery={initialQuery} />;
}
