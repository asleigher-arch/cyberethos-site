import { brand } from "./brand";
import { ArabicEffectiveDate, CanonicalLink, MailLink } from "./links";

export function TermsAr() {
  return (
    <article className="copy copy-ar" lang="ar" dir="rtl">
      <h1>شروط استخدام {brand.displayNameAr}</h1>
      <p>
        تاريخ السريان: <ArabicEffectiveDate />. هذه الشروط اتفاق بينك وبين {brand.companyName}، وهي شركة ذات مسؤولية محدودة في كاليفورنيا.
      </p>
      <p dir="ltr" className="latin-fact">
        {`${brand.companyName}, a California LLC, ${brand.address}, USA, `}
        <MailLink />
      </p>
      <p>
        بتأكيد أن عمرك {brand.minimumAge} عاماً أو أكثر وباستخدام التطبيق فأنت توافق عليها. إذا لم توافق فلا تستخدم التطبيق. النسخة العربية في هذه الصفحة ترجمة مرافقة للنسخة الإنجليزية، لصالح {brand.companyName}، وهي شركة ذات مسؤولية محدودة في كاليفورنيا. إذا تعارضت النسختان فالنسخة الإنجليزية هي التي تسري.
      </p>
      <h2>1. العمر</h2>
      <p>
        يجب أن يكون عمرك {brand.minimumAge} عاماً على الأقل. حد الأهلية المعتمد هو 18+. التطبيق غير متاح لمن هم دون 18.
      </p>
      <h2>2. ما هو التطبيق</h2>
      <p>
        التطبيق لتدريب التحدث بالإنجليزية مع معلم ذكاء اصطناعي ودروس يومية وملاحظات نطق. المعلم ذكاء اصطناعي وليس معلماً بشرياً. قد تكون إجاباته خاطئة أو ناقصة أو غير طبيعية. التطبيق لممارسة اللغة فقط. مشاهد الصحة والبنك والهجرة والسكن والعمل محادثات تدريبية وليست نصيحة طبية أو قانونية أو هجرية أو مالية. لا نعد بدرجة اختبار أو وظيفة أو تأشيرة. لا يوجد محتوى بين المستخدمين ولا دردشة صوتية مفتوحة. لكل رد من الذكاء الاصطناعي زر إبلاغ.
      </p>
      <h2>3. حسابك</h2>
      <p>
        لا يوجد تسجيل دخول ولا بريد ولا كلمة مرور. بعد تأكيد أن عمرك {brand.minimumAge} عاماً أو أكثر يولّد التطبيق معرّفاً مجهولاً على جهازك. أنت مسؤول عن النشاط من هذا الجهاز. أكّد عمرك بصدق.
      </p>
      <h2>4. الاشتراك والتجربة المجانية</h2>
      <ul>
        <li>
          يقدّم التطبيق اشتراكاً يتجدد تلقائياً: شهرياً وسنوياً. السعر يظهر بعملتك المحلية في المتجر قبل الشراء وقد يشمل الضريبة. يعرض التطبيق أسعاراً للمراجعة في <bdi dir="ltr">IQ</bdi> و<bdi dir="ltr">JO</bdi> و<bdi dir="ltr">KW</bdi> و<bdi dir="ltr">SA</bdi> و<bdi dir="ltr">US</bdi> إلى أن تعيد ورقة المتجر السعر النهائي. سعر المراجعة في الولايات المتحدة 9.99 دولاراً شهرياً و59.99 دولاراً سنوياً.
        </li>
        <li>
          التجربة المجانية: المشتركون الجدد المؤهلون يحصلون على تجربة لمدة {brand.trialDays} أيام. أهلية التجربة يقررها Apple أو Google، وتجربة واحدة للشخص أو للحساب.
        </li>
        <li>الفوترة: تُحصَّل من حساب Apple أو Google Play عند تأكيد الشراء أو عند انتهاء التجربة.</li>
        <li>
          التجديد التلقائي: يتجدد الاشتراك للمدة نفسها وبالسعر نفسه ما لم يُوقف التجديد. على أجهزة Apple ألغِ قبل 24 ساعة على الأقل من نهاية التجربة أو الفترة الحالية في اشتراكات حساب Apple. على Google Play ألغِ قبل تاريخ التجديد الظاهر في اشتراكات Google Play.
        </li>
        <li>
          الإلغاء: من إعدادات حساب App Store (على iPhone: الإعدادات، ثم اسمك، ثم الاشتراكات) أو من Google Play (المدفوعات والاشتراكات، ثم الاشتراكات). الإلغاء يوقف التجديدات القادمة وتبقى الفائدة حتى نهاية الفترة المدفوعة. حذف التطبيق أو الحساب لا يلغي الاشتراك.
        </li>
        <li>
          الاسترداد: المشتريات تعالجها Apple أو Google وفق سياساتهما. اطلب الاسترداد منهما (Apple: <bdi dir="ltr">reportaproblem.apple.com</bdi>، وGoogle من خلال Google Play). لا نستطيع رد مشتريات المتجر مباشرة.
        </li>
        <li>تغيير السعر: نبلغك كما توجب Apple وGoogle والقانون قبل أن يسري تغيير السعر عليك.</li>
        <li>
          حدود الاستخدام: قد يشمل الاشتراك حداً يومياً عادلاً لدقائق الصوت بالذكاء الاصطناعي، ويظهر داخل التطبيق. الافتراضي {brand.dailyVoiceMinutes} دقيقة في اليوم.
        </li>
      </ul>
      <h2>5. الاستخدام المقبول</h2>
      <p>
        توافق على ألا تستخدم التطبيق لمضايقة أحد أو لإنشاء محتوى جنسي أو عنيف أو كراهية أو غير قانوني، وألا تحاول دفع الذكاء الاصطناعي لإنتاج محتوى ضار، وألا تشارك بيانات الآخرين الشخصية، وألا تعكس هندسة الخدمة أو تجمعها أو تثقل عليها، وألا تعيد بيع الوصول، وألا تستخدم التطبيق للقمار أو الرهان أو للتحايل على قيود الشبكة. قد نوقف الوصول المرتبط بالمعرّف المجهول إذا خالف ذلك. يمكنك الإبلاغ عن أي رد يبدو مسيئاً من زر الإبلاغ داخل التطبيق.
      </p>
      <h2>6. بيانات الصوت ومزودو الذكاء الاصطناعي</h2>
      <p>
        ميزات التحدث ترسل صوتك ونصوصك إلى مزودي ذكاء اصطناعي خارجيين بعد إذنك فقط. التفاصيل في سياسة الخصوصية: <CanonicalLink path="/khoshhachi/privacy" />.
      </p>
      <h2>7. المحتوى</h2>
      <p>
        الدروس والنص والصوت والتصميم ملك لـ {brand.companyName} أو مرخصيها. تحصل على ترخيص شخصي غير قابل للتحويل وقابل للإلغاء لاستخدامها داخل التطبيق. ما تقوله يبقى لك، وتمنحنا إذناً بمعالجته لتشغيل الخدمة كما تصف سياسة الخصوصية.
      </p>
      <h2>8. حذف الحساب</h2>
      <p>
        يمكنك حذف الحساب والبيانات في أي وقت من داخل التطبيق: تبويب تقدّمي، ثم أيقونة الترس، ثم حذف الحساب والبيانات، ثم أكّد. أو من <CanonicalLink path="/khoshhachi/delete-account" />. حذف البيانات لا يلغي اشتراك المتجر.
      </p>
      <h2>9. إخلاء المسؤولية</h2>
      <p>
        يُقدَّم التطبيق &quot;كما هو&quot; و&quot;حسب التوفر&quot;. بالقدر الذي يسمح به القانون نخلي مسؤوليتنا عن الضمانات الضمنية، بما فيها الملاءمة لغرض معين وصحة مخرجات الذكاء الاصطناعي.
      </p>
      <h2>10. حد المسؤولية</h2>
      <p>
        بالقدر الذي يسمح به القانون، لا تتحمل {brand.companyName} الأضرار غير المباشرة أو العرضية أو التبعية، ومسؤوليتنا الإجمالية محدودة بما دفعته لنا مقابل التطبيق خلال 12 شهراً قبل المطالبة. بعض الأماكن لا تسمح بهذه الحدود، فقد لا تنطبق عليك.
      </p>
      <h2>11. شروط خاصة بـ Apple</h2>
      <p>
        إذا نزّلت التطبيق من App Store فهذه الشروط بينك وبين {brand.companyName} وليست مع Apple. ليست على Apple التزامات دعم أو صيانة، وليست مسؤولة عن مطالبات تخص التطبيق. Apple وشركاتها التابعة مستفيدون من الغير من هذه الشروط ويجوز لهم إنفاذها ضدك.
      </p>
      <h2>12. التغييرات والإنهاء</h2>
      <p>
        قد نحدّث هذه الشروط ونخبرك داخل التطبيق بالتغييرات المهمة. يمكنك التوقف عن الاستخدام في أي وقت. قد ننهي الوصول عند المخالفات الجسيمة أو المتكررة.
      </p>
      <h2>13. القانون واجب التطبيق</h2>
      <p>
        تخضع هذه الشروط لقوانين ولاية كاليفورنيا في الولايات المتحدة، إلا حيث يمنحك قانون بلدك حماية لا يجوز التنازل عنها.
      </p>
      <h2>14. التواصل</h2>
      <p>
        <MailLink />
      </p>
      <footer>
        <p>
          <CanonicalLink path="/khoshhachi/privacy" />
        </p>
      </footer>
    </article>
  );
}

