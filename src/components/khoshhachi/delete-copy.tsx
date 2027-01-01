import { brand } from "./brand";
import DeleteRequestLink from "./DeleteRequestLink";
import { CanonicalLink, MailLink } from "./links";

export function DeleteAr() {
  return (
    <article className="copy copy-ar" lang="ar" dir="rtl">
      <h1>طلب حذف حساب {brand.displayNameAr}</h1>
      <p>
        يمكنك حذف الحساب والبيانات من التطبيق مباشرة. التطبيق لا يطلب بريداً ولا تسجيلاً للدخول، ولا يعرض المعرّف المجهول في الإعدادات. إذا لم يعد التطبيق مثبتاً لديك، أو إذا طلب المتجر رابطاً عاماً، راسلنا من هذه الصفحة.
      </p>
      <h2>خطوات الطلب</h2>
      <ol>
        <li>
          من داخل التطبيق: تبويب تقدّمي، ثم أيقونة الترس، ثم حذف الحساب والبيانات، ثم أكّد. إذا نجح طلب الخادم يُحذف استهلاك الصوت والجلسات والبلاغات وسجلات الاستحقاق المرتبطة بالمعرّف المجهول على هذا الجهاز، ثم تُمسح بيانات الجهاز ويعود التطبيق إلى شاشة البداية. إذا فشل طلب الخادم لا يُحذف شيء ويظهر خطأ. هذا أسرع طريق.
        </li>
        <li>
          من الويب: اضغط زر البريد في هذه الصفحة. الرسالة تذهب إلى <MailLink />. لا يوجد بريد حساب ولا معرّف ظاهر في الإعدادات. اكتب أن التطبيق لم يعد مثبتاً أو أنك لا تستطيع فتحه، وأضف ملاحظة اختيارية إن وجدت. الحذف الذي يمسح المعرّف على الجهاز يتم من داخل التطبيق.
        </li>
        <li>
          ألغِ اشتراك App Store أو Google Play من إعدادات المتجر. حذف الحساب لا يلغي الاشتراك. على أجهزة Apple ألغِ التجديد من اشتراكات حساب Apple. على Google Play ألغِ قبل تاريخ التجديد الظاهر في اشتراكات Google Play. وإلا فقد تستمر الرسوم.
        </li>
      </ol>
      <h2>ماذا يُحذف</h2>
      <ul>
        <li>المعرّف المجهول الذي وُلّد على الجهاز، ونتيجة تأكيد العمر المحفوظة على الجهاز. لا يوجد بريد ولا اسم ظاهر مطلوب ولا سنة ميلاد.</li>
        <li>التقدم على الجهاز: الدروس، وسجل مشاهد التمثيل، والدرجات، والتتابع، واللهجة والهدف، والإعدادات.</li>
        <li>النصوص ودرجات النطق المحفوظة على الجهاز.</li>
        <li>استهلاك الصوت اليومي وسجل الجلسات وبلاغات ردود الذكاء الاصطناعي وسجلات الاستحقاق المرتبطة بالمعرّف على خادمنا. حالة الشراء لدى Apple أو Google أو RevenueCat تبقى خاضعة لتلك الجهات.</li>
      </ul>
      <h2>ماذا يبقى ولكم من الوقت</h2>
      <ul>
        <li>الصوت الخام يُحذف خلال 30 يوماً بعد المعالجة حتى قبل حذف الحساب، إلا إذا اخترت حفظ التسجيلات.</li>
        <li>بعد قبول طلب الحذف تُزال بيانات الحساب من أنظمة التشغيل خلال 30 يوماً.</li>
        <li>النسخ الاحتياطية تنتهي خلال 90 يوماً.</li>
        <li>قد نُبقي سجلات يوجبها القانون، مثل سجلات ضريبية للمشتريات، للمدة التي يفرضها القانون.</li>
      </ul>
      <p>
        الرسالة تسجّل طلباً نراجعه. لا نحذف بيانات فوراً بمجرد وصول رسالة، لأن التطبيق لا يعرض المعرّف ولا يوجد بريد حساب يمكن مطابقته. الحذف من داخل التطبيق يستخدم المعرّف المجهول المحفوظ على ذلك الجهاز.
      </p>
    </article>
  );
}

export function DeleteEn() {
  return (
    <article className="copy copy-en" lang="en" dir="ltr">
      <h1>Delete your {brand.displayNameEn} account</h1>
      <p>
        You can delete the account and data in the app. The app does not ask for an email or a sign-in, and it does not show the anonymous identifier in Settings. If the app is no longer installed, or a store asks for a public deletion URL, email us from this page.
      </p>
      <h2>How to request deletion</h2>
      <ol>
        <li>
          In the app: open the Progress tab, tap the gear icon, tap Delete account and data, then confirm. If the server request succeeds, usage, sessions, reports, and entitlement records for the anonymous identifier on that device are removed, local data is cleared, and the app returns to onboarding. If the server request fails, nothing is deleted and an error is shown. This is the fastest path.
        </li>
        <li>
          On the web: use the email button on this page. The message goes to <MailLink />. There is no account email, and Settings does not show an identifier. Say that the app is no longer installed or that you cannot open it, and add an optional note if you have one. Deletion that clears the identifier on the device is done in the app.
        </li>
        <li>
          Cancel an App Store or Google Play subscription in the store settings. Deleting the account does not cancel the subscription. On Apple devices, turn off renewal in Apple Account Subscriptions. On Google Play, cancel before the renewal date shown in Play Subscriptions. Otherwise charges can continue.
        </li>
      </ol>
      <h2>What is deleted</h2>
      <ul>
        <li>The anonymous identifier generated on the device, and the age confirmation stored on the device. There is no email, no required display name, and no birth year.</li>
        <li>Progress on the device: lessons, roleplay history, scores, streak, dialect and goal, and settings.</li>
        <li>Transcripts and pronunciation scores stored on the device.</li>
        <li>Daily voice usage, session records, AI-response reports, and entitlement records tied to the identifier on our server. Purchase state at Apple, Google, or RevenueCat stays subject to those services.</li>
      </ul>
      <h2>What remains, and for how long</h2>
      <ul>
        <li>Raw voice audio is deleted within 30 days after processing even before account deletion, unless you chose to save recordings.</li>
        <li>After a deletion request is accepted, account data is removed from production systems within 30 days.</li>
        <li>Backups expire within 90 days.</li>
        <li>We may keep records the law requires, such as tax records of purchases, for the period the law requires.</li>
      </ul>
      <p>
        The email records a request we review. It does not delete data immediately when a message arrives, because the app does not show the identifier and there is no account email to match. Deletion inside the app uses the anonymous identifier stored on that device.
      </p>
    </article>
  );
}

export function DeleteAccountBody() {
  return (
    <>
      <DeleteAr />
      <DeleteEn />
      <DeleteRequestLink />
      <footer>
        <p>
          <CanonicalLink path="/khoshhachi/privacy" />
        </p>
        <p>
          <CanonicalLink path="/khoshhachi/delete-account" />
        </p>
      </footer>
    </>
  );
}
