import { brand } from "./brand";
import DeleteAccountForm from "./DeleteAccountForm";
import { CanonicalLink, MailLink } from "./links";

export function DeleteAr() {
  return (
    <article className="copy copy-ar" lang="ar" dir="rtl">
      <h1>طلب حذف حساب {brand.displayNameAr}</h1>
      <p>
        يمكنك حذف الحساب من التطبيق مباشرة: الإعدادات، ثم الحساب، ثم حذف الحساب. استخدم هذا النموذج إذا لم يعد التطبيق مثبتاً لديك أو إذا طلب منك المتجر رابطاً عاماً.
      </p>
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
        حذف الحساب لا يلغي اشتراكاً نشطاً في App Store أو Google Play. ألغِ التجديد من إعدادات اشتراكات Apple أو من مدفوعات واشتراكات Google Play. وإلا فقد تستمر الرسوم.
      </p>
      <p>
        هذا النموذج يسجّل طلباً للمراجعة. هو لا يحذف الحساب فوراً بمجرد معرفة البريد، حتى لا يستطيع شخص آخر مسح حساب لا يملكه. الحذف الفوري من داخل التطبيق يستخدم حسابك المسجّل دخوله.
      </p>
    </article>
  );
}

export function DeleteEn() {
  return (
    <article className="copy copy-en" lang="en" dir="ltr">
      <h1>Delete your {brand.displayNameEn} account</h1>
      <p>
        You can delete the account in the app: Settings, Account, Delete account. Use this form if the app is no longer installed, or when a store asks for a public deletion URL.
      </p>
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
        Deleting the account does not cancel an active App Store or Google Play subscription. Turn off renewal in Apple Subscriptions or in Google Play Payments and subscriptions. Otherwise charges can continue.
      </p>
      <p>
        This form records a request for review. It does not delete an account immediately just because someone knows the email, so another person cannot wipe an account they do not control. Immediate deletion inside the app uses the signed-in account.
      </p>
    </article>
  );
}

export function DeleteAccountBody() {
  return (
    <>
      <DeleteAr />
      <DeleteEn />
      <DeleteAccountForm />
      <p className="mail-line">
        <span className="ar-only">أو راسل</span>
        <span className="en-only">Or email</span>{" "}
        <MailLink />.
      </p>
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
