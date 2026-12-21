import { useRef, useState } from 'react';
import { BookOpen } from 'lucide-react';
import { SERVICES } from '../data/amanaData';
import { Lang, ServiceCategory } from '../types';
import { SmartImage } from '../components/SmartImage';

interface CatalogPageProps {
  lang: Lang;
  onSelectService: (serviceId: string) => void;
}

export function CatalogPage({ lang, onSelectService }: CatalogPageProps) {
  const [category, setCategory] = useState<'all' | ServiceCategory>('all');
  const [activeRulingId, setActiveRulingId] = useState<string>(SERVICES[0].id);
  const rulingRef = useRef<HTMLElement>(null);

  const isAr = lang === 'ar';
  const isFr = lang === 'fr';

  const visibleServices = SERVICES.filter(
    (svc) => category === 'all' || svc.category === category,
  );
  const activeRuling =
    SERVICES.find((s) => s.id === activeRulingId) ?? SERVICES[0];

  const handleOpenRuling = (serviceId: string) => {
    setActiveRulingId(serviceId);
    rulingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const tabs: { id: 'all' | ServiceCategory; label: string }[] = [
    {
      id: 'all',
      label: isAr ? 'الكل (10)' : isFr ? 'Tous (10)' : 'All (10)',
    },
    {
      id: 'ritual',
      label: isAr ? 'المناسك (4)' : isFr ? 'Rites (4)' : 'Rituals (4)',
    },
    {
      id: 'expiation',
      label: isAr
        ? 'الكفارات والإطعام (3)'
        : isFr
          ? 'Expiations & Repas (3)'
          : 'Expiation & Feeding (3)',
    },
    {
      id: 'relief',
      label: isAr
        ? 'المشاريع والإغاثة (3)'
        : isFr
          ? 'Projets & Secours (3)'
          : 'Relief Projects (3)',
    },
  ];

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-10">
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-bold text-light-secondary">
            {isAr
              ? 'كتالوج المناسك والصدقات الكامل'
              : isFr
                ? 'Catalogue complet des rites & œuvres'
                : 'Complete Ritual & Charity Catalog'}
          </span>
          <h1 className="font-headline text-3xl sm:text-4xl font-bold text-light-primary text-balance">
            {isAr
              ? 'جميع خدمات إنابة العشر والأحكام الشرعية'
              : isFr
                ? 'Les 10 Services Enabah & Avis Juridiques'
                : 'All 10 Enabah Services & Sharia Rulings'}
          </h1>
          <p className="text-sm sm:text-base text-light-on-surface-variant max-w-2xl">
            {isAr
              ? 'كل نافذة تتيح لك معرفة التفاصيل والبلد المستفيد والسعر الابتدائي، مع إمكانية فتح مقال «تعرف على الحكم الشرعي» لكل نسك قبل التوكيل.'
              : isFr
                ? 'Consultez les détails, pays d’exécution, tarifs de départ et l’avis juridique certifié avant toute délégation.'
                : 'Review execution countries, starting prices, and verified Sharia rulings for each ritual before signing your Salam Contract.'}
          </p>
        </div>

        <div
          className="flex flex-wrap gap-1.5 p-1 bg-light-surface-container-low rounded-lg border border-light-outline-variant w-fit"
          role="group"
          aria-label="Filter service categories"
        >
          {tabs.map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
                className={`px-3.5 py-2 rounded-md text-xs font-bold whitespace-nowrap transition-colors ${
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
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {visibleServices.map((svc) => {
          const isRulingActive = activeRuling.id === svc.id;
          return (
            <article
              key={svc.id}
              className={`bg-light-surface-container-lowest border rounded-xl overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-md ${
                isRulingActive
                  ? 'border-light-primary ring-1 ring-light-primary/20'
                  : 'border-light-outline-variant'
              }`}
            >
              <div>
                <div className="h-44 overflow-hidden bg-light-surface-container-low">
                  <SmartImage
                    src={svc.image}
                    alt={svc.title[lang]}
                    className="w-full h-full object-cover"
                    fallbackIcon={svc.fallbackIcon}
                    fallbackLabel={svc.title[lang]}
                  />
                </div>
                <div className="p-5 flex flex-col gap-2">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-headline text-lg font-bold text-light-on-surface leading-snug">
                      {svc.index}. {svc.title[lang]}
                    </h2>
                    <span className="font-mono text-sm font-semibold text-light-primary tabular-nums shrink-0">
                      £{svc.basePrice}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-light-secondary font-bold">
                    <span>{svc.locationLabel[lang]}</span>
                    <span aria-hidden="true" className="text-light-outline-variant">·</span>
                    <span>{svc.proofLabel[lang]}</span>
                  </div>
                  <p className="text-sm text-light-on-surface-variant leading-relaxed">
                    {svc.shortDesc[lang]}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-light-outline-variant flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onSelectService(svc.id)}
                  className="flex-1 py-2.5 px-3 rounded bg-light-primary text-light-on-primary text-xs font-bold hover:bg-success transition-colors whitespace-nowrap"
                >
                  {isAr ? 'اطلب الخدمة' : isFr ? 'Déléguer' : 'Order Service'}
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenRuling(svc.id)}
                  className="px-3.5 py-2.5 rounded border border-light-outline-variant text-xs font-bold text-light-primary hover:border-light-primary transition-colors whitespace-nowrap"
                >
                  {isAr ? 'الحكم الشرعي' : isFr ? 'Avis Charia' : 'Sharia Ruling'}
                </button>
              </div>
            </article>
          );
        })}
      </section>

      {/* Sharia Ruling Article Panel */}
      <section
        ref={rulingRef}
        className="bg-light-surface-container-lowest border-2 border-light-primary rounded-xl p-6 sm:p-8 flex flex-col gap-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-bold text-light-secondary">
            {isAr
              ? 'مقال الحكم الشرعي · مراجعة د. عبدالله الحارثي'
              : isFr
                ? 'Avis juridique · Vérifié par Dr Abdullah Al-Harthi'
                : 'Sharia Ruling Article · Reviewed by Dr. Abdullah Al-Harthi'}
          </span>
          <BookOpen className="w-5 h-5 text-light-primary" aria-hidden="true" />
        </div>
        <h2 className="font-headline text-2xl font-bold text-light-primary">
          {activeRuling.shariaRulingTitle[lang]}
        </h2>
        <p className="text-sm sm:text-base text-light-on-surface-variant leading-relaxed max-w-4xl">
          {activeRuling.shariaRulingBody[lang]}
        </p>
        <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-light-outline-variant">
          <span className="font-mono text-xs text-light-on-surface-variant">
            {activeRuling.shariaSource[lang]}
          </span>
          <button
            type="button"
            onClick={() => onSelectService(activeRuling.id)}
            className="px-4 py-2 rounded bg-light-primary text-light-on-primary text-xs font-bold hover:bg-success transition-colors"
          >
            {isAr
              ? 'توكيل هذه الخدمة الآن'
              : isFr
                ? 'Déléguer ce service'
                : 'Delegate This Service'}
          </button>
        </div>
      </section>
    </div>
  );
}
