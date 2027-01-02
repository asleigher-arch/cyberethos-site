"use client";

import Link from "next/link";
import { useEffect, type ReactNode } from "react";
import { brand } from "../brand";
import { GOOGLE_PLAY_URL } from "../landing/config";
import "../landing/landing.css";
import "./pronunciation.css";

function applyArabicDocument() {
  document.documentElement.lang = "ar";
  document.documentElement.dir = "rtl";
}

function Ph({ children }: { children: ReactNode }) {
  return (
    <span className="kh-ph" lang="en" dir="ltr">
      {children}
    </span>
  );
}

function Ltr({ children }: { children: ReactNode }) {
  return (
    <span className="kh-ltr" lang="en" dir="ltr">
      {children}
    </span>
  );
}

export default function PronunciationGuide() {
  useEffect(() => {
    applyArabicDocument();
    document.title = "صعوبات نطق الإنجليزية للمتحدثين بالعربية | خوش حچي";
    return () => {
      document.documentElement.lang = "en";
      document.documentElement.dir = "ltr";
    };
  }, []);

  return (
    <div className="kh-landing kh-guide" lang="ar" dir="rtl">
      <a className="kh-skip" href="#main">
        تخطَّ إلى المحتوى
      </a>

      <header className="kh-header">
        <div className="kh-wrap kh-header-row">
          <Link className="kh-brand" href="/khoshhachi" aria-label="خوش حچي، الصفحة الرئيسية">
            <span className="kh-brand-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32">
                <rect width="32" height="32" rx="9" fill="#0F2433" />
                <path
                  d="M8 11.2c0-1.3 1-2.4 2.4-2.4h11.2c1.3 0 2.4 1.1 2.4 2.4v6.2c0 1.3-1.1 2.4-2.4 2.4h-5.1L12 23.2v-3.4h-1.6C9 19.8 8 18.7 8 17.4v-6.2z"
                  fill="#E8A828"
                />
              </svg>
            </span>
            <span className="kh-brand-name">{brand.displayNameAr}</span>
          </Link>
          <Link className="kh-guide-back" href="/khoshhachi">
            العودة للصفحة الرئيسية
          </Link>
        </div>
      </header>

      <main id="main">
        <section className="kh-hero">
          <div className="kh-wrap">
            <div className="kh-guide-hero">
              <p className="kh-badge">دليل تعليمي للكبار 18+</p>
              <h1>
                <span className="kh-h1-lead">صعوبات نطق الإنجليزية</span>
                <span className="kh-h1-accent">عند المتحدثين بالعربية</span>
              </h1>
              <p className="kh-sub">
                كثير من المتعلمين في العراق والخليج يقرأون الإنجليزية زين، وبعدين يوقفون عند الكلام.
                السبب غالباً مو ضعف المفردات. أصوات مثل <Ph>/p/</Ph> و <Ph>/v/</Ph>، وتجميع الصوامت
                في أول الكلمة، ما تشتغل بنفس طريقة العربية. هذا الدليل يشرح ثلاث صعوبات شائعة،
                ويعطيك جملاً قصيرة تتدرّب عليها بصوتك.
              </p>
              <p className="kh-guide-updated">آخر تحديث: 2 يناير 2027</p>
            </div>
          </div>
        </section>

        <section className="kh-section" id="why">
          <div className="kh-wrap kh-guide-measure">
            <p className="kh-kicker">ليش يصير هذا؟</p>
            <h2>العربية والإنجليزية ما يقسّمون الأصوات بنفس الطريقة</h2>
            <p>
              العربية الفصحى فيها <Ph>/b/</Ph> وما فيها صوت <Ph>/p/</Ph> كوحدة مستقلة تفرّق المعنى.
              وفيها <Ph>/f/</Ph>، وصوت <Ph>/v/</Ph> يظهر عند بعض المتحدثين في كلمات دخيلة مثل فيديو،
              لكنه مو حرفاً أصلياً يفرّق بين كلمتين مثل very و ferry. لذلك الأذن والفم يرجعون للصوت
              الأقرب: <Ph>/p/</Ph> تصير <Ph>/b/</Ph>، و <Ph>/v/</Ph> تصير <Ph>/f/</Ph>.
            </p>
            <p>
              دراسة منشورة في Language Teaching Research سنة 2022 حلّلت تسجيلات لمتعلمين عرب
              متقدمين، ووجدت أن استبدال <Ph>/p/</Ph> بـ <Ph>/b/</Ph> تكرر بوضوح، وأن <Ph>/v/</Ph> في
              عيّنتهم نُطقت <Ph>/f/</Ph>. المصدر:{" "}
              <a
                href="https://journals.sagepub.com/doi/full/10.1177/1362168820931888"
                target="_blank"
                rel="noopener noreferrer"
              >
                Rehman وآخرون، 2022
              </a>
              . هذا وصف لنمط معروف، مو حكماً على كل متعلم.
            </p>
            <p>
              وفي بناء المقطع، العربية تبدأ المقطع عادة بصامت واحد ثم حركة. الإنجليزية تسمح بصامتين
              أو ثلاثة في أول الكلمة، مثل street و spring. المتعلم قد يدخل حركة قصيرة حتى يصير النطق
              أقرب لنظام العربية: sitreet أو sipring. دراسة في مجلة Languages سنة 2024 بيّنت أن
              الصوامت في أول الكلمة أصعب على متعلمي الإنجليزية العرب من الصوامت في آخرها، وأن إدخال
              حركة زائدة أسلوب شائع لكسر هذا التجميع. المصدر:{" "}
              <a
                href="https://www.mdpi.com/2226-471X/9/12/356"
                target="_blank"
                rel="noopener noreferrer"
              >
                Languages، 2024
              </a>
              .
            </p>
          </div>
        </section>

        <section className="kh-section kh-section-mint" id="pb">
          <div className="kh-wrap kh-guide-measure">
            <p className="kh-kicker">الصعوبة الأولى</p>
            <h2>
              <Ph>/p/</Ph> مقابل <Ph>/b/</Ph>: park مو bark
            </h2>
            <p>
              إذا قلت park وطلع الصوت مثل bark، فالمستمع الإنجليزي قد يفهم كلمة ثانية. الفرق مو في
              شكل الشفتين فقط. <Ph>/b/</Ph> فيها اهتزاز في الحلق. <Ph>/p/</Ph> هواء خفيف يطلع من
              الشفتين بلا اهتزاز. قرّب كفّك من فمك: مع <Ph>/p/</Ph> تحس بهبّة هواء، ومع <Ph>/b/</Ph>{" "}
              الهبّة أضعف والاهتزاز أوضح.
            </p>
            <p>
              في التطبيق، نصيحة اللهجة العراقية تقول: فرّق <Ph>/p/</Ph> عن <Ph>/b/</Ph> بهواء خفيف.
              ونصيحة اللهجة الخليجية تقول: راقب <Ph>/p/</Ph> حتى لا يصير <Ph>/b/</Ph>. الشرح داخل خوش
              حچي يبقى بالعربية الفصحى، والملاحظة تتبع خلفيتك اللهجية.
            </p>
            <div className="kh-guide-pairs" dir="ltr" lang="en">
              <p>
                <strong>park</strong> / <strong>bark</strong>
              </p>
              <p>
                <strong>pen</strong> / <strong>Ben</strong>
              </p>
              <p>
                <strong>pig</strong> / <strong>big</strong>
              </p>
              <p>
                <strong>cap</strong> / <strong>cab</strong>
              </p>
            </div>
            <h3>تمرين قصير</h3>
            <ol className="kh-guide-practice">
              <li>
                قل الكلمتين ورا بعض: <Ltr>park, bark, park, bark</Ltr>.
              </li>
              <li>
                بعدين الجملة كاملة:{" "}
                <Ltr>Please park the car near the public gate.</Ltr>
              </li>
              <li>
                سجّل نفسك بالموبايل، واسمع هل public و park طلع فيهن هواء <Ph>/p/</Ph>.
              </li>
            </ol>
          </div>
        </section>

        <section className="kh-section" id="vf">
          <div className="kh-wrap kh-guide-measure">
            <p className="kh-kicker">الصعوبة الثانية</p>
            <h2>
              <Ph>/v/</Ph> مقابل <Ph>/f/</Ph>: very مو ferry
            </h2>
            <p>
              <Ph>/f/</Ph> و <Ph>/v/</Ph> يطلعون من نفس المكان تقريباً: الأسنان العليا على الشفة
              السفلى. الفرق أن <Ph>/f/</Ph> هواء بلا اهتزاز، مثل حرف الفاء. <Ph>/v/</Ph> نفس الوضع مع
              اهتزاز، أقرب لصوت تشوفه في كلمات مثل فيديو عند بعض اللهجات، لكنه في الإنجليزية يفرّق
              المعنى.
            </p>
            <p>
              ضع إصبعين على حلقك. مع very المفروض تحس باهتزاز من أول الصوت. مع ferry الاهتزاز يتأخر
              للحركة. إذا very طلعت ferry، المستمع يسمع كلمة ثانية.
            </p>
            <div className="kh-guide-pairs" dir="ltr" lang="en">
              <p>
                <strong>very</strong> / <strong>ferry</strong>
              </p>
              <p>
                <strong>van</strong> / <strong>fan</strong>
              </p>
              <p>
                <strong>vest</strong> / <strong>fest</strong>
              </p>
              <p>
                <strong>live</strong> / <strong>life</strong>
              </p>
            </div>
            <h3>تمرين قصير</h3>
            <ol className="kh-guide-practice">
              <li>
                قل: <Ltr>very, ferry, very, ferry</Ltr> مع الإصبع على الحلق.
              </li>
              <li>
                بعدين:{" "}
                <Ltr>I have a very important visa appointment on Friday.</Ltr>
              </li>
              <li>
                انتبه لكلمات have و very و visa: كلها تحتاج <Ph>/v/</Ph> مهتز.
              </li>
            </ol>
          </div>
        </section>

        <section className="kh-section kh-section-mint" id="clusters">
          <div className="kh-wrap kh-guide-measure">
            <p className="kh-kicker">الصعوبة الثالثة</p>
            <h2>الصوامت المتجاورة: street مو sitreet</h2>
            <p>
              في street تجي ثلاثة أصوات ورا بعض قبل الحركة: <Ph>/s/</Ph> ثم <Ph>/t/</Ph> ثم{" "}
              <Ph>/r/</Ph>. إذا دخلت حركة قصيرة في الأول، الكلمة تطول وتصير sitreet. المستمع غالباً
              يفهمك، بس الإيقاع يبان أجنبي، وبعض الكلمات تقترب من كلمة ثانية.
            </p>
            <p>
              الطريقة العملية: ابدأ بـ <Ph>/s/</Ph> وحدها، بعدين ألصق <Ph>/t/</Ph> و <Ph>/r/</Ph>{" "}
              بدون «إ» أو «أ» بينهم. في آخر الكلمة نفس الفكرة: next و asked و months تحتاج الصوامت
              تلحق بعض، مو next-uh أو ask-ed كمقطعين زايدين إلا إذا كان الفعل الماضي يحتاج{" "}
              <Ph>/ɪd/</Ph> فعلاً مثل wanted.
            </p>
            <div className="kh-guide-pairs" dir="ltr" lang="en">
              <p>
                <strong>street</strong>
              </p>
              <p>
                <strong>spring</strong>
              </p>
              <p>
                <strong>please</strong>
              </p>
              <p>
                <strong>asked</strong>
              </p>
              <p>
                <strong>next</strong>
              </p>
              <p>
                <strong>world</strong>
              </p>
            </div>
            <h3>تمرين قصير</h3>
            <ol className="kh-guide-practice">
              <li>
                قل ببطء: <Ltr>s, t, r, street</Ltr> بدون حركة بين الصوامت.
              </li>
              <li>
                بعدين: <Ltr>The next street is straight ahead.</Ltr>
              </li>
              <li>
                راقب asked: الصوت الأخير <Ph>/t/</Ph> بعد <Ph>/k/</Ph>، مو ask-id إلا إذا كنت تقصد
                مقطعاً زائداً.
              </li>
            </ol>
          </div>
        </section>

        <section className="kh-section" id="khoshhachi">
          <div className="kh-wrap kh-guide-measure">
            <p className="kh-kicker">كيف يساعد خوش حچي</p>
            <h2>تدريب كلام موجّه، مع شرح عربي ودرجة للنطق</h2>
            <p>
              خوش حچي معلّم محادثة إنجليزي للكبار 18+. الميزات التالية موجودة في التطبيق وفي صفحة
              الهبوط، وما نزيد عليها ادعاءات غير موثّقة:
            </p>
            <ul className="kh-guide-features">
              <li>
                تدريب تحدث موجّه بالذكاء الاصطناعي: الدرس يطلب منك تسمع الجملة وتقولها بصوتك، والمدرب
                يرد.
              </li>
              <li>
                شرح وملاحظات بالعربية. الواجهة عربية، والجمل الإنجليزية تبقى من اليسار لليمين.
              </li>
              <li>
                تقييم نطق بعد المحاولة: درجة عامة، ودرجة للكلمة، مع الطلاقة والدقة والاكتمال والإيقاع.
                إذا ظهرت نقطة ضعف، التطبيق يعرض نصيحة عربية مثل التفريق بين park و bark، أو very و
                ferry، أو نطق street بلا حركة زائدة.
              </li>
              <li>
                اختيار اللهجة: عراقي، خليجي، شامي، مصري، فصحى، أو عربية أخرى. الملاحظات تتكيّف مع
                الخلفية اللهجية، والشرح يبقى بالفصحى.
              </li>
            </ul>
            <p>
              نسخة أندرويد متاحة الآن على Google Play. قريبًا على آيفون. المدرب ذكاء اصطناعي، وقد
              يخطئ أحياناً. الدرجة أداة تدريب، مو شهادة مستوى.
            </p>
            <p className="kh-guide-cta">
              <a href={GOOGLE_PLAY_URL} target="_blank" rel="noopener noreferrer">
                حمّل خوش حچي من Google Play
              </a>
            </p>
          </div>
        </section>

        <section className="kh-section kh-section-mint" id="competitors">
          <div className="kh-wrap kh-guide-measure">
            <p className="kh-kicker">مصادر عن تطبيقات أخرى</p>
            <h2>ماذا تنشر بعض المواقع للمتعلم العربي؟</h2>
            <p>
              بعض الشركات تنشر صفحات مقارنة موجّهة للمتحدثين بالعربية. نذكر هنا ما تقوله تلك الصفحات
              نفسها، مع الرابط وتاريخ الاطلاع. هذا مو ترتيب من خوش حچي، ومو تقييماً لجودة تلك
              التطبيقات.
            </p>
            <ul className="kh-guide-sources">
              <li>
                SpeakShark تنشر صفحة بعنوان Best English Speaking App in Saudi Arabia (2026). الصفحة
                تذكر أن متعلمي العربية يواجهون خلط <Ph>/p/</Ph> و <Ph>/b/</Ph>، و <Ph>/v/</Ph> و{" "}
                <Ph>/f/</Ph>، وصعوبات الصوامت المتجاورة، وتعرض جدولاً من سبعة تطبيقات وتضع SpeakShark
                في المرتبة الأولى حسب تقييمها هي. اطّلعنا عليها في 2 يناير 2027:{" "}
                <a
                  href="https://speakshark.com/best-english-speaking-app-in-saudi-arabia"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Ltr>speakshark.com/best-english-speaking-app-in-saudi-arabia</Ltr>
                </a>
                . صفحة مشابهة للكويت موجودة على{" "}
                <a
                  href="https://speakshark.com/best-english-speaking-app-in-kuwait"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Ltr>speakshark.com/best-english-speaking-app-in-kuwait</Ltr>
                </a>
                .
              </li>
              <li>
                صفحة الأسئلة الشائعة في SpeakShark، بتاريخ الاطلاع 2 يناير 2027، تصف المنصة بأنها
                تدريب كلام إنجليزي بالذكاء الاصطناعي داخل المتصفح، مع تقييم نطق، وواجهة عربية ضمن لغات
                الواجهة، وخطة مجانية بثلاث جلسات يومياً، وخطة Pro بسعر 10 دولارات شهرياً أو 69 دولاراً
                سنوياً حسب نص الصفحة:{" "}
                <a href="https://speakshark.com/faq" target="_blank" rel="noopener noreferrer">
                  <Ltr>speakshark.com/faq</Ltr>
                </a>
                .
              </li>
              <li>
                موقع ELSA Speak الرسمي، بتاريخ الاطلاع 2 يناير 2027، يصف ELSA بأنه مدرّب كلام إنجليزي
                بالذكاء الاصطناعي، مع ملاحظات فورية على النطق والطلاقة، ومدرّب ثنائي اللغة، وخيارات
                لكنة منها الأمريكية والبريطانية:{" "}
                <a href="https://elsaspeak.com/en/home-2/" target="_blank" rel="noopener noreferrer">
                  <Ltr>elsaspeak.com</Ltr>
                </a>
                .
              </li>
              <li>
                موقع Cambly، بتاريخ الاطلاع 2 يناير 2027، يصف الخدمة بأنها محادثات مع مدرّسين عبر
                الإنترنت، في أي وقت، مع تسجيلات الدروس وملاحظات المدرّس في الخطط المعروضة:{" "}
                <a href="https://www.cambly.com/english" target="_blank" rel="noopener noreferrer">
                  <Ltr>cambly.com/english</Ltr>
                </a>
                .
              </li>
            </ul>
            <p>
              الأسعار والخطط تتغير. راجع صفحة كل خدمة قبل الاشتراك. خوش حچي لا يعتمد ترتيب SpeakShark
              ولا يعيد نشر درجات المتاجر أو شهادات المستخدمين.
            </p>
          </div>
        </section>
      </main>

      <footer className="kh-footer">
        <div className="kh-wrap kh-footer-row">
          <div>
            <p className="kh-footer-brand">{brand.companyName}</p>
            <p>خوش حچي تطبيق من Cyber Ethos LLC.</p>
            <p>
              الدعم:{" "}
              <a href={`mailto:${brand.email}`} dir="ltr">
                {brand.email}
              </a>
            </p>
          </div>
          <nav className="kh-footer-links" aria-label="روابط">
            <Link href="/khoshhachi">الصفحة الرئيسية</Link>
            <Link href="/khoshhachi/privacy">سياسة الخصوصية</Link>
            <Link href="/khoshhachi/terms">الشروط</Link>
            <Link href="/khoshhachi/support">الدعم</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
