import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = new URL("../", import.meta.url);

function read(file) {
  return fs.readFileSync(new URL(file, root), "utf8");
}

function walk(dir) {
  const abs = new URL(dir, root);
  const entries = fs.readdirSync(abs, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const rel = path.posix.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...walk(rel));
    else files.push(rel);
  }
  return files;
}

const khoshhachiFiles = [
  ...walk("src/app/khoshhachi"),
  ...walk("src/components/khoshhachi"),
];

const joined = khoshhachiFiles.map(read).join("\n");

test("four clean routes exist and are indexable", () => {
  for (const route of [
    "src/app/khoshhachi/privacy/page.tsx",
    "src/app/khoshhachi/terms/page.tsx",
    "src/app/khoshhachi/support/page.tsx",
    "src/app/khoshhachi/delete-account/page.tsx",
    "src/app/khoshhachi/pronunciation/page.tsx",
  ]) {
    assert.equal(fs.existsSync(new URL(route, root)), true, route);
  }
  assert.match(read("src/app/khoshhachi/layout.tsx"), /index: true/);
  assert.match(read("src/app/khoshhachi/layout.tsx"), /follow: true/);
  assert.doesNotMatch(joined, /noindex/);
  assert.doesNotMatch(joined, /مسودة للمراجعة/);
  assert.doesNotMatch(joined, /Draft for review/);
  assert.doesNotMatch(joined, /Not the final published/);
});