export function TermsEn() {
  return (
    <article className="copy copy-en" lang="en" dir="ltr">
      <h1>{brand.displayNameEn} Terms of Service</h1>
      <p>
        Effective date: {brand.effectiveDateEn}. These terms are an agreement between you and {brand.companyName}, a California LLC, {brand.address}, USA, <MailLink />. By confirming that you are {brand.minimumAge} or older and using the app you agree to them. If you do not agree, do not use the app. The Arabic version on this page is a translation provided alongside this English version for {brand.companyName}, a California LLC. If the English and Arabic versions conflict, the English version controls.
      </p>
      <h2>1. Age</h2>
      <p>
        You must be at least {brand.minimumAge} years old. The confirmed eligibility age is 18+. The app is not available to anyone under 18.
      </p>
      <h2>2. What the app is</h2>
      <p>
        The app is an English speaking practice app with an AI tutor, daily lessons, and pronunciation feedback. The tutor is artificial intelligence, not a human teacher. Its answers can be wrong, incomplete, or unnatural. The app is for language practice only. Roleplays about health, banking, immigration, housing, or work are practice conversations and are not medical, legal, immigration, or financial advice. We do not promise any test score, job, or visa outcome. There is no user-to-user content and no open voice chat. Each AI reply has a report button.
      </p>
      <h2>3. Your account</h2>
      <p>
        There is no sign-in, email address, or password. After you confirm that you are {brand.minimumAge} or older, the app generates an anonymous identifier on your device. You are responsible for activity from that device. Confirm your age truthfully.
      </p>
      <h2>4. Subscriptions and the free trial</h2>
      <ul>
        <li>
          The app offers auto-renewing monthly and yearly subscriptions. The price is shown in your local currency in the store before you buy and may include tax. The app shows review prices for IQ, JO, KW, SA, and US until the store sheet returns the final price. The United States review prices are $9.99 a month and $59.99 a year.
        </li>
        <li>
          Free trial: eligible new subscribers get a {brand.trialDays}-day free trial. Trial eligibility is decided by Apple or Google. One trial per person or account.
        </li>
        <li>Billing: payment is charged to your Apple Account or Google Play account at confirmation of purchase or when the trial ends.</li>
        <li>
          Auto-renewal: the subscription renews for the same period and price unless auto-renew is turned off. On Apple devices, cancel at least 24 hours before the trial or the current period ends in Apple Account Subscriptions. On Google Play, cancel before the renewal date shown in Play Subscriptions.
        </li>
        <li>
          Cancel: manage or cancel in your App Store account settings (iPhone: Settings, your name, Subscriptions) or in Google Play (Payments and subscriptions, Subscriptions). Cancelling stops future renewals. You keep access until the end of the paid period. Deleting the app or your account does not cancel the subscription.
        </li>
        <li>
          Refunds: purchases are processed by Apple or Google under their refund policies. Request refunds from them (Apple: reportaproblem.apple.com; Google: through Google Play). We cannot refund store purchases directly.
        </li>
        <li>Price changes: we will give notice as required by Apple, Google, and applicable law before a price change applies to you.</li>
        <li>
          Usage limits: subscriptions may include a fair daily limit on AI voice minutes, shown in the app. The default is {brand.dailyVoiceMinutes} minutes a day.
        </li>
      </ul>
      <h2>5. Acceptable use</h2>
      <p>
        You agree not to use the app to harass anyone or create sexual, violent, hateful, or illegal content; try to make the AI produce harmful content; share other people&apos;s personal data; reverse engineer, scrape, or overload the service; resell access; or use the app for gambling, betting, or getting around network restrictions. We may suspend access tied to the anonymous identifier if these rules are broken. You can report an AI reply that seems offensive with the in-app report button.
      </p>
      <h2>6. Voice data and AI providers</h2>
      <p>
        Speaking features send your voice and transcripts to third-party AI providers only after you give permission. How this works is in our Privacy Policy: <CanonicalLink path="/khoshhachi/privacy" />.
      </p>
      <h2>7. Content</h2>
      <p>
        Lessons, text, audio, and design in the app belong to {brand.companyName} or its licensors. You get a personal, non-transferable, revocable license to use them in the app. What you say stays yours. You give us permission to process it to run the service, as described in the Privacy Policy.
      </p>
      <h2>8. Account deletion</h2>
      <p>
        You can delete your account and data at any time in the app: open the Progress tab, tap the gear icon, tap Delete account and data, then confirm. You can also use <CanonicalLink path="/khoshhachi/delete-account" />. Deleting your data does not cancel a store subscription.
      </p>
      <h2>9. Disclaimers</h2>
      <p>
        The app is provided &quot;as is&quot; and &quot;as available&quot;. To the extent the law allows, we disclaim implied warranties, including fitness for a particular purpose and that AI output is accurate.
      </p>
      <h2>10. Limitation of liability</h2>
      <p>
        To the extent the law allows, {brand.companyName} is not liable for indirect, incidental, or consequential damages, and our total liability is limited to what you paid us for the app in the 12 months before the claim. Some places do not allow these limits, so they may not apply to you.
      </p>
      <h2>11. Apple-specific terms</h2>
      <p>
        If you downloaded the app from the App Store, these terms are between you and {brand.companyName}, not Apple. Apple has no obligation to provide support or maintenance and is not responsible for claims about the app. Apple and its subsidiaries are third-party beneficiaries of these terms and may enforce them against you.
      </p>
      <h2>12. Changes and termination</h2>
      <p>
        We may update these terms and will tell you in the app about significant changes. You may stop using the app at any time. We may end access for serious or repeated violations.
      </p>
      <h2>13. Governing law</h2>
      <p>
        These terms are governed by the laws of the State of California, USA, except where the law of your country gives you protections that cannot be waived.
      </p>
      <h2>14. Contact</h2>
      <p>
        <MailLink />
      </p>
      <footer>
        <p>
          <CanonicalLink path="/khoshhachi/privacy" />
        </p>
      </footer>
    </article>
  );
}
