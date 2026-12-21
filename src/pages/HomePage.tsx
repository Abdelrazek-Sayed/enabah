import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  FileSignature,
  Landmark,
  QrCode,
  Scale,
  Video,
} from 'lucide-react';
import { ASSETS, SERVICES } from '../data/amanaData';
import { Lang, PageRoute } from '../types';
import { SmartImage } from '../components/SmartImage';

interface HomePageProps {
  lang: Lang;
  onNavigate: (route: PageRoute) => void;
  onSelectService: (serviceId: string) => void;
}

export function HomePage({ lang, onNavigate, onSelectService }: HomePageProps) {
  const [filter, setFilter] = useState<'all' | 'ritual' | 'charity'>('all');
  const isAr = lang === 'ar';
  const isFr = lang === 'fr';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const featured = SERVICES.filter((s) => s.featuredOnHome);
  const visibleServices = featured.filter(
    (s) => filter === 'all' || s.homeGroup === filter,
  );

  const steps = [
    {
      icon: ClipboardCheck,
      title: isAr ? '١. اختر الخدمة' : isFr ? '1. Choisir Service' : '1. Select Service',
      sub: isAr ? 'النسك والدولة' : isFr ? 'Rite & pays' : 'Ritual & country',
    },
    {
      icon: FileSignature,
      title: isAr ? '٢. الدفع بعقد السلم' : isFr ? '2. Payer par Salam' : '2. Pay via Salam',
      sub: isAr ? 'إصدار فوري للصك' : isFr ? 'Acte immédiat' : 'Instant deed issued',
    },
    {
      icon: Video,
      title: isAr ? '٣. التوثيق المرئي' : isFr ? '3. Preuve Vidéo' : '3. Video Proof',
      sub: isAr ? 'برقم طلبك الخاص' : isFr ? 'Avec N° de commande' : 'With your Order ID',
    },
    {
      icon: Award,
      title: isAr ? '٤. الختم الرقمي' : isFr ? '4. Sceau Numérique' : '4. Digital Seal',
      sub: isAr ? 'شهادة قابلة للتحقق' : isFr ? 'Certificat vérifiable' : 'Verifiable certificate',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center gap-6">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-light-secondary w-fit">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {isAr
                  ? 'عقد سلم شرعي وقانوني موثق'
                  : isFr
                    ? 'Contrat Salam Juridiquement Contraignant (عقد السلم)'
                    : 'Legally Binding Salam Contract (عقد السلم)'}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[46px] lg:leading-[1.15] font-bold text-light-on-surface text-balance tracking-tight">
              {isAr
                ? 'توكيل المناسك والأعمال الخيرية العالمية بموثوقية مؤسسية'
                : isFr
                  ? 'Déléguez vos Rites Sacrés et Dons avec une Certitude Institutionnelle'
                  : 'Delegate Sacred Rituals & Global Charity with Institutional Certainty'}
            </h1>

            <p className="text-base sm:text-lg text-light-on-surface-variant leading-relaxed max-w-2xl">
              {isAr
                ? 'تربط أمانة المسلمين حول العالم بعلماء موثوقين وفرق إنسانية معتمدة—بدعم من الحوكمة البريطانية والإشراف الشرعي والتوثيق المرئي.'
                : isFr
                  ? 'Amana relie les musulmans du monde entier à des savants et équipes humanitaires agréés—avec gouvernance britannique et preuve vidéo horodatée.'
                  : 'Amana connects Muslims worldwide to vetted scholars and humanitarian teams—backed by UK corporate governance, Sharia supervision, and timestamped video verification.'}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('catalog')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-light-primary text-light-on-primary text-sm font-bold hover:bg-success transition-colors whitespace-nowrap"
              >
                <span>
                  {isAr
                    ? 'استكشف المناسك والخدمات'
                    : isFr
                      ? 'Explorer les Rites & Services'
                      : 'Explore Rituals & Services'}
                </span>
                <ArrowIcon className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('verify')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-light-surface-container-lowest text-light-primary border border-light-primary text-sm font-bold hover:bg-light-surface-container-low transition-colors whitespace-nowrap"
              >
                <QrCode className="w-4 h-4" aria-hidden="true" />
                <span>
                  {isAr
                    ? 'التحقق من شهادة'
                    : isFr
                      ? 'Vérifier un Certificat'
                      : 'Verify a Certificate'}
                </span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <div className="flex-1 rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-low flex flex-col">
              <div className="relative flex-1 min-h-[280px] sm:min-h-[340px]">
                <SmartImage
                  src={ASSETS.heroMakkah}
                  alt="Serene marble colonnades in Makkah at dawn"
                  className="w-full h-full object-cover"
                  fallbackIcon="landmark"
                  fallbackLabel="Makkah Al-Mukarramah"
                />
              </div>
              <div className="p-5 bg-light-surface-container-lowest border-t border-light-outline-variant flex items-center justify-between gap-4">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-light-secondary">
                    {isAr
                      ? 'معيار الشفافية المباشر'
                      : isFr
                        ? 'Norme de transparence'
                        : 'Live Transparency Standard'}
                  </span>
                  <span className="font-bold text-sm sm:text-base text-light-on-surface">
                    {isAr
                      ? 'توثيق مرئي وصكوك قابلة للتحقق 100%'
                      : isFr
                        ? 'Traçabilité vidéo & acte 100%'
                        : '100% Video & Deed Traceability'}
                  </span>
                </div>
                <span className="font-mono text-xs font-semibold text-light-primary bg-light-primary-container px-2.5 py-1 rounded tabular-nums whitespace-nowrap shrink-0">
                  UK #14892034
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Step End-to-End Journey Strip */}
        <div className="border-t border-light-outline-variant bg-light-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-4 flex items-start gap-3"
                >
                  <Icon className="w-5 h-5 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="flex flex-col">
                    <span className="font-bold text-sm text-light-on-surface">{step.title}</span>
                    <span className="text-xs text-light-on-surface-variant mt-0.5">{step.sub}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust & Sharia Bar */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-lg bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <Landmark className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="font-bold text-base text-light-on-surface">
                {isAr
                  ? 'شركة مسجلة في بريطانيا'
                  : isFr
                    ? 'Société enregistrée au Royaume-Uni'
                    : 'UK Company Registration'}
              </h2>
              <p className="text-sm text-light-on-surface-variant leading-relaxed">
                {isAr
                  ? 'منظمة في إنجلترا وويلز (#14892034) مع حسابات ضمان مفصولة للعملاء.'
                  : isFr
                    ? 'Réglementée en Angleterre & Pays de Galles (#14892034) avec comptes ségrégués.'
                    : 'Regulated in England & Wales (#14892034) with segregated client escrow accounts.'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-lg bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <Scale className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="font-bold text-base text-light-on-surface">
                {isAr
                  ? 'إشراف شرعي مستقل'
                  : isFr
                    ? 'Supervision Charia indépendante'
                    : 'Independent Sharia Oversight'}
              </h2>
              <p className="text-sm text-light-on-surface-variant leading-relaxed">
                {isAr
                  ? 'مراجع وفق معايير أيوفي لعقد السلم بإشراف الشيخ د. عبدالله الحارثي.'
                  : isFr
                    ? 'Audité selon les normes AAOIFI Al-Salam par le Cheikh Dr Abdullah Al-Harthi.'
                    : 'Audited under AAOIFI Salam Contract standards by Sheikh Dr. Abdullah Al-Harthi.'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-lg bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
              <Video className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-1">
              <h2 className="font-bold text-base text-light-on-surface">
                {isAr
                  ? 'توثيق مرئي بالاسم ورقم الطلب'
                  : isFr
                    ? 'Preuve vidéo nominative'
                    : 'Named Video Verification'}
              </h2>
              <p className="text-sm text-light-on-surface-variant leading-relaxed">
                {isAr
                  ? 'يُصور كل نسك مع ذكر اسم المستفيد ورقم الطلب الفريد.'
                  : isFr
                    ? 'Chaque rite est filmé en annonçant le nom du bénéficiaire et votre numéro de commande.'
                    : 'Every ritual is filmed displaying your beneficiary name and unique Order ID.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services Grid */}
      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-2xl sm:text-4xl font-bold text-light-on-surface text-balance">
              {isAr
                ? 'المناسك والأعمال الخيرية الموكّلة'
                : isFr
                  ? 'Rites Délégués & Œuvres Caritatives'
                  : 'Delegated Rituals & Charitable Acts'}
            </h2>
            <p className="text-base text-light-on-surface-variant max-w-2xl">
              {isAr
                ? 'اختر خدمة للاطلاع على الحكم الشرعي ودولة التنفيذ والتوكيل عبر عقد السلم.'
                : isFr
                  ? 'Sélectionnez un service pour consulter l’avis juridique et déléguer via un contrat Salam.'
                  : 'Select a service to view Sharia rulings, execution countries, and delegate under a Salam Contract.'}
            </p>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-light-surface-container-low rounded-lg border border-light-outline-variant w-fit"
            role="group"
            aria-label="Filter services"
          >
            {[
              { id: 'all' as const, label: isAr ? 'الكل' : isFr ? 'Tous' : 'All Services' },
              { id: 'ritual' as const, label: isAr ? 'المناسك' : isFr ? 'Rites' : 'Rituals' },
              { id: 'charity' as const, label: isAr ? 'الصدقات والإغاثة' : isFr ? 'Sadaqah & Aide' : 'Sadaqah & Aid' },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-bold whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-light-primary text-light-on-primary shadow-sm'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {visibleServices.map((service) => (
            <article
              key={service.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden flex flex-col justify-between h-full transition-shadow hover:shadow-md"
            >
              <div>
                <div className="h-48 overflow-hidden bg-light-surface-container-low">
                  <SmartImage
                    src={service.image}
                    alt={service.title[lang]}
                    className="w-full h-full object-cover"
                    fallbackIcon={service.fallbackIcon}
                    fallbackLabel={service.title[lang]}
                  />
                </div>
                <div className="p-6 flex flex-col gap-2.5">
                  <div className="flex items-center gap-2 text-xs text-light-secondary font-bold">
                    <span>{service.locationLabel[lang]}</span>
                    <span aria-hidden="true" className="text-light-outline-variant">·</span>
                    <span
                      className={
                        service.proofTone === 'warning'
                          ? 'text-warning'
                          : 'text-success'
                      }
                    >
                      {service.proofLabel[lang]}
                    </span>
                  </div>
                  <h3 className="font-headline text-xl font-bold text-light-on-surface">
                    {service.title[lang]}
                  </h3>
                  <p className="text-sm text-light-on-surface-variant leading-relaxed">
                    {service.shortDesc[lang]}
                  </p>
                </div>
              </div>
              <footer className="px-6 py-4 border-t border-light-outline-variant flex items-center justify-between gap-4">
                <span className="font-bold text-lg text-light-primary tabular-nums">
                  {isAr
                    ? `من £${service.basePrice}`
                    : isFr
                      ? `Dès £${service.basePrice}`
                      : `From £${service.basePrice}`}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectService(service.id)}
                  className="inline-flex items-center justify-center px-4 py-2 rounded bg-light-primary text-light-on-primary text-sm font-bold hover:bg-success transition-colors whitespace-nowrap"
                >
                  {isAr
                    ? 'اختر ووكّل'
                    : isFr
                      ? 'Choisir & Déléguer'
                      : 'Select & Delegate'}
                </button>
              </footer>
            </article>
          ))}
        </div>

        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded border border-light-primary bg-light-surface-container-lowest text-light-primary text-sm font-bold hover:bg-light-surface-container-low transition-colors"
          >
            <span>
              {isAr
                ? 'عرض جميع الخدمات العشر والأحكام الشرعية'
                : isFr
                  ? 'Voir les 10 services & avis juridiques'
                  : 'View All 10 Services & Sharia Rulings'}
            </span>
            <ArrowIcon className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Testimonials & Referral Strip */}
      <section className="bg-light-surface-container-low border-t border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-headline text-2xl sm:text-3xl font-bold text-light-on-surface text-balance">
                {isAr
                  ? 'موثوق من أكثر من 18,400 أسرة في 42 دولة'
                  : isFr
                    ? 'Approuvé par 18 400+ familles dans 42 pays'
                    : 'Trusted by 18,400+ Families Across 42 Countries'}
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('testimonials')}
                className="text-sm font-bold text-light-primary underline underline-offset-4 hover:text-success whitespace-nowrap"
              >
                {isAr ? 'كل الشهادات' : isFr ? 'Tous les témoignages' : 'All Testimonials'}
              </button>
            </div>
            <blockquote className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 flex flex-col gap-5 flex-1 justify-between">
              <p className="text-base sm:text-lg text-light-on-surface leading-relaxed">
                {isAr
                  ? '«استلام صك قبول الطلب فوراً ثم مشاهدة فيديو مكة المكرمة مع اسم والدي رحمه الله ورقم الطلب منح عائلتنا طمأنينة لا توصف.»'
                  : isFr
                    ? '« Recevoir immédiatement l’acte d’acceptation et visionner la vidéo de La Mecque au nom de feu mon père a apporté une immense sérénité à notre famille. »'
                    : '“Receiving the Order Acceptance Deed immediately and watching the Makkah video with my late father’s name and Order ID brought our entire family immense peace of mind.”'}
              </p>
              <footer className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-light-outline-variant">
                <div>
                  <span className="font-bold text-base text-light-on-surface block">
                    {isAr ? 'د. يوسف الخطيب' : 'Dr. Yusuf Al-Khatib'}
                  </span>
                  <span className="text-xs text-light-on-surface-variant">
                    {isAr
                      ? 'برمنغهام، المملكة المتحدة · عمرة البدل'
                      : 'Birmingham, UK · Umrah Badal Delegation'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('verify')}
                  className="font-mono text-xs font-semibold text-light-primary hover:underline tabular-nums"
                >
                  AMN-2026-UK-41902
                </button>
              </footer>
            </blockquote>
          </div>

          <div className="lg:col-span-5 bg-light-primary text-light-on-primary rounded-xl p-8 flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-bold text-light-secondary-container">
                {isAr
                  ? 'أرسل لصديق · الدال على الخير كفاعله'
                  : isFr
                    ? 'Parrainage & Récompenses'
                    : 'Refer a Friend & Earn Hasanat'}
              </span>
              <h3 className="font-headline text-2xl font-bold text-balance">
                {isAr
                  ? 'شارك أمانة مع عائلتك ومجتمعك'
                  : isFr
                    ? 'Partagez Amana avec votre communauté'
                    : 'Share Amana with Your Community'}
              </h3>
              <p className="text-sm text-light-on-primary/90 leading-relaxed">
                {isAr
                  ? 'ادعُ أصدقاءك أو رواد مسجدك؛ يحصلون على خصم £15 على أول توكيل سلم، وتجمع نقاطاً تستبدلها بصدقات أو خصومات.'
                  : isFr
                    ? 'Invitez vos proches. Ils reçoivent £15 de réduction sur leur premier acte Salam et vous cumulez des points.'
                    : 'Invite family or mosque members. They receive £15 off their first Salam delegation, and you earn loyalty points toward Sadaqah.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('referral')}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-surface-container-lowest text-light-primary text-sm font-bold hover:bg-light-surface-container-low w-fit transition-colors"
            >
              <span>
                {isAr
                  ? 'افتح مركز الإحالات'
                  : isFr
                    ? 'Ouvrir le hub parrainage'
                    : 'Open Referral Hub'}
              </span>
              <ArrowIcon className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
