import { brand } from "./brand";
import { CanonicalLink, MailLink } from "./links";

export function SupportAr() {
  return (
    <article className="copy copy-ar" lang="ar" dir="rtl">
      <h1>دعم {brand.displayNameAr}</h1>
      <p>
        {brand.displayNameAr} معلّم تعليمي للبالغين من عمر {brand.minimumAge} عاماً. ليس تطبيق مواعدة ولا شخصية رفيقة، ولا يتيح دردشة بين المستخدمين.
      </p>
      <h2>كيف نساعدك</h2>
      <ul>
        <li>المعرّف المجهول على الجهاز وحذف البيانات. لا يوجد تسجيل دخول ولا بريد حساب.</li>
        <li>
          التجربة المجانية لمدة {brand.trialDays} أيام، والاشتراك الشهري أو السنوي، واستعادة المشتريات.
        </li>
        <li>حد الصوت اليومي وملاحظات النطق داخل الدروس.</li>
      </ul>
      <p>
        راسلنا على <MailLink />.
      </p>
      <p>
        صفحة الدعم: <CanonicalLink path="/khoshhachi/support" />
      </p>
      <p>
        <CanonicalLink path="/khoshhachi/privacy" />
      </p>
      <p>
        <CanonicalLink path="/khoshhachi/terms" />
      </p>
    </article>
  );
}

export function SupportEn() {
  return (
    <article className="copy copy-en" lang="en" dir="ltr">
      <h1>{brand.displayNameEn} support</h1>
      <p>
        {brand.displayNameEn} is an educational tutor for adults aged {brand.minimumAge} and over. It is not a dating app or a companion persona, and it has no user-to-user chat.
      </p>
      <h2>What we can help with</h2>
      <ul>
        <li>The anonymous identifier on the device, and data deletion. There is no sign-in and no account email.</li>
        <li>
          The {brand.trialDays}-day free trial, monthly or yearly subscription, and restoring purchases.
        </li>
        <li>The daily voice limit and pronunciation notes inside lessons.</li>
      </ul>
      <p>
        Email <MailLink />.
      </p>
      <p>
        Support page: <CanonicalLink path="/khoshhachi/support" />
      </p>
      <p>
        <CanonicalLink path="/khoshhachi/privacy" />
      </p>
      <p>
        <CanonicalLink path="/khoshhachi/terms" />
      </p>
    </article>
  );
}
