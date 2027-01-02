"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { brand } from "../brand";
import { landingCopy, type Lang } from "./copy";
import {
  APP_STORE_URL,
  GOOGLE_PLAY_URL,
  SCREENSHOTS,
  TRACKING_KEYS,
} from "./config";
import "./landing.css";

type QueryMap = Record<string, string>;

function applyDocumentLang(lang: Lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
}

function readQuery(): QueryMap {
  const next: QueryMap = {};
  const params = new URLSearchParams(window.location.search);
  params.forEach((value, key) => {
    if (value) next[key] = value;
  });
  return next;
}

function withTracking(base: string, query: QueryMap) {
  if (!base) return "";
  try {
    const url = new URL(base);
    for (const key of TRACKING_KEYS) {
      const value = query[key];
      if (value) url.searchParams.set(key, value);
    }
    return url.toString();
  } catch {
    return base;
  }
}

function pageHref(lang: Lang, query: QueryMap) {
  const params = new URLSearchParams();
  params.set("lang", lang);
  for (const [key, value] of Object.entries(query)) {
    if (key === "lang") continue;
    if (value) params.set(key, value);
  }
  const search = params.toString();
  return search ? `/khoshhachi?${search}` : "/khoshhachi";
}

function PhoneFrame({
  src,
  alt,
  className,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={`kh-phone${className ? ` ${className}` : ""}`}>
      <Image
        src={src}
        alt={alt}
        width={390}
        height={844}
        priority={priority}
        sizes="(max-width: 720px) 58vw, 280px"
      />
    </div>
  );
}

function AppleMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="kh-store-icon">
      <path
        fill="currentColor"
        d="M16.37 12.63c.03 3.16 2.77 4.21 2.8 4.22-.02.08-.44 1.5-1.44 2.97-.87 1.27-1.77 2.53-3.2 2.56-1.4.03-1.85-.83-3.45-.83-1.6 0-2.1.8-3.42.86-1.37.05-2.42-1.38-3.3-2.64-1.8-2.6-3.17-7.35-1.33-10.56.92-1.59 2.56-2.6 4.34-2.63 1.35-.03 2.63.91 3.45.91.82 0 2.37-1.13 4-.96.68.03 2.6.28 3.83 2.08-.1.06-2.29 1.34-2.28 3.99zM14.7 5.5c.73-.89 1.23-2.12 1.09-3.35-1.06.04-2.34.71-3.1 1.6-.68.79-1.28 2.05-1.12 3.26 1.18.09 2.39-.6 3.13-1.51z"
      />
    </svg>
  );
}

function PlayMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="kh-store-icon">
      <path fill="#34A853" d="M3.6 20.7 13.2 12 3.6 3.3c-.4.3-.6.8-.6 1.4v14.6c0 .6.2 1.1.6 1.4z" />
      <path fill="#FBBC04" d="m16.3 15.1-3.1-3.1 3.1-3.1 3.7 2.1c.8.5.8 1.6 0 2.1l-3.7 2z" />
      <path fill="#4285F4" d="M13.2 12 3.6 3.3c.3-.2.7-.3 1.1-.1L16.3 8.9 13.2 12z" />
      <path fill="#EA4335" d="M13.2 12 16.3 15.1 4.7 20.8c-.4.2-.8.1-1.1-.1L13.2 12z" />
    </svg>
  );
}

