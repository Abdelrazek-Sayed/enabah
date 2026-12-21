import { Eye, Flag } from 'lucide-react';
import { ASSETS } from '../data/amanaData';
import { Lang, PageRoute } from '../types';
import { SmartImage } from '../components/SmartImage';

interface AboutPageProps {
  lang: Lang;
  onNavigate: (route: PageRoute) => void;
}

export function AboutPage({ lang, onNavigate }: AboutPageProps) {
  const isAr = lang === 'ar';
  const isFr = lang === 'fr';

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-10">
      {/* Section 1: Overview & Execution Steps */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-10">
        <div className="lg:col-span-6 flex flex-col gap-5">
          <span className="text-xs font-bold text-light-secondary">
            {isAr
              ? '01. نبذة عن المشروع'
              : isFr
                ? '01. À propos du projet'
                : '01. About Enabah'}
          </span>
          <h1 className="font-headline text-3xl sm:text-4xl font-bold text-light-primary text-balance">
            {isAr
              ? 'إنابة: جسر شرعي وقانوني موثوق لأداء النسك عن المسلمين حول العالم'
              : isFr
                ? 'Enabah : Un pont juridique et Charia de confiance pour vos rites'
                : 'Enabah: A Trusted Legal & Sharia Bridge for Global Ritual Delegation'}
          </h1>
          <p className="text-sm sm:text-base text-light-on-surface-variant leading-relaxed">
            {isAr
              ? 'تأسست منصة إنابة في المملكة المتحدة (شركة مسجلة برقم 14892034) لتمكين المسلمين في كل مكان من أداء العمرة والأضاحي والعقائق والنذور والفدية والكفارات وحفر الآبار وإغاثة المحتاجين عبر عقد سَلَم واحد ملزم يُدفع ثمنه كاملاً عند التعاقد.'
              : 'Founded in the United Kingdom (Company No. 14892034), Enabah enables Muslims worldwide to delegate Umrah Badal, Udhiyah, Aqiqah, vows, Fidyah, Kaffarah, water wells, and emergency aid through a single binding Salam Contract.'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="p-4 rounded-lg bg-light-surface border border-light-outline-variant">
              <span className="text-xs font-bold text-light-primary block">
                {isAr
                  ? 'الخطوة 1: التوكيل والدفع'
                  : 'Step 1: Delegate & Pay'}
              </span>
              <p className="text-xs text-light-on-surface-variant mt-1 leading-relaxed">
                {isAr
                  ? 'اختيار النسك والبلد والدفع إلكترونياً مع صدور صك القبول فوراً.'
                  : 'Select your ritual and execution country, pay via Salam, and receive your Order Acceptance Deed immediately.'}
              </p>
            </div>
            <div className="p-4 rounded-lg bg-light-surface border border-light-outline-variant">
              <span className="text-xs font-bold text-light-primary block">
                {isAr
                  ? 'الخطوة 2: التنفيذ والتوثيق'
                  : 'Step 2: Execute & Verify'}
              </span>
              <p className="text-xs text-light-on-surface-variant mt-1 leading-relaxed">
                {isAr
                  ? 'شراء وذبح وتوزيع ميداني في الوقت الشرعي مع فيديو يحمل اسم العميل ورقم طلبه.'
                  : 'Vetted teams execute within the Sharia timeframe and record video proof displaying your name and Order ID.'}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          <div className="h-64 sm:h-72 rounded-xl overflow-hidden border border-light-outline-variant">
            <SmartImage
              src={ASSETS.heroMakkah}
              alt="Umrah performance in Makkah"
              className="w-full h-full object-cover"
              fallbackIcon="landmark"
            />
          </div>
          <div className="h-64 sm:h-72 rounded-xl overflow-hidden border border-light-outline-variant">
            <SmartImage
              src={ASSETS.waterWell}
              alt="Verified field water well documentation"
              className="w-full h-full object-cover"
              fallbackIcon="droplet"
            />
          </div>
        </div>
      </section>

      {/* Section 2: Vision & Mission */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-light-primary text-light-on-primary rounded-xl p-8 flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <Eye className="w-6 h-6 text-light-secondary-container" aria-hidden="true" />
            <h2 className="font-headline text-2xl font-bold">
              {isAr ? 'الرؤية' : isFr ? 'Vision' : 'Vision'}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-light-on-primary/90 leading-relaxed">
            {isAr
              ? 'أن نكون المرجع العالمي الأول في الوكالة الشرعية الرقمية، حيث يطمئن كل مسلم على أداء نسكه وصدقاته بأعلى درجات الشفافية والتوثيق القانوني والشرعي.'
              : 'To become the global standard in digital Sharia delegation, where every Muslim trusts their rituals and charity are fulfilled with institutional legal and juristic transparency.'}
          </p>
        </div>

        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-8 flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <Flag className="w-6 h-6 text-light-primary" aria-hidden="true" />
            <h2 className="font-headline text-2xl font-bold text-light-on-surface">
              {isAr ? 'الرسالة' : isFr ? 'Mission' : 'Mission'}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-light-on-surface-variant leading-relaxed">
            {isAr
              ? 'تسهيل أداء العبادات والصدقات عابرة الحدود عبر عقود سَلَم واضحة، وفرق ميدانية أمينة، وتوثيق مرئي وشهادات رقمية محمية برمز QR، مع خدمة عملاء مباشرة عبر واتساب.'
              : 'To simplify cross-border worship and charity through clear Salam contracts, trustworthy field teams, video documentation, QR-protected digital deeds, and direct WhatsApp care.'}
          </p>
        </div>
      </section>

      {/* Section 3: Founders & Leadership */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-10 flex flex-col gap-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-light-secondary">
              {isAr ? '03. تعرف على المؤسسين' : '03. Meet the Founders'}
            </span>
            <h2 className="font-headline text-2xl sm:text-3xl font-bold text-light-on-surface mt-1">
              {isAr
                ? 'فريق القيادة والإشراف الشرعي'
                : 'Leadership & Sharia Oversight Team'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('governance')}
            className="text-sm font-bold text-light-primary underline underline-offset-4 hover:text-success"
          >
            {isAr
              ? 'اطلع على الحوكمة الشرعية'
              : 'Explore Sharia Governance'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="border border-light-outline-variant rounded-xl p-6 bg-light-surface flex flex-col gap-3">
            <div className="flex items-center gap-3.5">
              <div className="w-16 h-16 rounded-full overflow-hidden border border-muted-gold shrink-0">
                <SmartImage
                  src={ASSETS.shariaAdvisor}
                  alt="Dr. Abdullah Al-Harthi"
                  className="w-full h-full object-cover object-top"
                  fallbackIcon="book"
                />
              </div>
              <div>
                <h3 className="font-bold text-base text-light-on-surface">
                  {isAr ? 'د. عبدالله الحارثي' : 'Dr. Abdullah Al-Harthi'}
                </h3>
                <span className="text-xs font-bold text-light-secondary">
                  {isAr ? 'رئيس الهيئة الشرعية والمؤسس المشارك' : 'Sharia Chair & Co-Founder'}
                </span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-light-on-surface-variant leading-relaxed">
              {isAr
                ? 'دكتوراه في الفقه المقارن والمعاملات المالية الإسلامية، ومشرف على صياغة عقد السَلَم ومعايير التحقق من الذبح والتوزيع.'
                : 'PhD in comparative Fiqh and Islamic financial contracts, overseeing Enabah’s Salam Contract wording and execution verification rules.'}
            </p>
          </article>

          <article className="border border-light-outline-variant rounded-xl p-6 bg-light-surface flex flex-col gap-3">
            <div className="flex items-center gap-3.5">
              <div className="w-16 h-16 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center font-headline text-xl font-bold shrink-0">
                {isAr ? 'ط.م' : 'TA'}
              </div>
              <div>
                <h3 className="font-bold text-base text-light-on-surface">
                  {isAr ? 'طارق المنصور' : 'Tariq Al-Mansoor'}
                </h3>
                <span className="text-xs font-bold text-light-secondary">
                  {isAr ? 'الرئيس التنفيذي (لندن)' : 'Chief Executive Officer (London)'}
                </span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-light-on-surface-variant leading-relaxed">
              {isAr
                ? 'خبرة 14 عاماً في التكنولوجيا المالية والامتثال المؤسسي البريطاني، يقود العمليات القانونية وشراكات المراكز الإسلامية في أوروبا.'
                : '14 years in UK fintech and regulatory compliance, leading corporate governance, escrow architecture, and European mosque partnerships.'}
            </p>
          </article>

          <article className="border border-light-outline-variant rounded-xl p-6 bg-light-surface flex flex-col gap-3">
            <div className="flex items-center gap-3.5">
              <div className="w-16 h-16 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center font-headline text-xl font-bold shrink-0">
                {isAr ? 'ي.س' : 'YS'}
              </div>
              <div>
                <h3 className="font-bold text-base text-light-on-surface">
                  {isAr ? 'يوسف السالم' : 'Yusuf Al-Salem'}
                </h3>
                <span className="text-xs font-bold text-light-secondary">
                  {isAr ? 'مدير العمليات الميدانية والتوثيق' : 'Head of Field Ops & Proof'}
                </span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-light-on-surface-variant leading-relaxed">
              {isAr
                ? 'يدير شبكة المنفذين المعتمدين في مكة المكرمة و14 دولة، ويضمن جودة التوثيق المرئي وإرسال الشهادات خلال الزمن المحدد.'
                : 'Directs Enabah’s accredited execution teams across Makkah and 14 countries, ensuring timely video proof and certificate dispatch.'}
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
