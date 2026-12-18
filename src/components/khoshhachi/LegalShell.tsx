"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useState, type ReactNode } from "react";
import { brand, policyPages } from "./brand";

type Lang = "ar" | "en";

function applyDocumentLang(lang: Lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
}

export default function LegalShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const normalized =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;
  const [lang, setLang] = useState<Lang>("ar");
  const current =
    policyPages.find((page) => page.href === normalized) ?? policyPages[0];

  useLayoutEffect(() => {
    applyDocumentLang(lang);
    document.title = current.title;
    return () => {
      document.documentElement.lang = "en";
      document.documentElement.dir = "ltr";
    };
  }, [lang, current.title]);

  function choose(next: Lang) {
    setLang(next);
    applyDocumentLang(next);
  }

  return (
    <div className="khoshhachi" data-lang={lang} lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
      <a className="skip" href="#main">
        <span className="ar-only">تخطَّ إلى المحتوى</span>
        <span className="en-only">Skip to content</span>
      </a>
      <header className="khoshhachi-top">
        <div className="khoshhachi-bar top-row">
          <div className="identity">
            <Link href="/" className="kicker">
              {brand.companyName}
            </Link>
            <p className="wordmark" lang="ar">
              {brand.displayNameAr}
            </p>
            <p className="latin">{brand.displayNameEn}</p>
            <p className="bundle" dir="ltr">
              {brand.bundleId}
            </p>
          </div>
          <div
            className="lang"
            role="group"
            aria-label={lang === "ar" ? "اللغة" : "Language"}
          >
            <button
              type="button"
              data-set-lang="ar"
              aria-pressed={lang === "ar"}
              onClick={() => choose("ar")}
            >
              العربية
            </button>
            <button
              type="button"
              data-set-lang="en"
              aria-pressed={lang === "en"}
              onClick={() => choose("en")}
            >
              English
            </button>
          </div>
        </div>
        <nav
          className="khoshhachi-bar pages"
          aria-label={lang === "ar" ? "صفحات التطبيق" : "App pages"}
        >
          {policyPages.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              aria-current={page.href === current.href ? "page" : undefined}
            >
              <span lang="ar">{page.ar}</span>
              <span className="nav-sep" aria-hidden="true">
                {" / "}
              </span>
              <span lang="en" dir="ltr">
                {page.en}
              </span>
            </Link>
          ))}
        </nav>
      </header>
      <main id="main" className="khoshhachi-main">
        {children}
      </main>
    </div>
  );
}
