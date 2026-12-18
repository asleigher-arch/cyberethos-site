import { brand } from "./brand";
import { ArabicEffectiveDate, CanonicalLink, FactTable, MailLink } from "./links";

const deletePath = "/khoshhachi/delete-account";

export function PrivacyAr() {
  return (
    <article className="copy copy-ar" lang="ar" dir="rtl">
      <h1>سياسة خصوصية {brand.displayNameAr}</h1>
      <p>
        تاريخ السريان: <ArabicEffectiveDate />. الناشر {brand.companyName}، وهي شركة ذات مسؤولية محدودة في كاليفورنيا.
      </p>
      <p dir="ltr" className="latin-fact">
        {`${brand.companyName}, a California LLC, ${brand.address}, United States.`}
      </p>
      <p>للتواصل:</p>
      <p dir="ltr" className="latin-fact">
        <MailLink />
      </p>
      <p>
        توضح هذه السياسة ما نجمعه، ولماذا، ومع من نشاركه، وكيف تحذفه. النسخة العربية في هذه الصفحة ترجمة مرافقة للنسخة الإنجليزية، لصالح {brand.companyName}، وهي شركة ذات مسؤولية محدودة في كاليفورنيا. إذا تعارضت النسختان فالنسخة الإنجليزية هي التي تسري.
      </p>
      <h2>1. من يستخدم التطبيق</h2>
      <p>
        التطبيق للأشخاص الذين يبلغون {brand.minimumAge} عاماً على الأقل. حد الأهلية المعتمد هو 18+ لأن Gemini Live هو محرك المحادثة، وشروطه لا تناسب من هم دون 18. لا ننشئ حساباً لمن هم دون 18، ولا نجمع بياناتهم عن علم. إذا ظننت أن شخصاً دون 18 أنشأ حساباً فراسلنا وسنحذفه.
      </p>
      <h2>2. ما نجمعه</h2>
      <ul>
        <li>بيانات الحساب: البريد، الاسم الظاهر، طريقة تسجيل الدخول، وسنة الميلاد لفحص العمر.</li>
        <li>الصوت والكلام: تسجيل ما تقوله في الدروس ومشاهد التمثيل، ونص ذلك التسجيل، ودرجات النطق.</li>
        <li>بيانات التعلم: الدروس المكتملة، وسجل المشاهد، والدرجات، والتتابع، والمستوى، والإعدادات.</li>
        <li>بيانات الشراء: حالة الاشتراك والخطة وتواريخ التجربة. الدفع عبر Apple أو Google. لا نرى رقم البطاقة ولا نخزنه.</li>
        <li>بيانات الجهاز والتشخيص: طراز الجهاز، وإصدار النظام، وإصدار التطبيق، واللغة، وسجلات الأعطال، وأحداث استخدام أساسية.</li>
      </ul>
      <p>لا نجمع الموقع الدقيق، ولا جهات الاتصال، ولا الصور، ولا السجلات الصحية. لا نعرض إعلانات ولا نبيع بياناتك.</p>
      <h2>3. كيف نستخدمها</h2>
      <p>
        لتشغيل المعلم: تفريغ الكلام، وتوليد الردود، وتقييم النطق، وحفظ التقدم. ولإدارة الاشتراك والتجربة المجانية. ولإبقاء التطبيق آمناً: رصد الإساءة، وتصفية المخرجات الضارة، ومراجعة ما تبلغ عنه. ولإصلاح الأعطال وتحسين الدروس ببيانات مجمعة أو منزوعة الهوية حيث أمكن. وللتواصل بشأن حسابك أو التغييرات المهمة. رسائل التسويق فقط بعد موافقتك.
      </p>
      <h2>4. معالجة الصوت لدى مزودين خارجيين</h2>
      <p>
        لكي يعمل التطبيق نرسل تسجيلات الصوت والنصوص وسياق الدرس إلى خدمات ذكاء اصطناعي خارجية. نطلب إذنك الصريح قبل أول مرة يحدث ذلك، على شاشة تسمي هؤلاء المزودين، ويمكنك سحب الإذن من الإعدادات فتتوقف ميزات التحدث. هذا يتبع إرشاد Apple <bdi dir="ltr">5.1.2(i)</bdi>.
      </p>
      <FactTable
        caption="الجهات التي تستلم البيانات"
        columns={["الجهة", "ما تستلمه", "الغرض"]}
        rows={[
          [
            "مزود المحادثة: Google Gemini API، أو بديل نذكره في تحديث لهذه السياسة",
            "صوت و/أو نص، وسياق الدرس",
            "فهم الكلام وردود المعلم",
          ],
          [
            "مزود النطق: Microsoft Azure AI Speech",
            "الصوت والنص المرجعي",
            "تحويل الكلام إلى نص، وتقييم النطق، وتحويل النص إلى كلام",
          ],
          [
            "RevenueCat",
            "معرّف مستخدم مجهول وإيصالات الشراء",
            "حالة الاشتراك",
          ],
          ["Apple / Google", "معلومات الشراء", "الفوترة"],
          [
            "مزود الاستضافة الذي نخزّن لديه الحساب",
            "بيانات الحساب والتعلم",
            "تخزين الحساب",
          ],
          ["مزود تقارير الأعطال", "بيانات تشخيص", "تقارير الأعطال"],
        ]}
      />
      <p>
        لا نستخدم طبقات مجانية تسمح للمزود بتدريب نماذجه على محتواك أو بمراجعة بشرية لمدخلات الصوت الحقيقية.
      </p>
      <h2>5. مدة الاحتفاظ</h2>
      <ul>
        <li>الصوت الخام: يُحذف خلال 30 يوماً بعد المعالجة، إلا إذا اخترت حفظ التسجيلات.</li>
        <li>النصوص والدرجات والتقدم: تبقى ما دام الحساب نشطاً.</li>
        <li>بعد حذف الحساب: تُزال من أنظمتنا خلال 30 يوماً، باستثناء ما يوجب القانون إبقاؤه، مثل سجلات ضريبية للمشتريات. تنتهي النسخ الاحتياطية خلال 90 يوماً.</li>
      </ul>
      <h2>6. حذف الحساب</h2>
      <p>
        يمكنك الحذف من داخل التطبيق: الإعدادات، ثم الحساب، ثم حذف الحساب. ويمكنك طلب الحذف من الويب على <CanonicalLink path={deletePath} /> أو بالبريد. حذف الحساب لا يلغي اشتراك Apple أو Google. ألغِه من إعدادات المتجر أولاً.
      </p>
      <h2>7. حقوقك</h2>
      <p>
        بحسب مكان إقامتك قد يكون لك حق الوصول إلى بياناتك أو تصحيحها أو حذفها أو تصديرها، والاعتراض على بعض المعالجة أو تقييدها. للمقيمين في كاليفورنيا حقوق بموجب CCPA/CPRA. لا نبيع المعلومات الشخصية ولا نشاركها لإعلان سلوكي عبر السياقات. للطلب راسلنا، ونرد خلال 30 يوماً.
      </p>
      <h2>8. النقل الدولي</h2>
      <p>
        مقرنا الولايات المتحدة، وقد يعالج مزودونا البيانات هناك أو في بلدان أخرى. باستخدام التطبيق من العراق أو الأردن أو الكويت أو السعودية أو غيرها تُنقل بياناتك وتُعالج في تلك البلدان بالضمانات الموضحة هنا. قد تضيف أنظمة حماية البيانات في السعودية والأردن متطلبات إضافية.
      </p>
      <h2>9. الأمان</h2>
      <p>
        البيانات مشفرة أثناء النقل (TLS)، والوصول مقصور على من يحتاجه العمل. لا يوجد نظام آمن تماماً. إذا أثّر خرق عليك فسنبلغك كما يوجب القانون.
      </p>
      <h2>10. التغييرات</h2>
      <p>ننشر التحديثات هنا، ونخبرك داخل التطبيق إذا كان التغيير مهماً.</p>
      <h2>11. التواصل</h2>
      <p dir="ltr" className="latin-fact">
        {`${brand.companyName}, `}
        <MailLink />
        {`, ${brand.address}, USA.`}
      </p>
      <footer>
        <p>
          <CanonicalLink path="/khoshhachi/terms" />
        </p>
        <p>
          <CanonicalLink path="/khoshhachi/privacy" />
        </p>
      </footer>
    </article>
  );
}

