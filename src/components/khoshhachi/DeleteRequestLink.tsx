import { brand } from "./brand";

const subjects = {
  ar: "طلب حذف حساب خوش حچي",
  en: "Khoshhachi account deletion request",
} as const;

const bodies = {
  ar: [
    "أرجو حذف حساب خوش حچي والبيانات المرتبطة به.",
    "",
    "بريد الحساب:",
    "معرّف الحساب أو الاسم الظاهر:",
    "ملاحظة اختيارية:",
    "",
    "أفهم أن هذا الطلب لا يلغي اشتراك Apple أو Google Play. سألغي التجديد من إعدادات المتجر إذا كان لدي اشتراك.",
  ].join("\n"),
  en: [
    "Please delete my Khoshhachi account and the data tied to it.",
    "",
    "Account email:",
    "Account id or display name:",
    "Optional note:",
    "",
    "I understand this request does not cancel an Apple or Google Play subscription. I will turn off renewal in the store settings if I have one.",
  ].join("\n"),
} as const;

function deletionMailto(lang: keyof typeof subjects) {
  return `mailto:${brand.email}?subject=${encodeURIComponent(subjects[lang])}&body=${encodeURIComponent(bodies[lang])}`;
}

export default function DeleteRequestLink() {
  return (
    <div className="delete-actions">
      <a className="primary ar-only" href={deletionMailto("ar")}>
        إرسال طلب الحذف بالبريد
      </a>
      <a className="primary en-only" href={deletionMailto("en")}>
        Email a deletion request
      </a>
      <p className="mail-note ar-only">
        تفتح الرسالة في تطبيق البريد، وموجّهة إلى {brand.email}، مع موضوع ونص جاهزين باللغة العربية. أكمل الحقول الفارغة ثم أرسلها.
      </p>
      <p className="mail-note en-only">
        The message opens in your email app, addressed to {brand.email}, with an English subject and body ready to complete. Fill the blank lines, then send it.
      </p>
    </div>
  );
}
