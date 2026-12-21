import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  QrCode,
  Scale,
  Video,
} from 'lucide-react';
import { ASSETS } from '../data/amanaData';
import { Lang, LocalizedText, PageRoute } from '../types';
import { SmartImage } from './SmartImage';

interface HeroCarouselProps {
  lang: Lang;
  onNavigate: (route: PageRoute) => void;
  onSelectService: (serviceId: string) => void;
}

interface HeroSlide {
  id: string;
  label: LocalizedText;
  eyebrow: LocalizedText;
  headline: LocalizedText;
  body: LocalizedText;
  primaryCta: {
    text: LocalizedText;
    action: 'route' | 'service';
    target: PageRoute | string;
  };
  secondaryCta: {
    text: LocalizedText;
    target: PageRoute;
    icon: 'qr' | 'scale' | 'video' | 'book';
  };
  image: string;
  imageAlt: string;
  fallbackIcon: 'landmark' | 'leaf' | 'droplet' | 'book';
  fallbackLabel: string;
  kbClass: string;
  imagePosition?: string;
  captionEyebrow: LocalizedText;
  captionTitle: LocalizedText;
  badge: string;
  slideTag: LocalizedText;
}

const SLIDE_DURATION_MS = 7000;

const SLIDES: HeroSlide[] = [
  {
    id: 'overview',
    label: { en: 'Enabah', ar: 'إنابة', fr: 'Enabah' },
    eyebrow: {
      en: 'Legally Binding Salam Contract (عقد السلم)',
      ar: 'عقد سلم شرعي وقانوني موثق',
      fr: 'Contrat Salam Juridiquement Contraignant (عقد السلم)',
    },
    headline: {
      en: 'Delegate Sacred Rituals & Global Charity with Institutional Certainty',
      ar: 'توكيل المناسك والأعمال الخيرية العالمية بموثوقية مؤسسية',
      fr: 'Déléguez vos Rites Sacrés et Dons avec une Certitude Institutionnelle',
    },
    body: {
      en: 'Enabah connects Muslims worldwide to vetted scholars and humanitarian teams—backed by UK corporate governance, Sharia supervision, and timestamped video verification.',
      ar: 'تربط إنابة المسلمين حول العالم بعلماء موثوقين وفرق إنسانية معتمدة—بدعم من الحوكمة البريطانية والإشراف الشرعي والتوثيق المرئي.',
      fr: 'Enabah relie les musulmans du monde entier à des savants et équipes humanitaires agréés—avec gouvernance britannique et preuve vidéo horodatée.',
    },
    primaryCta: {
      text: {
        en: 'Explore Rituals & Services',
        ar: 'استكشف المناسك والخدمات',
        fr: 'Explorer les Rites & Services',
      },
      action: 'route',
      target: 'catalog',
    },
    secondaryCta: {
      text: {
        en: 'Verify a Certificate',
        ar: 'التحقق من شهادة',
        fr: 'Vérifier un Certificat',
      },
      target: 'verify',
      icon: 'qr',
    },
    image: ASSETS.heroMakkah,
    imageAlt: 'Serene marble colonnades in Makkah at dawn',
    fallbackIcon: 'landmark',
    fallbackLabel: 'Makkah Al-Mukarramah',
    kbClass: 'kb-arches',
    imagePosition: 'object-center',
    captionEyebrow: {
      en: 'Live Transparency Standard',
      ar: 'معيار الشفافية المباشر',
      fr: 'Norme de transparence',
    },
    captionTitle: {
      en: '100% Video & Deed Traceability',
      ar: 'توثيق مرئي وصكوك قابلة للتحقق 100%',
      fr: 'Traçabilité vidéo & acte 100%',
    },
    badge: 'UK #14892034',
    slideTag: {
      en: 'Makkah Al-Mukarramah',
      ar: 'مكة المكرمة',
      fr: 'La Mecque',
    },
  },
  {
    id: 'kaabah-umrah',
    label: { en: 'Umrah Badal', ar: 'عمرة البدل', fr: 'Omra Badal' },
    eyebrow: {
      en: 'Masjid Al-Haram · Holy Kaabah',
      ar: 'المسجد الحرام · الكعبة المشرفة',
      fr: 'Masjid Al-Haram · Sainte Kaaba',
    },
    headline: {
      en: 'Umrah Badal Performed at the Holy Kaabah on Behalf of Loved Ones',
      ar: 'أداء عمرة البدل عند الكعبة المشرفة عن من تحب بتوثيق مرئي كامل',
      fr: 'Omra Badal Accomplie à la Sainte Kaaba au Nom de Vos Proches',
    },
    body: {
      en: 'Entrust certified Makkah residents to perform Tawaf, Sa’i, and Halq strictly for your named beneficiary—with filmed checkpoints displaying your unique Order ID.',
      ar: 'وكّل طلاب علم ومقيمين معتمدين بمكة لأداء الطواف والسعي والحلق باسم المستفيد مع مقاطع فيديو موثقة من الحرم تحمل رقم طلبك.',
      fr: 'Confiez à des résidents agréés de La Mecque le Tawaf, le Sa’i et le Halq au nom de votre proche—avec vidéos horodatées portant votre N° de commande.',
    },
    primaryCta: {
      text: {
        en: 'Delegate Umrah Badal',
        ar: 'اطلب عمرة البدل الآن',
        fr: 'Commander une Omra Badal',
      },
      action: 'service',
      target: 'umrah',
    },
    secondaryCta: {
      text: {
        en: 'View Sharia Ruling',
        ar: 'عرض الحكم الشرعي',
        fr: 'Voir l’Avis Charia',
      },
      target: 'catalog',
      icon: 'scale',
    },
    image: ASSETS.heroKaabah,
    imageAlt: 'The Holy Kaabah in Masjid al-Haram at peaceful golden dawn',
    fallbackIcon: 'landmark',
    fallbackLabel: 'The Holy Kaabah',
    kbClass: 'kb-kaabah',
    imagePosition: 'object-[68%_45%] sm:object-[62%_45%]',
    captionEyebrow: {
      en: 'Umrah Badal · £280',
      ar: 'عمرة البدل · £280',
      fr: 'Omra Badal · £280',
    },
    captionTitle: {
      en: 'Named Video Checkpoints at Al-Haram',
      ar: 'توثيق مرئي بالاسم من المسجد الحرام',
      fr: 'Preuves vidéo nominatives à Al-Haram',
    },
    badge: '7-Day SLA',
    slideTag: {
      en: 'Holy Kaabah View',
      ar: 'إطلالة الكعبة المشرفة',
      fr: 'Vue Sainte Kaaba',
    },
  },
  {
    id: 'udhiyah',
    label: { en: 'Udhiyah', ar: 'الأضاحي', fr: 'Udhiya' },
    eyebrow: {
      en: 'Udhiyah, Qurbani & Aqiqah',
      ar: 'الأضاحي والعقيقة والنذور',
      fr: 'Udhiya, Qurbani & Aqiqa',
    },
    headline: {
      en: 'Verified Udhiyah & Aqiqah Delivered Fresh to Families in Need',
      ar: 'أضاحي وعقائق موثقة تُوزع طازجة على الأسر الأشد احتياجاً',
      fr: 'Udhiya & Aqiqa Vérifiés Livrés Frais aux Familles Nécessiteuses',
    },
    body: {
      en: 'Hand-selected healthy livestock sacrificed strictly according to Sunnah across Tanzania, Sudan, Jordan, and Makkah—each with GPS metadata and video proof.',
      ar: 'ذبيحة مختارة وفق الشروط الشرعية تُذبح في تنزانيا والسودان والأردن ومكة المكرمة مع توثيق الموقع الجغرافي وفيديو التنفيذ.',
      fr: 'Bétail sélectionné selon la Sunna en Tanzanie, au Soudan, en Jordanie et à La Mecque—avec géolocalisation GPS et preuve vidéo.',
    },
    primaryCta: {
      text: {
        en: 'Delegate Udhiyah',
        ar: 'اطلب أضحية أو عقيقة',
        fr: 'Commander un Udhiya',
      },
      action: 'service',
      target: 'udhiyah',
    },
    secondaryCta: {
      text: {
        en: 'Verify a Certificate',
        ar: 'التحقق من شهادة',
        fr: 'Vérifier un Certificat',
      },
      target: 'verify',
      icon: 'qr',
    },
    image: ASSETS.udhiyah,
    imageAlt: 'Healthy sheep grazing on lush green sunlit pasture for Udhiyah',
    fallbackIcon: 'leaf',
    fallbackLabel: 'Udhiyah & Aqiqah',
    kbClass: 'kb-pasture',
    imagePosition: 'object-center',
    captionEyebrow: {
      en: 'Udhiyah · From £95',
      ar: 'الأضحية · تبدأ من £95',
      fr: 'Udhiya · Dès £95',
    },
    captionTitle: {
      en: '100% Sunnah-Compliant & GPS Tagged',
      ar: 'مطابقة تامة للسنة وموثقة جغرافياً',
      fr: 'Conforme à la Sunna & géolocalisé',
    },
    badge: '4 Regions',
    slideTag: {
      en: 'Sacrifice & Relief',
      ar: 'الأضاحي والإغاثة',
      fr: 'Sacrifice & Secours',
    },
  },
  {
    id: 'water-well',
    label: { en: 'Water Wells', ar: 'آبار المياه', fr: 'Puits d’Eau' },
    eyebrow: {
      en: 'Sadaqah Jariyah · Clean Water',
      ar: 'صدقة جارية · سقيا الماء',
      fr: 'Sadaqa Jariya · Eau Potable',
    },
    headline: {
      en: 'Solar Water Wells Bringing Clean Water for Generations to Come',
      ar: 'آبار شمسية توفر المياه النقية لأجيال كاملة كصدقة جارية موثقة',
      fr: 'Puits Solaires Offrant l’Eau Potable pour des Générations',
    },
    body: {
      en: 'Fund deep borehole or solar-powered wells with engraved donor plaques, engineering handover reports, GPS coordinates, and filmed opening ceremonies.',
      ar: 'ساهم في حفر آبار ارتوازية وشمسية مع لوحة تذكارية باسمك وتقرير هندسي وإحداثيات GPS وفيديو افتتاح البئر.',
      fr: 'Financez des puits solaires avec plaque nominative, rapport technique, coordonnées GPS et vidéo d’inauguration.',
    },
    primaryCta: {
      text: {
        en: 'Fund a Water Well',
        ar: 'ساهم في حفر بئر',
        fr: 'Financer un Puits',
      },
      action: 'service',
      target: 'well',
    },
    secondaryCta: {
      text: {
        en: 'Sharia Governance',
        ar: 'الحوكمة الشرعية',
        fr: 'Gouvernance Charia',
      },
      target: 'governance',
      icon: 'video',
    },
    image: ASSETS.waterWell,
    imageAlt: 'Clean fresh water pouring from a solar-powered village water well into a stone basin',
    fallbackIcon: 'droplet',
    fallbackLabel: 'Solar Water Wells',
    kbClass: 'kb-water',
    imagePosition: 'object-center',
    captionEyebrow: {
      en: 'Sadaqah Jariyah',
      ar: 'صدقة جارية مستدامة',
      fr: 'Sadaqa Jariya Durable',
    },
    captionTitle: {
      en: 'Engraved Plaque & Handover Film',
      ar: 'لوحة باسم المتبرع وفيديو تسليم البئر',
      fr: 'Plaque gravée & film de remise',
    },
    badge: 'GPS Verified',
    slideTag: {
      en: 'Clean Water Aid',
      ar: 'مشاريع سقيا الماء',
      fr: 'Accès à l’Eau',
    },
  },
  {
    id: 'quran',
    label: { en: 'Quran Waqf', ar: 'وقف المصاحف', fr: 'Waqf Coran' },
    eyebrow: {
      en: 'Enduring Knowledge · Mushaf Waqf',
      ar: 'صدقة جارية · طباعة وتوزيع المصاحف',
      fr: 'Savoir Durable · Waqf du Coran',
    },
    headline: {
      en: 'Print & Distribute the Holy Quran to Mosques & Students Worldwide',
      ar: 'اطبع ووزع المصحف الشريف على المساجد وحلقات التحفيظ حول العالم',
      fr: 'Imprimez et Distribuez le Saint Coran dans le Monde Entier',
    },
    body: {
      en: 'Sponsor authenticated Mushafs placed directly in rural mosques, orphanages, and Quran schools—complete with photographic distribution receipts and certificates.',
      ar: 'اكفل مصاحف معتمدة تُسلم مباشرة للمساجد الريفية ودور الأيتام وحلقات القرآن مع توثيق مصور للتوزيع وشهادة وقف رسمية.',
      fr: 'Parrainez des exemplaires authentifiés remis aux mosquées rurales et écoles coraniques—avec preuves photo et certificat officiel.',
    },
    primaryCta: {
      text: {
        en: 'Sponsor Mushafs',
        ar: 'اكفل طباعة المصاحف',
        fr: 'Parrainer des Corans',
      },
      action: 'service',
      target: 'quran',
    },
    secondaryCta: {
      text: {
        en: 'All 10 Services',
        ar: 'جميع الخدمات العشر',
        fr: 'Les 10 Services',
      },
      target: 'catalog',
      icon: 'book',
    },
    image: ASSETS.quran,
    imageAlt: 'Open illuminated Holy Quran resting on a carved wooden rehal stand',
    fallbackIcon: 'book',
    fallbackLabel: 'Holy Quran Waqf',
    kbClass: 'kb-quran',
    imagePosition: 'object-center',
    captionEyebrow: {
      en: 'Quran Waqf',
      ar: 'وقف المصحف الشريف',
      fr: 'Waqf du Saint Coran',
    },
    captionTitle: {
      en: 'Verified Mosque & School Delivery',
      ar: 'توزيع موثق في المساجد والمدارس',
      fr: 'Distribution vérifiée en mosquées',
    },
    badge: 'Deed Issued',
    slideTag: {
      en: 'Quran Printing',
      ar: 'طباعة المصاحف',
      fr: 'Édition du Coran',
    },
  },
];