test("cross links use clean routes, not html filenames", () => {
  for (const href of [
    "/khoshhachi/privacy",
    "/khoshhachi/terms",
    "/khoshhachi/support",
    "/khoshhachi/delete-account",
  ]) {
    assert.match(joined, new RegExp(href.replaceAll("/", "\\/")));
  }
  assert.doesNotMatch(joined, /privacy\.html|terms\.html|support\.html|delete-account\.html/);
  const config = read("next.config.ts");
  assert.doesNotMatch(config, /\/khoshhachi\//);
});

test("publisher, app, and processor facts stay accurate", () => {
  const brand = read("src/components/khoshhachi/brand.ts");
  assert.match(brand, /Cyber Ethos LLC/);
  assert.match(brand, /302 Washington St 104, San Diego, CA 92103-2110/);
  assert.match(brand, /info@cyberethos\.org/);
  assert.match(brand, /org\.cyberethos\.khoshhachi/);
  assert.match(brand, /minimumAge: 18/);
  assert.match(brand, /trialDays: 7/);
  assert.match(brand, /dailyVoiceMinutes: 15/);
  assert.match(brand, /effectiveDateEn: "December 18, 2026"/);
  assert.match(brand, /effectiveDateAr: "18 ديسمبر 2026"/);
  assert.doesNotMatch(joined, /api\.cyberethos\.org/);
  assert.match(joined, /Google Gemini API/);
  assert.match(joined, /Microsoft Azure AI Speech/);
  assert.match(joined, /RevenueCat/);
  assert.match(joined, /CCPA\/CPRA/);
  assert.match(joined, /5\.1\.2\(i\)/);
  assert.match(joined, /reportaproblem\.apple\.com/);
  assert.match(joined, /IQ, JO, KW, SA, and US/);
  assert.match(joined, /ليس تطبيق مواعدة/);
  assert.match(joined, /not a dating app/);
  assert.match(joined, /minutes a day/);
  assert.match(joined, /دقيقة في اليوم/);
  assert.match(joined, /7-day free trial/);
});

test("published policies name the effective date and the controlling English text", () => {
  assert.match(joined, /December 18, 2026/);
  assert.match(joined, /18 ديسمبر 2026/);
  assert.match(joined, /a California LLC/);
  assert.match(joined, /If the English and Arabic versions conflict, the English version controls/);
  assert.match(joined, /إذا تعارضت النسختان فالنسخة الإنجليزية هي التي تسري/);
  assert.doesNotMatch(joined, /set when this draft is approved/);
  assert.doesNotMatch(joined, /counsel approves/);
  assert.doesNotMatch(joined, /This draft does not choose/);
  assert.doesNotMatch(joined, /يُحدَّد عند الاعتماد/);
  assert.doesNotMatch(joined, /يعتمدها المحامي/);
  assert.doesNotMatch(joined, /هذه المسودة/);
  assert.doesNotMatch(joined, /مراجعة محام/);
  assert.doesNotMatch(joined, /A lawyer should/);
  assert.doesNotMatch(joined, /before launch/);
  assert.doesNotMatch(joined, /قبل الإطلاق/);
});

test("account deletion is an email request, not an API post", () => {
  const link = read("src/components/khoshhachi/DeleteRequestLink.tsx");
  const page = read("src/components/khoshhachi/delete-copy.tsx");
  assert.match(link, /mailto:\$\{brand\.email\}/);
  assert.match(link, /Khoshhachi account deletion request/);
  assert.match(link, /طلب حذف حساب خوش حچي/);
  assert.match(link, /Account email:/);
  assert.match(link, /بريد الحساب:/);
  assert.doesNotMatch(link, /fetch\(/);
  assert.doesNotMatch(page, /fetch\(/);
  assert.doesNotMatch(joined, /delete-request/);
  assert.match(page, /How to request deletion/);
  assert.match(page, /خطوات الطلب/);
  assert.match(page, /Settings, Account, Delete account/);
  assert.match(page, /الإعدادات، ثم الحساب، ثم حذف الحساب/);
  assert.match(page, /within 30 days/);
  assert.match(page, /within 90 days/);
  assert.match(page, /خلال 30 يوماً/);
  assert.match(page, /خلال 90 يوماً/);
  assert.match(page, /does not cancel/);
  assert.match(page, /لا يلغي الاشتراك/);
  assert.match(joined, /does not delete an account immediately/);
  assert.match(joined, /لا نحذف الحساب فوراً/);
  assert.equal(
    fs.existsSync(new URL("src/components/khoshhachi/DeleteAccountForm.tsx", root)),
    false,
  );
});

test("language toggle updates lang, dir, and both copies", () => {
  const shell = read("src/components/khoshhachi/LegalShell.tsx");
  assert.match(shell, /العربية/);
  assert.match(shell, /English/);
  assert.match(shell, /aria-pressed/);
  assert.match(shell, /documentElement\.lang/);
  assert.match(shell, /documentElement\.dir/);
  assert.match(shell, /data-lang=\{lang\}/);
  assert.match(joined, /className="copy copy-ar"/);
  assert.match(joined, /className="copy copy-en"/);
});

test("copy has no em dashes and uses the editorial tokens", () => {
  assert.doesNotMatch(joined, /—/);
  const css = read("src/app/khoshhachi/khoshhachi.css");
  assert.match(css, /--ink: #101110/);
  assert.match(css, /--paper: #ece8df/);
  assert.match(css, /--muted: #b8b5ac/);
  assert.match(css, /--accent: #c0ab8e/);
  assert.match(css, /--body: #2e2f2c/);
  assert.match(css, /--quiet: #4b4a47/);
  assert.match(css, /--stroke: #75736e/);
});

test("iPhone FAQ uses coming-soon wording and the pronunciation guide is linked", () => {
  const copy = read("src/components/khoshhachi/landing/copy.ts");
  const landing = read("src/components/khoshhachi/landing/LandingPage.tsx");
  const guide = read("src/app/khoshhachi/pronunciation/page.tsx");
  const guideUi = read("src/components/khoshhachi/pronunciation/PronunciationGuide.tsx");
  assert.match(copy, /قريبًا على آيفون/);
  assert.match(copy, /Coming soon to iPhone/);
  assert.doesNotMatch(copy, /قيد المراجعة/);
  assert.doesNotMatch(copy, /still in review/);
  assert.match(landing, /\/khoshhachi\/pronunciation/);
  assert.match(guide, /canonical: "\/khoshhachi\/pronunciation"/);
  assert.match(guide, /صعوبات نطق الإنجليزية للمتحدثين بالعربية/);
  assert.match(guideUi, /dir="rtl"/);
  assert.match(guideUi, /\/p\//);
  assert.match(guideUi, /مقابل/);
  assert.match(guideUi, /\/v\//);
  assert.match(guideUi, /\/f\//);
  assert.match(guideUi, /street مو sitreet/);
  assert.match(guideUi, /speakshark.com\/best-english-speaking-app-in-saudi-arabia/);
  assert.match(guideUi, /2 يناير 2027/);
  assert.doesNotMatch(joined, /قيد المراجعة/);
  assert.doesNotMatch(joined, /still in review/);
});

test("existing public nav and review page are not retargeted", () => {
  const frame = read("src/components/portfolio/PublicFrame.tsx");
  assert.doesNotMatch(frame, /khoshhachi/);
  const review = read("src/app/(admin)/review/page.tsx");
  assert.doesNotMatch(review, /khoshhachi/);
  const home = read("public/home/index.html");
  assert.doesNotMatch(home, /khoshhachi/);
});
