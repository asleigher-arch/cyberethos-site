import { brand } from "./brand";
import DeleteRequestLink from "./DeleteRequestLink";
import { CanonicalLink, MailLink } from "./links";

export function DeleteAr() {
  return (
    <article className="copy copy-ar" lang="ar" dir="rtl">
      <h1>طلب حذف حساب {brand.displayNameAr}</h1>
      <p>
        يمكنك حذف الحساب من التطبيق مباشرة، أو إرسال طلب بالبريد إذا لم يعد التطبيق مثبتاً لديك أو إذا طلب المتجر رابطاً عاماً.
      </p>
      <h2>خطوات الطلب</h2>
      <ol>
        <li>
          من داخل التطبيق: الإعدادات، ثم الحساب، ثم حذف الحساب. هذا الحذف يستخدم الحساب الذي سجّلت الدخول به، وهو أسرع طريق.
        </li>
        <li>
          من الويب: اضغط زر البريد في هذه الصفحة. الرسالة تذهب إلى <MailLink />. اكتب فيها بريد الحساب، ومعرّف الحساب أو الاسم الظاهر، وملاحظة اختيارية إن وجدت.
        </li>
        <li>
          ألغِ اشتراك App Store أو Google Play من إعدادات المتجر. حذف الحساب لا يلغي الاشتراك. ألغِ التجديد من إعدادات اشتراكات Apple أو من مدفوعات واشتراكات Google Play، وإلا فقد تستمر الرسوم.
        </li>
      </ol>
      <h2>ماذا يُحذف</h2>
      <ul>
        <li>ملف الحساب: البريد، والاسم الظاهر، ومعرّف تسجيل الدخول، وسنة الميلاد المستخدمة لفحص العمر.</li>
        <li>التقدم: الدروس، وسجل مشاهد التمثيل، والدرجات، والتتابع، والإعدادات.</li>
        <li>النصوص ودرجات النطق المرتبطة بالحساب.</li>
        <li>ذاكرة الاشتراك المخزنة لدينا. حالة الشراء لدى Apple أو Google أو RevenueCat تبقى خاضعة لتلك الجهات.</li>
        <li>بلاغات ردود الذكاء الاصطناعي المرتبطة بمعرّف الحساب.</li>
      </ul>
      <h2>ماذا يبقى ولكم من الوقت</h2>
      <ul>
        <li>الصوت الخام يُحذف خلال 30 يوماً بعد المعالجة حتى قبل حذف الحساب، إلا إذا اخترت حفظ التسجيلات.</li>
        <li>بعد قبول طلب الحذف تُزال بيانات الحساب من أنظمة التشغيل خلال 30 يوماً.</li>
        <li>النسخ الاحتياطية تنتهي خلال 90 يوماً.</li>
        <li>قد نُبقي سجلات يوجبها القانون، مثل سجلات ضريبية للمشتريات، للمدة التي يفرضها القانون.</li>
      </ul>
      <p>
        الرسالة تسجّل طلباً نراجعه. لا نحذف الحساب فوراً بمجرد أن يعرف أحد البريد، حتى لا يمسح شخص حساباً لا يملكه. الحذف من داخل التطبيق يستخدم حسابك المسجّل دخوله.
      </p>
    </article>
  );
}

export function DeleteEn() {
  return (
    <article className="copy copy-en" lang="en" dir="ltr">
      <h1>Delete your {brand.displayNameEn} account</h1>
      <p>
        You can delete the account in the app, or email a request if the app is no longer installed or a store asks for a public deletion URL.
      </p>
      <h2>How to request deletion</h2>
      <ol>
        <li>
          In the app: Settings, Account, Delete account. That uses the signed-in account, and it is the fastest path.
        </li>
        <li>
          On the web: use the email button on this page. The message goes to <MailLink />. Include the account email, the account id or display name, and an optional note.
        </li>
        <li>
          Cancel an App Store or Google Play subscription in the store settings. Deleting the account does not cancel the subscription. Turn off renewal in Apple Subscriptions or in Google Play Payments and subscriptions. Otherwise charges can continue.
        </li>
      </ol>
      <h2>What is deleted</h2>
      <ul>
        <li>The account profile: email, display name, sign-in identifier, and the birth year used for the age check.</li>
        <li>Progress: lessons, roleplay history, scores, streak, and settings.</li>
        <li>Transcripts and pronunciation scores tied to the account.</li>
        <li>Subscription cache stored by us. Purchase state at Apple, Google, or RevenueCat stays subject to those services.</li>
        <li>AI-response reports tied to the account id.</li>
      </ul>
      <h2>What remains, and for how long</h2>
      <ul>
        <li>Raw voice audio is deleted within 30 days after processing even before account deletion, unless you chose to save recordings.</li>
        <li>After a deletion request is accepted, account data is removed from production systems within 30 days.</li>
        <li>Backups expire within 90 days.</li>
        <li>We may keep records the law requires, such as tax records of purchases, for the period the law requires.</li>
      </ul>
      <p>
        The email records a request we review. It does not delete an account immediately just because someone knows the email, so another person cannot wipe an account they do not control. Deletion inside the app uses the signed-in account.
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
