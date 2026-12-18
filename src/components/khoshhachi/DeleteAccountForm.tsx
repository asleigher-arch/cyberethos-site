"use client";

import { useState, type FormEvent } from "react";
import { brand } from "./brand";

const messages = {
  ar: {
    confirm: "أكّد أنك تطلب حذف الحساب.",
    ok: "وصل طلب الحذف. تُحذف بيانات الحساب خلال 30 يوماً، وتنتهي النسخ الاحتياطية خلال 90 يوماً.",
    fail: "تعذر إرسال الطلب. أعد المحاولة أو راسل البريد الظاهر في الصفحة.",
    offline:
      "تعذر الاتصال بالخادم. يمكنك إرسال الطلب بالبريد إلى العنوان الظاهر في الصفحة.",
  },
  en: {
    confirm: "Confirm that you are requesting account deletion.",
    ok: "Your deletion request was received. Account data is removed within 30 days, and backups expire within 90 days.",
    fail: "The request could not be sent. Try again, or email the address on this page.",
    offline:
      "The server could not be reached. You can email the address on this page instead.",
  },
} as const;

function currentLang(): "ar" | "en" {
  return document.documentElement.lang === "en" ? "en" : "ar";
}

export default function DeleteAccountForm() {
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const copy = messages[currentLang()];
    if (!data.get("confirm")) {
      setStatus(copy.confirm);
      return;
    }

    setPending(true);
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.get("email"),
          accountId: data.get("accountId"),
          note: data.get("note") || "",
          confirm: true,
        }),
      });
      await response.json();
      setStatus(response.ok ? copy.ok : copy.fail);
      if (response.ok) form.reset();
    } catch {
      setStatus(messages[currentLang()].offline);
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <h2 className="ar-only">نموذج الطلب</h2>
      <h2 className="en-only">Request form</h2>
      <form
        id="delete-form"
        method="post"
        action={brand.apiDeleteUrl}
        onSubmit={onSubmit}
      >
        <label>
          <span className="ar-only">البريد الإلكتروني للحساب</span>
          <span className="en-only">Account email</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            dir="ltr"
          />
        </label>
        <label>
          <span className="ar-only">معرّف الحساب أو الاسم الظاهر</span>
          <span className="en-only">Account id or display name</span>
          <input name="accountId" type="text" required dir="auto" />
        </label>
        <label>
          <span className="ar-only">ملاحظة اختيارية</span>
          <span className="en-only">Optional note</span>
          <textarea name="note" rows={3} dir="auto" />
        </label>
        <label className="check">
          <input name="confirm" type="checkbox" value="yes" />
          <span>
            <span className="ar-only">
              أفهم أن هذا الطلب يحذف حساب خوش حچي والبيانات المذكورة أعلاه، وأنه لا يلغي اشتراك المتجر.
            </span>
            <span className="en-only">
              I understand this request deletes the Khoshhachi account and the data listed above, and that it does not cancel a store subscription.
            </span>
          </span>
        </label>
        <button className="primary" type="submit" disabled={pending}>
          <span className="ar-only">إرسال طلب الحذف</span>
          <span className="en-only">Send deletion request</span>
        </button>
        <p id="form-status" role="status">
          {status}
        </p>
      </form>
    </>
  );
}