function StoreButton({
  href,
  kicker,
  name,
  kind,
  comingSoonAria,
  liveAria,
}: {
  href: string;
  kicker: string;
  name: string;
  kind: "apple" | "play";
  comingSoonAria: string;
  liveAria?: string;
}) {
  const inner = (
    <>
      {kind === "apple" ? <AppleMark /> : <PlayMark />}
      <span className="kh-store-text">
        <span className="kh-store-kicker">{kicker}</span>
        <span className="kh-store-name">{name}</span>
      </span>
    </>
  );

  if (href) {
    return (
      <a
        className="kh-store"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        dir="ltr"
        aria-label={liveAria ?? `${kicker} ${name}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <span className="kh-store is-soon" dir="ltr" aria-label={`${name}. ${comingSoonAria}`}>
      {inner}
    </span>
  );
}

export default function LandingPage({
  initialLang,
  initialQuery,
}: {
  initialLang: Lang;
  initialQuery: QueryMap;
}) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const [query, setQuery] = useState<QueryMap>(initialQuery);
  const t = landingCopy[lang];
  const dir = lang === "ar" ? "rtl" : "ltr";

  const appStoreHref = useMemo(
    () => withTracking(APP_STORE_URL, query),
    [query],
  );
  const playHref = useMemo(
    () => withTracking(GOOGLE_PLAY_URL, query),
    [query],
  );
  const appStoreLive = Boolean(APP_STORE_URL);

  useEffect(() => {
    applyDocumentLang(lang);
    document.title =
      lang === "ar"
        ? "خوش حچي | تكلّم إنجليزي بثقة كل يوم"
        : "Khoshhachi | Speak English with confidence, every day";
    return () => {
      document.documentElement.lang = "en";
      document.documentElement.dir = "ltr";
    };
  }, [lang]);

  const choose = useCallback(
    (next: Lang) => {
      const current = readQuery();
      setLang(next);
      setQuery(current);
      applyDocumentLang(next);
      window.history.replaceState(null, "", pageHref(next, current));
    },
    [],
  );

  return (
    <div className="kh-landing" data-lang={lang} lang={lang} dir={dir}>
      <a className="kh-skip" href="#main">
        {t.skip}
      </a>

      <header className="kh-header">
        <div className="kh-wrap kh-header-row">
          <Link className="kh-brand" href={pageHref(lang, query)} aria-label={t.brandAria}>
            <span className="kh-brand-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32">
                <rect width="32" height="32" rx="9" fill="#0F2433" />
                <path
                  d="M8 11.2c0-1.3 1-2.4 2.4-2.4h11.2c1.3 0 2.4 1.1 2.4 2.4v6.2c0 1.3-1.1 2.4-2.4 2.4h-5.1L12 23.2v-3.4h-1.6C9 19.8 8 18.7 8 17.4v-6.2z"
                  fill="#E8A828"
                />
              </svg>
            </span>
            <span className="kh-brand-name">{lang === "ar" ? brand.displayNameAr : brand.displayNameEn}</span>
          </Link>

          <div className="kh-lang" role="group" aria-label={t.langGroup}>
            <button
              type="button"
              aria-pressed={lang === "ar"}
              onClick={() => choose("ar")}
            >
              العربية
            </button>
            <button
              type="button"
              aria-pressed={lang === "en"}
              onClick={() => choose("en")}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="kh-hero">
          <div className="kh-wrap">
            <div className="kh-hero-panel">
              <div className="kh-hero-copy">
                <p className="kh-badge">
                  <span aria-hidden="true">🎙</span>
                  {t.badge}
                </p>
                <h1>
                  <span className="kh-h1-lead">{t.headlineLead}</span>
                  <span className="kh-h1-accent">{t.headlineAccent}</span>
                </h1>
                <p className="kh-sub">{t.subtitle}</p>
                <p className="kh-en-line" lang={lang === "ar" ? "en" : "ar"} dir={lang === "ar" ? "ltr" : "rtl"}>
                  {t.englishLine}
                </p>

                <div className="kh-store-block">
                  <div className="kh-stores">
                    <StoreButton
                      href={appStoreHref}
                      kicker={t.appStoreKicker}
                      name={t.appStoreName}
                      kind="apple"
                      comingSoonAria={t.comingSoonAria}
                    />
                    <StoreButton
                      href={playHref}
                      kicker={t.playKicker}
                      name={t.playName}
                      kind="play"
                      comingSoonAria={t.comingSoonAria}
                      liveAria={t.playAria}
                    />
                  </div>
                  {appStoreLive ? null : <p className="kh-soon">{t.comingSoon}</p>}
                </div>

                <ul className="kh-checks">
                  <li>
                    <span className="kh-check" aria-hidden="true">
                      ✓
                    </span>
                    {t.trialCheck}
                  </li>
                  <li>
                    <span className="kh-check" aria-hidden="true">
                      ✓
                    </span>
                    {t.cancelCheck}
                  </li>
                </ul>
              </div>

              <div className="kh-hero-visual">
                <PhoneFrame
                  src={SCREENSHOTS.speaking}
                  alt={t.speakingAlt}
                  className="kh-phone-back"
                  priority
                />
                <PhoneFrame
                  src={SCREENSHOTS.feedback}
                  alt={t.feedbackAlt}
                  className="kh-phone-front"
                  priority
                />
                <div className="kh-callout kh-callout-voice">
                  <span className="kh-callout-icon" aria-hidden="true">
                    💬
                  </span>
                  <span>
                    <strong>{t.calloutVoiceTitle}</strong>
                    <em>{t.calloutVoiceBody}</em>
                  </span>
                </div>
                <div className="kh-callout kh-callout-score">
                  <span>
                    <strong>{t.calloutScoreTitle}</strong>
                    <em>{t.calloutScoreBody}</em>
                  </span>
                  <span className="kh-score-ring" aria-hidden="true">
                    96%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="kh-section" id="features">
          <div className="kh-wrap">
            <p className="kh-kicker">{t.featuresKicker}</p>
            <h2>{t.featuresTitle}</h2>
            <p className="kh-lead">{t.featuresLead}</p>
            <div className="kh-cards">
              <article className="kh-card">
                <PhoneFrame src={SCREENSHOTS.speaking} alt={t.speakingAlt} />
                <h3>{t.feature1Title}</h3>
                <p>{t.feature1Body}</p>
              </article>
              <article className="kh-card">
                <PhoneFrame src={SCREENSHOTS.feedback} alt={t.feedbackAlt} />
                <h3>{t.feature2Title}</h3>
                <p>{t.feature2Body}</p>
              </article>
              <article className="kh-card">
                <div className="kh-card-phones">
                  <PhoneFrame src={SCREENSHOTS.path} alt={t.pathAlt} />
                  <PhoneFrame src={SCREENSHOTS.home} alt={t.homeAlt} className="kh-phone-mini" />
                </div>
                <h3>{t.feature3Title}</h3>
                <p>{t.feature3Body}</p>
              </article>
            </div>
          </div>
        </section>

        <section className="kh-section kh-section-mint" id="trial">
          <div className="kh-wrap">
            <p className="kh-kicker">{t.trialKicker}</p>
            <h2>{t.trialTitle}</h2>
            <p className="kh-lead">{t.trialLead}</p>
            <ol className="kh-timeline">
              <li>
                <span className="kh-day">{t.day1Title}</span>
                <p>{t.day1Body}</p>
              </li>
              <li>
                <span className="kh-day">{t.day5Title}</span>
                <p>{t.day5Body}</p>
              </li>
              <li>
                <span className="kh-day">{t.day7Title}</span>
                <p>{t.day7Body}</p>
              </li>
            </ol>
          </div>
        </section>

        <section className="kh-section" id="pricing">
          <div className="kh-wrap">
            <p className="kh-kicker">{t.pricingKicker}</p>
            <h2>{t.pricingTitle}</h2>
            <p className="kh-lead">{t.pricingLead}</p>
            <div className="kh-prices">
              <article className="kh-price">
                <h3>{t.monthlyName}</h3>
                <p className="kh-price-num" dir="ltr">
                  {t.monthlyPrice}
                </p>
                <p className="kh-price-period">{t.monthlyPeriod}</p>
                <p>{t.monthlyNote}</p>
              </article>
              <article className="kh-price is-featured">
                <p className="kh-price-badge">{t.yearlyBadge}</p>
                <h3>{t.yearlyName}</h3>
                <p className="kh-price-num" dir="ltr">
                  {t.yearlyPrice}
                </p>
                <p className="kh-price-period">{t.yearlyPeriod}</p>
                <p>{t.yearlyNote}</p>
              </article>
            </div>
            <p className="kh-fine">{t.pricingFine}</p>
          </div>
        </section>

        <section className="kh-section" id="pronunciation-guide">
          <div className="kh-wrap">
            <p className="kh-kicker">{t.guideKicker}</p>
            <h2>{t.guideTitle}</h2>
            <p className="kh-lead">{t.guideBody}</p>
            <p className="kh-guide-cta">
              <Link href="/khoshhachi/pronunciation">{t.guideCta}</Link>
            </p>
          </div>
        </section>

        <section className="kh-section kh-section-mint" id="faq">
          <div className="kh-wrap">
            <p className="kh-kicker">{t.faqKicker}</p>
            <h2>{t.faqTitle}</h2>
            <div className="kh-faq">
              {t.faq.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="kh-footer">
        <div className="kh-wrap kh-footer-row">
          <div>
            <p className="kh-footer-brand">{t.footerCompany}</p>
            <p>{t.footerNote}</p>
            <p>
              {t.footerSupport}{" "}
              <a href={`mailto:${brand.email}`} dir="ltr">
                {brand.email}
              </a>
            </p>
          </div>
          <nav className="kh-footer-links" aria-label={lang === "ar" ? "روابط قانونية" : "Legal links"}>
            <Link href="/khoshhachi/pronunciation">{t.guideCta}</Link>
            <Link href="/khoshhachi/privacy">{t.privacyLink}</Link>
            <Link href="/khoshhachi/terms">{t.termsLink}</Link>
            <Link href="/khoshhachi/support">{t.supportLink}</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