export function HeroCarousel({ lang, onNavigate, onSelectService }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const touchStartX = useRef<number | null>(null);

  const isAr = lang === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  const PrevIcon = isAr ? ChevronRight : ChevronLeft;
  const NextIcon = isAr ? ChevronLeft : ChevronRight;

  const activeSlide = SLIDES[activeIndex];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying, activeIndex]);

  const goTo = (index: number) => {
    setActiveIndex((index + SLIDES.length) % SLIDES.length);
  };

  const handlePrev = () => goTo(activeIndex - 1);
  const handleNext = () => goTo(activeIndex + 1);

  const handlePrimaryClick = (slide: HeroSlide) => {
    if (slide.primaryCta.action === 'service') {
      onSelectService(slide.primaryCta.target);
    } else {
      onNavigate(slide.primaryCta.target as PageRoute);
    }
  };

  const renderSecondaryIcon = (icon: HeroSlide['secondaryCta']['icon']) => {
    if (icon === 'scale') return <Scale className="w-4 h-4" aria-hidden="true" />;
    if (icon === 'video') return <Video className="w-4 h-4" aria-hidden="true" />;
    if (icon === 'book') return <BookOpen className="w-4 h-4" aria-hidden="true" />;
    return <QrCode className="w-4 h-4" aria-hidden="true" />;
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      isAr ? handleNext() : handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      isAr ? handlePrev() : handleNext();
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 48) return;
    if (delta > 0) {
      isAr ? handleNext() : handlePrev();
    } else {
      isAr ? handlePrev() : handleNext();
    }
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={isAr ? 'شرائح خدمات إنابة' : 'Enabah Featured Services Carousel'}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full min-h-[540px] sm:min-h-[580px] lg:min-h-[620px] overflow-hidden bg-[#06241B] text-white flex flex-col justify-between focus:outline-none"
    >
      {/* Full-Bleed Moving Background Layers */}
      <div className="absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        {SLIDES.map((slide, idx) => {
          const active = idx === activeIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                active ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <SmartImage
                key={active ? `${slide.id}-bg-${activeIndex}` : slide.id}
                src={slide.image}
                alt={slide.imageAlt}
                className={`w-full h-full object-cover ${slide.imagePosition ?? 'object-center'} ${
                  active ? `${slide.kbClass} ${!isPlaying ? 'kb-paused' : ''}` : ''
                }`}
                fallbackIcon={slide.fallbackIcon}
                fallbackLabel={slide.fallbackLabel}
              />
            </div>
          );
        })}

        {/* Cinematic Directional Gradient Scrim (flipped cleanly for RTL Arabic) */}
        <div
          className={`absolute inset-0 z-20 ${
            isAr
              ? 'bg-gradient-to-l from-[#06241B]/92 via-[#06241B]/68 to-[#06241B]/22'
              : 'bg-gradient-to-r from-[#06241B]/92 via-[#06241B]/68 to-[#06241B]/22'
          }`}
        />
        {/* Subtle vertical vignette for top tag & bottom carousel bar */}
        <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#06241B]/85 via-transparent to-[#06241B]/35" />
      </div>

      {/* Edge Prev / Next Arrows (desktop) */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label={isAr ? 'الشريحة السابقة' : 'Previous slide'}
        className={`hidden xl:flex absolute top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/35 hover:bg-black/60 backdrop-blur-md border border-white/25 text-white items-center justify-center transition-colors ${
          isAr ? 'right-6' : 'left-6'
        }`}
      >
        <PrevIcon className="w-5 h-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={handleNext}
        aria-label={isAr ? 'الشريحة التالية' : 'Next slide'}
        className={`hidden xl:flex absolute top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-black/35 hover:bg-black/60 backdrop-blur-md border border-white/25 text-white items-center justify-center transition-colors ${
          isAr ? 'left-6' : 'right-6'
        }`}
      >
        <NextIcon className="w-5 h-5" aria-hidden="true" />
      </button>

      {/* Top Subtle Status Row */}
      <div className="relative z-30 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-7 sm:pt-9 flex items-center justify-between gap-4">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-white/95 text-xs font-bold border border-white/20">
          <span
            className={`w-2 h-2 rounded-full bg-emerald-300 ${isPlaying ? 'animate-pulse' : ''}`}
            aria-hidden="true"
          />
          <span>{activeSlide.slideTag[lang]}</span>
        </span>
        <span
          dir="ltr"
          className="font-mono text-xs font-semibold px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md text-white/95 border border-white/20 tabular-nums"
        >
          {String(activeIndex + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
        </span>
      </div>

      {/* Main Foreground Content over Full-Bleed Moving Background */}
      <div className="relative z-30 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="grid max-w-2xl flex-1">
          {SLIDES.map((slide, idx) => {
            const active = idx === activeIndex;
            const HeadingTag = idx === 0 ? 'h1' : 'h2';
            return (
              <div
                key={slide.id}
                aria-hidden={!active}
                className={`col-start-1 row-start-1 flex flex-col justify-center gap-5 sm:gap-6 transition-all duration-700 ease-out ${
                  active
                    ? 'opacity-100 translate-y-0 pointer-events-auto'
                    : 'opacity-0 translate-y-4 pointer-events-none select-none'
                }`}
              >
                <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#F3D79B] w-fit">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{slide.eyebrow[lang]}</span>
                </div>

                <HeadingTag className="font-display text-3xl sm:text-4xl lg:text-[50px] lg:leading-[1.12] font-bold text-white text-balance tracking-tight drop-shadow-sm">
                  {slide.headline[lang]}
                </HeadingTag>

                <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-xl">
                  {slide.body[lang]}
                </p>

                {/* Primary & Secondary CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    tabIndex={active ? 0 : -1}
                    onClick={() => handlePrimaryClick(slide)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-light-primary hover:bg-[#136B52] border border-emerald-300/35 text-white text-sm font-bold transition-colors whitespace-nowrap shadow-lg"
                  >
                    <span>{slide.primaryCta.text[lang]}</span>
                    <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    tabIndex={active ? 0 : -1}
                    onClick={() => onNavigate(slide.secondaryCta.target)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-white/12 hover:bg-white/22 backdrop-blur-md text-white border border-white/40 text-sm font-bold transition-colors whitespace-nowrap"
                  >
                    {renderSecondaryIcon(slide.secondaryCta.icon)}
                    <span>{slide.secondaryCta.text[lang]}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Floating Transparency Glass Badge (preserves Slide 1 UK #14892034 standard) */}
        <div className="shrink-0 lg:self-end rounded-xl bg-black/40 backdrop-blur-md border border-white/25 p-4 sm:p-5 flex items-center justify-between gap-5 max-w-sm lg:max-w-xs shadow-lg">
          <div className="flex flex-col min-w-0">
            <span className="text-xs font-bold text-[#F3D79B]">
              {activeSlide.captionEyebrow[lang]}
            </span>
            <span className="font-bold text-sm sm:text-base text-white mt-0.5 leading-snug">
              {activeSlide.captionTitle[lang]}
            </span>
          </div>
          <span className="font-mono text-xs font-semibold text-[#002117] bg-[#B2F0D5] px-2.5 py-1 rounded tabular-nums whitespace-nowrap shrink-0">
            {activeSlide.badge}
          </span>
        </div>
      </div>

      {/* Bottom Glass Navigation Bar: Slide Pills + Progress + Play/Pause */}
      <div className="relative z-30 border-t border-white/15 bg-black/30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label={isAr ? 'اختيار الشريحة' : 'Select hero slide'}
            className="flex flex-wrap items-center gap-2"
          >
            {SLIDES.map((slide, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => goTo(idx)}
                  className={`relative overflow-hidden px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-white/20 text-white border-white/70'
                      : 'bg-white/5 text-white/75 border-white/20 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span className="font-mono text-[10px] opacity-80 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{slide.label[lang]}</span>
                  </span>
                  {active && (
                    <span
                      key={`progress-${activeIndex}`}
                      aria-hidden="true"
                      className={`carousel-progress-bar absolute inset-x-0 bottom-0 h-0.5 bg-[#B2F0D5] ${
                        !isPlaying ? 'kb-paused' : ''
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={
                isPlaying
                  ? isAr
                    ? 'إيقاف الحركة'
                    : 'Pause background motion'
                  : isAr
                    ? 'تشغيل الحركة'
                    : 'Play background motion'
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition-colors"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isAr ? 'إيقاف' : lang === 'fr' ? 'Pause' : 'Pause'}</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isAr ? 'تشغيل' : lang === 'fr' ? 'Lire' : 'Play'}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handlePrev}
              aria-label={isAr ? 'الشريحة السابقة' : 'Previous slide'}
              className="w-8 h-8 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <PrevIcon className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={isAr ? 'الشريحة التالية' : 'Next slide'}
              className="w-8 h-8 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <NextIcon className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