export function PrivacyEn() {
  return (
    <article className="copy copy-en" lang="en" dir="ltr">
      <h1>{brand.displayNameEn} Privacy Policy</h1>
      <p>
        Effective date: {brand.effectiveDateEn}. Published by {brand.companyName}, a California LLC, {brand.address}, United States. Contact: <MailLink />.
      </p>
      <p>
        This policy explains what we collect, why, who we share it with, and how you can delete it. The Arabic version on this page is a translation provided alongside this English version for {brand.companyName}, a California LLC. If the English and Arabic versions conflict, the English version controls.
      </p>
      <h2>1. Who can use the app</h2>
      <p>
        The app is for people aged {brand.minimumAge} and older. The confirmed eligibility age is 18+ because Gemini Live is the conversation engine, and its terms do not fit people under 18. We do not knowingly create an account for anyone under 18 or collect their data. If you believe someone under 18 has created an account, email us and we will delete it.
      </p>
      <h2>2. What we collect</h2>
      <ul>
        <li>Account data: email address, display name, sign-in method, and birth year for the age check.</li>
        <li>Voice and speech data: audio of what you say during lessons and roleplays, the transcript, and pronunciation scores.</li>
        <li>Learning data: lessons completed, roleplay history, scores, streaks, level, and settings.</li>
        <li>Purchase data: subscription status, plan, and trial dates. Payments are handled by Apple or Google. We never see or store your card number.</li>
        <li>Device and diagnostic data: device model, OS version, app version, language, crash logs, and basic usage events.</li>
      </ul>
      <p>We do not collect precise location, contacts, photos, or health records. We do not show ads and we do not sell your data.</p>
      <h2>3. How we use it</h2>
      <p>
        To run the tutor: transcribe your speech, generate replies, score pronunciation, and save progress. To manage your subscription and free trial. To keep the app safe: detect abuse, filter harmful AI output, and review content you report. To fix bugs and improve lessons, using aggregated or de-identified data where possible. To contact you about your account or important changes. Marketing emails only with your opt-in.
      </p>
      <h2>4. Voice processing by third-party AI providers</h2>
      <p>
        To work, the app sends your voice recordings, transcripts, and lesson context to outside AI services. We ask for your explicit permission before the first time this happens, on a screen that names these providers, and you can withdraw permission in Settings. Speaking features stop without it. This follows Apple App Review Guideline 5.1.2(i).
      </p>
      <FactTable
        caption="Providers that receive data"
        columns={["Provider", "What it receives", "Purpose"]}
        rows={[
          [
            "Conversation provider: Google Gemini API, or a replacement named in an update to this policy",
            "Audio and/or transcript, lesson context",
            "Speech understanding and tutor replies",
          ],
          [
            "Speech provider: Microsoft Azure AI Speech",
            "Audio and reference text",
            "Speech to text, pronunciation scoring, text to speech",
          ],
          [
            "RevenueCat",
            "Anonymous app user id and purchase receipts",
            "Subscription status",
          ],
          ["Apple / Google", "Purchase information", "Billing"],
          [
            "Hosting provider that stores your account",
            "Account and learning data",
            "Storing your account",
          ],
          ["Crash-reporting provider", "Diagnostics", "Crash reports"],
        ]}
      />
      <p>
        We only use paid or enterprise API tiers whose terms do not let the provider train its models on your content. Free tiers that allow provider use or human review of inputs must not be used with real user audio.
      </p>
      <h2>5. How long we keep it</h2>
      <ul>
        <li>Raw voice audio: deleted within 30 days after processing unless you choose to save recordings.</li>
        <li>Transcripts, scores, and progress: kept while your account is active.</li>
        <li>After account deletion: removed from our systems within 30 days, except what we must keep by law (for example tax records of purchases). Backups expire within 90 days.</li>
      </ul>
      <h2>6. Deleting your account</h2>
      <p>
        You can delete your account inside the app: Settings, then Account, then Delete account. You can also request deletion on the web at <CanonicalLink path={deletePath} /> or by email. Deleting your account does not cancel an Apple or Google subscription. Cancel that in the store settings first.
      </p>
      <h2>7. Your rights</h2>
      <p>
        Depending on where you live, you may have the right to access, correct, delete, or export your data, and to object to or limit certain processing. California residents have rights under the CCPA/CPRA. We do not sell or share personal information for cross-context behavioral advertising. Email us to use a right. We will answer within 30 days.
      </p>
      <h2>8. International transfers</h2>
      <p>
        We are based in the United States and our providers may process data in the US or other countries. By using the app from Iraq, Jordan, Kuwait, Saudi Arabia, or elsewhere, your data will be transferred to and processed in those countries with the safeguards described here. Saudi PDPL and Jordan&apos;s personal data law may add requirements.
      </p>
      <h2>9. Security</h2>
      <p>
        Data is encrypted in transit (TLS) and access is limited to people who need it. No system is perfectly secure. If a breach affects you, we will notify you as the law requires.
      </p>
      <h2>10. Changes</h2>
      <p>We will post updates here and tell you in the app if the changes are significant.</p>
      <h2>11. Contact</h2>
      <p>
        {brand.companyName}, <MailLink />, {brand.address}, USA.
      </p>
      <footer>
        <p>
          <CanonicalLink path="/khoshhachi/terms" />
        </p>
        <p>
          <CanonicalLink path="/khoshhachi/privacy" />
        </p>
      </footer>
    </article>
  );
}
