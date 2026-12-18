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
  assert.match(brand, /https:\/\/api\.cyberethos\.org\/v1\/account\/delete-request/);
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

test("deletion form keeps the review-request behavior", () => {
  const form = read("src/components/khoshhachi/DeleteAccountForm.tsx");
  assert.match(form, /event\.preventDefault\(\)/);
  assert.match(form, /"Content-Type": "application\/json"/);
  assert.match(form, /confirm: true/);
  assert.match(form, /أكّد أنك تطلب حذف الحساب\./);
  assert.match(form, /Confirm that you are requesting account deletion\./);
  assert.match(form, /وصل طلب الحذف/);
  assert.match(form, /Your deletion request was received/);
  assert.match(form, /تعذر إرسال الطلب/);
  assert.match(form, /The request could not be sent/);
  assert.match(form, /تعذر الاتصال بالخادم/);
  assert.match(form, /The server could not be reached/);
  assert.match(form, /form\.reset\(\)/);
  assert.match(joined, /لا يحذف الحساب فوراً/);
  assert.match(joined, /does not delete an account immediately/);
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

test("existing public nav and review page are not retargeted", () => {
  const frame = read("src/components/portfolio/PublicFrame.tsx");
  assert.doesNotMatch(frame, /khoshhachi/);
  const review = read("src/app/(admin)/review/page.tsx");
  assert.doesNotMatch(review, /khoshhachi/);
  const home = read("public/home/index.html");
  assert.doesNotMatch(home, /khoshhachi/);
});
