import { ExternalLink, Globe, Mail } from 'lucide-react';
import { Lang, PageRoute } from '../types';

interface FooterProps {
  lang: Lang;
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ lang, onNavigate }: FooterProps) {
  const isAr = lang === 'ar';
  const isFr = lang === 'fr';

  return (
    <footer className="bg-light-primary text-light-on-primary border-t border-light-outline-variant pb-24 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5 flex flex-col gap-4">
          <div className="font-headline text-xl font-bold tracking-tight">
            {isAr ? 'إنابة | Enabah' : 'Enabah | إنابة'}
          </div>
          <p className="text-sm text-light-on-primary/90 leading-relaxed max-w-prose">
            <strong className="text-white">Enabah Delegation Services Ltd</strong> ·{' '}
            {isAr
              ? 'شركة بريطانية مسجلة برقم '
              : isFr
                ? 'Société britannique enregistrée n° '
                : 'UK Company Registration No. '}
            <span className="font-mono tabular-nums">14892034</span>
            <br />
            {isAr
              ? 'المكتب المسجل: 71-75 شارع شيلتون، كوفنت غاردن، لندن، WC2H 9JQ.'
              : 'Registered Office: 71-75 Shelton Street, Covent Garden, London, WC2H 9JQ, United Kingdom.'}
            <br />
            {isAr
              ? 'المستشار الشرعي المستقل: الشيخ د. عبدالله الحارثي (معتمد AAOIFI).'
              : isFr
                ? 'Conseiller Charia indépendant : Cheikh Dr Abdullah Al-Harthi (Certifié AAOIFI).'
                : 'Independent Sharia Advisor: Sheikh Dr. Abdullah Al-Harthi (AAOIFI Certified).'}
          </p>
          <button
            type="button"
            onClick={() => onNavigate('governance')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-light-secondary-container underline underline-offset-4 hover:text-white w-fit transition-colors"
          >
            <span>
              {isAr
                ? 'اقرأ عقد السلم الموحد'
                : isFr
                  ? 'Lire le contrat Salam'
                  : 'Read the Salam Contract (عقد السلم)'}
            </span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="md:col-span-3 flex flex-col gap-2.5 text-sm">
          <h3 className="font-bold text-base mb-1">
            {isAr ? 'المنصة' : isFr ? 'Plateforme' : 'Platform'}
          </h3>
          <button type="button" onClick={() => onNavigate('catalog')} className="text-start text-light-on-primary/85 hover:text-white transition-colors">
            {isAr ? 'مشروعاتنا العشر والأحكام الشرعية' : isFr ? 'Les 10 services & avis juridiques' : 'All 10 Services & Sharia Rulings'}
          </button>
          <button type="button" onClick={() => onNavigate('verify')} className="text-start text-light-on-primary/85 hover:text-white transition-colors">
            {isAr ? 'بوابة التحقق من الصكوك' : isFr ? 'Portail de vérification' : 'Certificate Verification Portal'}
          </button>
          <button type="button" onClick={() => onNavigate('dashboard')} className="text-start text-light-on-primary/85 hover:text-white transition-colors">
            {isAr ? 'حساب العميل والعائلة' : isFr ? 'Tableau de bord client & famille' : 'Customer & Family Dashboard'}
          </button>
          <button type="button" onClick={() => onNavigate('referral')} className="text-start text-light-on-primary/85 hover:text-white transition-colors">
            {isAr ? 'أرسل لصديق ونظام النقاط' : isFr ? 'Parrainage & récompenses' : 'Refer a Friend & Rewards'}
          </button>
          <button type="button" onClick={() => onNavigate('testimonials')} className="text-start text-light-on-primary/85 hover:text-white transition-colors">
            {isAr ? 'شهادات عملائنا (يوتيوب)' : isFr ? 'Témoignages clients' : 'Customer Testimonials'}
          </button>
        </div>

        <div className="md:col-span-4 flex flex-col gap-2.5 text-sm">
          <h3 className="font-bold text-base mb-1">
            {isAr ? 'الحوكمة والعمليات' : isFr ? 'Gouvernance & Support' : 'Governance & Operations'}
          </h3>
          <button type="button" onClick={() => onNavigate('governance')} className="text-start text-light-on-primary/85 hover:text-white transition-colors">
            {isAr ? 'الشركاء والحوكمة الشرعية' : isFr ? 'Partenaires & gouvernance Charia' : 'Partners & Sharia Governance'}
          </button>
          <button type="button" onClick={() => onNavigate('about')} className="text-start text-light-on-primary/85 hover:text-white transition-colors">
            {isAr ? 'من نحن والمؤسسون' : isFr ? 'À propos & fondateurs' : 'About Us & Founders'}
          </button>
          <button type="button" onClick={() => onNavigate('contact')} className="text-start text-light-on-primary/85 hover:text-white transition-colors">
            {isAr ? 'تواصل معنا، الأسئلة الشائعة والسياسات' : isFr ? 'Contact, FAQ & mentions légales' : 'Contact, Login, FAQ & Legal'}
          </button>
          <button type="button" onClick={() => onNavigate('deed')} className="text-start text-light-on-primary/85 hover:text-white transition-colors">
            {isAr ? 'نموذج صك قبول الطلب والرسالة' : isFr ? 'Aperçu d’acte & e-mail' : 'Order Email & Acceptance Deed'}
          </button>
          <button type="button" onClick={() => onNavigate('admin')} className="text-start text-light-secondary-container/95 hover:text-white transition-colors">
            {isAr ? 'لوحة الإدارة ومولّد الشهادات' : isFr ? 'Console opérations admin' : 'Admin Operations & Certificates'}
          </button>
          <div className="flex items-center gap-4 pt-3 text-light-on-primary/80">
            <button type="button" onClick={() => onNavigate('contact')} aria-label="Email Enabah Support" className="hover:text-white">
              <Mail className="w-4 h-4" />
            </button>
            <button type="button" onClick={() => onNavigate('verify')} aria-label="Public Registry" className="hover:text-white">
              <Globe className="w-4 h-4" />
            </button>
            <span className="text-xs opacity-80">© 2026 Enabah Delegation Services Ltd</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
