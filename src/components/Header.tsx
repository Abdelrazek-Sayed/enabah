import { useState } from 'react';
import { Menu, UserCircle2, X } from 'lucide-react';
import { Lang, PageRoute, UserProfile } from '../types';

interface HeaderProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  route: PageRoute;
  onNavigate: (route: PageRoute) => void;
  user: UserProfile;
}

const LABELS = {
  en: {
    brand: 'Enabah | إنابة',
    about: 'About Us',
    services: 'Services',
    governance: 'Governance',
    verify: 'Verify Deed',
    testimonials: 'Testimonials',
    account: 'My Account',
    contact: 'Contact & FAQ',
    referral: 'Refer a Friend',
    admin: 'Admin Ops',
  },
  ar: {
    brand: 'إنابة | Enabah',
    about: 'من نحن',
    services: 'مشروعاتنا',
    governance: 'الحوكمة',
    verify: 'التحقق',
    testimonials: 'الشهادات',
    account: 'حسابي',
    contact: 'تواصل معنا',
    referral: 'أرسل لصديق',
    admin: 'لوحة الإدارة',
  },
  fr: {
    brand: 'Enabah | إنابة',
    about: 'À propos',
    services: 'Services',
    governance: 'Gouvernance',
    verify: 'Vérifier',
    testimonials: 'Témoignages',
    account: 'Mon Compte',
    contact: 'Contact & FAQ',
    referral: 'Parrainage',
    admin: 'Admin Ops',
  },
};

export function Header({ lang, onLangChange, route, onNavigate, user }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = LABELS[lang];

  const primaryNav: { id: PageRoute; label: string }[] = [
    { id: 'about', label: t.about },
    { id: 'catalog', label: t.services },
    { id: 'governance', label: t.governance },
    { id: 'verify', label: t.verify },
    { id: 'testimonials', label: t.testimonials },
  ];

  const go = (target: PageRoute) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest border-b border-light-outline-variant no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        {/* Zone 1: Brand mark + single-line wordmark */}
        <button
          type="button"
          onClick={() => go('home')}
          className="flex items-center gap-3 shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 rounded"
        >
          <span className="w-10 h-10 rounded bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
            <svg
              className="w-6 h-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              aria-hidden="true"
            >
              <path
                d="M12 2L14.9 6.1L19.8 5.2L18.9 10.1L23 13L18.9 15.9L19.8 20.8L14.9 19.9L12 24L9.1 19.9L4.2 20.8L5.1 15.9L1 13L5.1 10.1L4.2 5.2L9.1 6.1L12 2Z"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="13" r="3.5" />
            </svg>
          </span>
          <span className="font-headline text-lg font-bold text-light-primary leading-none">
            {t.brand}
          </span>
        </button>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
          {primaryNav.map((item) => {
            const active =
              route === item.id ||
              (item.id === 'catalog' && (route === 'checkout' || route === 'deed'));
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                className={`text-sm font-bold whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors ${
                  active
                    ? 'text-light-primary border-light-primary'
                    : 'text-light-on-surface border-transparent hover:text-light-primary hover:border-light-outline-variant'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher + Account CTA + Mobile toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded border border-light-outline-variant bg-light-surface p-0.5"
          >
            {(['ar', 'en', 'fr'] as Lang[]).map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onLangChange(code)}
                  className={`px-2 py-1 rounded-sm text-xs font-bold uppercase whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {code}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => go('dashboard')}
            aria-label={t.account}
            className={`inline-flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 rounded text-sm font-bold whitespace-nowrap shrink-0 transition-colors border ${
              route === 'dashboard' || route === 'referral'
                ? 'bg-light-primary text-light-on-primary border-light-primary'
                : 'bg-light-surface-container-lowest text-light-primary border-light-primary hover:bg-light-surface-container-low'
            }`}
          >
            <UserCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline max-w-[130px] truncate">
              {user.signedIn && route === 'dashboard' ? user.name : t.account}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant text-light-on-surface hover:border-light-primary"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-lowest">
          <nav className="max-w-7xl mx-auto px-4 py-4 grid grid-cols-2 gap-2">
            {[
              { id: 'home' as PageRoute, label: lang === 'ar' ? 'الرئيسية' : lang === 'fr' ? 'Accueil' : 'Home' },
              ...primaryNav,
              { id: 'referral' as PageRoute, label: t.referral },
              { id: 'contact' as PageRoute, label: t.contact },
              { id: 'admin' as PageRoute, label: t.admin },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                className={`text-start px-3 py-2.5 rounded text-sm font-bold transition-colors ${
                  route === item.id
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
