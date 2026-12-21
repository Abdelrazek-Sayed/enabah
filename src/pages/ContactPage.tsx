import { FormEvent, useState } from 'react';
import { FAQS } from '../data/amanaData';
import { Lang, PageRoute, UserProfile } from '../types';

interface ContactPageProps {
  lang: Lang;
  user: UserProfile;
  onLogin: (profile: UserProfile) => void;
  onNavigate: (route: PageRoute) => void;
}

export function ContactPage({ lang, user, onLogin, onNavigate }: ContactPageProps) {
  const isAr = lang === 'ar';
  const isFr = lang === 'fr';

  const [loginName, setLoginName] = useState(user.name);
  const [loginCountry, setLoginCountry] = useState(user.country);
  const [loginEmail, setLoginEmail] = useState(user.email);
  const [loginSuccess, setLoginSuccess] = useState(false);

  const [contactSuccess, setContactSuccess] = useState(false);
  const [legalTab, setLegalTab] = useState<'terms' | 'privacy'>('terms');

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    onLogin({
      name: loginName.trim() || 'Tariq Al-Mansoor',
      country: loginCountry,
      email: loginEmail.trim(),
      signedIn: true,
    });
    setLoginSuccess(true);
  };

  const handleContact = (e: FormEvent) => {
    e.preventDefault();
    setContactSuccess(true);
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-10">
      {/* Login + Contact */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 flex flex-col gap-5">
          <div>
            <span className="text-xs font-bold text-light-secondary">
              {isAr ? 'بوابة الحسابات' : 'Account Portal'}
            </span>
            <h1 className="font-headline text-2xl font-bold text-light-on-surface mt-1">
              {isAr
                ? 'تسجيل الدخول / إنشاء حساب'
                : isFr
                  ? 'Connexion / Créer un compte'
                  : 'Sign In / Create Account'}
            </h1>
            <p className="text-sm text-light-on-surface-variant mt-1">
              {isAr
                ? 'أدخل بياناتك لمتابعة طلباتك الفردية والعائلية واستعراض صكوكك.'
                : 'Enter your details to access your individual and family ritual vault.'}
            </p>
          </div>
          <form onSubmit={handleLogin} className="flex flex-col gap-3.5">
            <label className="flex flex-col gap-1">
              <span className="text-xs font-bold text-light-on-surface">
                {isAr ? 'الاسم الكامل' : 'Full Name'}
              </span>
              <input
                type="text"
                required
                value={loginName}
                onChange={(e) => setLoginName(e.target.value)}
                className="px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface text-sm"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs font-bold text-light-on-surface">
                {isAr ? 'البلد' : 'Country'}
              </span>
              <select
                value={loginCountry}
                onChange={(e) => setLoginCountry(e.target.value)}
                className="px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface text-sm"
              >
                <option value="United Kingdom">United Kingdom (UK)</option>
                <option value="France">France</option>
                <option value="Saudi Arabia">Saudi Arabia</option>
                <option value="United Arab Emirates">United Arab Emirates</option>
              </select>
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs font-bold text-light-on-surface">
                {isAr ? 'البريد الإلكتروني' : 'Email Address'}
              </span>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface text-sm"
              />
            </label>
            <button
              type="submit"
              className="mt-1 py-2.5 rounded bg-light-primary text-light-on-primary text-sm font-bold hover:bg-success transition-colors"
            >
              {isAr ? 'دخول إلى حسابي' : isFr ? 'Accéder à mon compte' : 'Enter My Dashboard'}
            </button>
            {loginSuccess && (
              <div className="p-3 rounded bg-success-container text-on-success-container text-xs font-bold flex items-center justify-between gap-2">
                <span>
                  {isAr
                    ? 'تم تسجيل الدخول وتحديث بيانات حسابك.'
                    : 'Profile updated and signed in.'}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('dashboard')}
                  className="underline whitespace-nowrap"
                >
                  {isAr ? 'فتح لوحة حسابي' : 'Open Vault'}
                </button>
              </div>
            )}
          </form>
        </div>

        <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 flex flex-col gap-5">
          <div>
            <span className="text-xs font-bold text-light-secondary">
              {isAr ? 'التواصل والتنبيهات الموسمية' : 'Direct Support & Alerts'}
            </span>
            <h2 className="font-headline text-2xl font-bold text-light-on-surface mt-1">
              {isAr ? 'تواصل معنا' : isFr ? 'Contactez-nous' : 'Contact Us'}
            </h2>
            <p className="text-sm text-light-on-surface-variant mt-1">
              {isAr
                ? 'استفسر عن أي نسك أو اطلب الانضمام لقائمة التذكير بالمواسم والمشاريع الجديدة.'
                : 'Ask about any ritual delegation or subscribe to seasonal Dhul Hijjah and Ramadan reminders.'}
            </p>
          </div>
          <form onSubmit={handleContact} className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <input
              type="text"
              required
              placeholder={isAr ? 'الاسم الكامل' : 'Full Name'}
              className="px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface text-sm"
            />
            <input
              type="text"
              required
              placeholder={isAr ? 'البلد' : 'Country'}
              className="px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface text-sm"
            />
            <input
              type="email"
              required
              placeholder={isAr ? 'البريد الإلكتروني' : 'Email Address'}
              className="px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface text-sm"
            />
            <input
              type="tel"
              required
              placeholder={isAr ? 'رقم الهاتف / واتساب' : 'Phone / WhatsApp Number'}
              className="px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface text-sm"
            />
            <textarea
              rows={3}
              required
              placeholder={isAr ? 'رسالتك أو استفسارك...' : 'Your message or question...'}
              className="sm:col-span-2 px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface text-sm"
            />
            <label className="sm:col-span-2 flex items-center gap-2.5 text-sm text-light-on-surface-variant">
              <input type="checkbox" defaultChecked className="accent-[#0D4F3C]" />
              <span>
                {isAr
                  ? 'أوافق على استلام تذكيرات المواسم (ذو الحجة ورمضان) والمشروعات الجديدة.'
                  : 'Send me seasonal reminders for Dhul Hijjah, Ramadan, and new verified projects.'}
              </span>
            </label>
            <button
              type="submit"
              className="sm:col-span-2 py-2.5 rounded bg-light-primary text-light-on-primary text-sm font-bold hover:bg-success transition-colors"
            >
              {isAr ? 'إرسال الرسالة' : isFr ? 'Envoyer le message' : 'Send Message'}
            </button>
            {contactSuccess && (
              <p className="sm:col-span-2 p-3 rounded bg-success-container text-on-success-container text-xs font-bold">
                {isAr
                  ? 'تم استلام رسالتك، وسيرد عليك فريق إنابة عبر واتساب أو البريد.'
                  : 'Message received. Our London & Makkah coordinators will reply shortly.'}
              </p>
            )}
          </form>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 flex flex-col gap-4">
        <div>
          <span className="text-xs font-bold text-light-secondary">
            {isAr ? 'دليل العملاء' : 'Client Guide'}
          </span>
          <h2 className="font-headline text-2xl font-bold text-light-on-surface mt-1">
            {isAr ? 'الأسئلة الشائعة' : isFr ? 'Questions fréquentes' : 'Frequently Asked Questions'}
          </h2>
        </div>
        <div className="divide-y divide-light-outline-variant">
          {FAQS.map((faq, idx) => (
            <details key={idx} open={idx === 0} className="py-4 group">
              <summary className="font-bold text-base text-light-primary cursor-pointer list-none flex items-center justify-between gap-4">
                <span>{faq.q[lang]}</span>
                <span className="text-light-on-surface-variant text-lg leading-none group-open:rotate-45 transition-transform">
                  +
                </span>
              </summary>
              <p className="text-sm text-light-on-surface-variant mt-2.5 leading-relaxed max-w-4xl">
                {faq.a[lang]}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Legal Tabs */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 flex flex-col gap-5">
        <div className="flex flex-wrap items-center gap-2 border-b border-light-outline-variant pb-4">
          <button
            type="button"
            onClick={() => setLegalTab('terms')}
            className={`px-4 py-2 rounded text-sm font-bold transition-colors ${
              legalTab === 'terms'
                ? 'bg-light-primary text-light-on-primary'
                : 'border border-light-outline-variant text-light-on-surface hover:border-light-primary'
            }`}
          >
            {isAr ? 'الشروط والأحكام' : isFr ? 'Conditions générales' : 'Terms & Conditions'}
          </button>
          <button
            type="button"
            onClick={() => setLegalTab('privacy')}
            className={`px-4 py-2 rounded text-sm font-bold transition-colors ${
              legalTab === 'privacy'
                ? 'bg-light-primary text-light-on-primary'
                : 'border border-light-outline-variant text-light-on-surface hover:border-light-primary'
            }`}
          >
            {isAr ? 'سياسة الخصوصية' : isFr ? 'Confidentialité' : 'Privacy Policy'}
          </button>
        </div>

        {legalTab === 'terms' ? (
          <div className="text-sm text-light-on-surface-variant leading-relaxed flex flex-col gap-2.5 max-w-4xl">
            <p>
              1. {isAr
                ? 'تخضع جميع الطلبات لأحكام عقد السَلَم المعتمد من المستشار الشرعي والقانون الإنجليزي لشركة Enabah Delegation Services Ltd.'
                : 'All delegations are governed by our Sharia-approved Salam Contract under the laws of England & Wales (Enabah Delegation Services Ltd, UK Co. No. 14892034).'}
            </p>
            <p>
              2. {isAr
                ? 'يلتزم الموكِّل بدفع كامل الثمن عند التعاقد، وتلتزم الشركة بالتنفيذ في الوقت الشرعي والبلد المحدد وإرسال التوثيق.'
                : 'Full Salam capital is paid upfront into segregated escrow; Enabah binds itself to execute within the contracted timeframe and provide timestamped proof.'}
            </p>
          </div>
        ) : (
          <div className="text-sm text-light-on-surface-variant leading-relaxed flex flex-col gap-2.5 max-w-4xl">
            <p>
              1. {isAr
                ? 'تُحفظ بيانات العملاء (الاسم، الإيميل، رقم واتساب) وفق معايير حماية البيانات البريطانية (UK GDPR) ولا تُباع لأي طرف ثالث.'
                : 'Client records (name, email, WhatsApp) are safeguarded under UK GDPR standards and never sold or shared with third-party marketers.'}
            </p>
            <p>
              2. {isAr
                ? 'لا تُنشر مقاطع الفيديو في قناة يوتيوب أو قسم الشهادات إلا بعد موافقة صريحة من العميل.'
                : 'No testimonial video is published on YouTube or publicly displayed without explicit written client permission.'}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
