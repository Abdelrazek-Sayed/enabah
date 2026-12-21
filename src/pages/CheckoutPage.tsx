import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Download,
  Lock,
  MessageCircle,
  ShieldCheck,
  X,
} from 'lucide-react';
import { SERVICES } from '../data/amanaData';
import { Lang, OrderRecord, PageRoute, UserProfile } from '../types';
import { SmartImage } from '../components/SmartImage';

interface CheckoutPageProps {
  lang: Lang;
  serviceId: string;
  user: UserProfile;
  activeVoucher: string | null;
  onCreateOrder: (order: OrderRecord) => void;
  onNavigate: (route: PageRoute) => void;
  onOpenDeed: (order: OrderRecord) => void;
  onSelectService: (serviceId: string) => void;
}

export function CheckoutPage({
  lang,
  serviceId,
  user,
  activeVoucher,
  onCreateOrder,
  onNavigate,
  onOpenDeed,
  onSelectService,
}: CheckoutPageProps) {
  const service = SERVICES.find((s) => s.id === serviceId) ?? SERVICES[1];
  const isAr = lang === 'ar';
  const isFr = lang === 'fr';
  const BackIcon = isAr ? ArrowRight : ArrowLeft;
  const NextIcon = isAr ? ArrowLeft : ArrowRight;

  const [stage, setStage] = useState<'detail' | 'checkout' | 'deed'>('detail');
  const [countryId, setCountryId] = useState(service.countries[0].id);
  const [optionId, setOptionId] = useState(service.options[0].id);
  const [shariaOpen, setShariaOpen] = useState(false);

  // Checkout form fields
  const [fullName, setFullName] = useState(user.name || 'Tariq Al-Mansoor');
  const [countryRes, setCountryRes] = useState(user.country || 'United Kingdom');
  const [email, setEmail] = useState(user.email || 'tariq.mansoor@example.co.uk');
  const [phone, setPhone] = useState('+44 7700 900412');
  const [beneficiary, setBeneficiary] = useState(
    isAr
      ? 'عن طارق المنصور وعائلته'
      : 'On behalf of Tariq Al-Mansoor and family',
  );
  const [privacyMasked, setPrivacyMasked] = useState(false);
  const [salamAccepted, setSalamAccepted] = useState(true);
  const [voucherInput, setVoucherInput] = useState(activeVoucher ?? '');
  const [voucherApplied, setVoucherApplied] = useState(Boolean(activeVoucher));
  const [createdOrder, setCreatedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    setCountryId(service.countries[0].id);
    setOptionId(service.options[0].id);
    setStage('detail');
    setCreatedOrder(null);
  }, [service.id]);

  const selectedCountry =
    service.countries.find((c) => c.id === countryId) ?? service.countries[0];
  const selectedOption =
    service.options.find((o) => o.id === optionId) ?? service.options[0];

  const subtotal = selectedOption.price + selectedCountry.surcharge;
  const discount =
    voucherApplied && voucherInput.trim().toUpperCase() === 'ENABAH25-REF'
      ? Math.min(25, Math.max(0, subtotal - 5))
      : 0;
  const total = subtotal - discount;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const randomNum = Math.floor(10000 + Math.random() * 89999);
    const now = new Date();
    const order: OrderRecord = {
      id: `ENB-2026-UK-${randomNum}`,
      serviceId: service.id,
      serviceTitle: service.title,
      optionLabel: selectedOption.label,
      countryLabel: selectedCountry.label,
      delegatorName: fullName.trim() || 'Tariq Al-Mansoor',
      beneficiaryName: beneficiary.trim() || fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      amount: total,
      discountApplied: discount,
      year: 2026,
      hijriYear: '1447 AH',
      dateUtc: now.toISOString().replace('T', ' ').slice(0, 16) + ' UTC',
      status: 'pending_video',
      scope: 'mine',
      privacyMasked,
      videoReady: false,
      thumbnail: service.image,
    };
    onCreateOrder(order);
    setCreatedOrder(order);
    setStage('deed');
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex flex-col gap-8">
      {/* Top Flow Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-light-outline-variant pb-4">
        <button
          type="button"
          onClick={() => onNavigate('catalog')}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-light-primary hover:underline"
        >
          <BackIcon className="w-4 h-4" aria-hidden="true" />
          <span>
            {isAr
              ? 'العودة لجميع الخدمات'
              : isFr
                ? 'Retour aux services'
                : 'Back to All Services'}
          </span>
        </button>

        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Checkout flow stages">
          {(
            [
              {
                id: 'detail' as const,
                label: isAr
                  ? '1. تفاصيل الخدمة'
                  : isFr
                    ? '1. Détail'
                    : '1. Service Detail',
              },
              {
                id: 'checkout' as const,
                label: isAr
                  ? '2. دفع عقد السلم'
                  : isFr
                    ? '2. Paiement Salam'
                    : '2. Salam Checkout',
              },
              {
                id: 'deed' as const,
                label: isAr
                  ? '3. صك القبول'
                  : isFr
                    ? '3. Acte d’acceptation'
                    : '3. Acceptance Deed',
              },
            ] as const
          ).map((step) => {
            const active = stage === step.id;
            const disabled = step.id === 'deed' && !createdOrder;
            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={active}
                disabled={disabled}
                onClick={() => setStage(step.id)}
                className={`px-3.5 py-2 rounded text-xs font-bold transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-light-primary text-light-on-primary'
                    : disabled
                      ? 'bg-light-surface-container-low border border-light-outline-variant text-light-outline cursor-not-allowed'
                      : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary'
                }`}
              >
                {step.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Service Selector Row */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="font-bold text-light-on-surface-variant">
          {isAr ? 'تبديل الخدمة:' : isFr ? 'Changer de service :' : 'Switch service:'}
        </span>
        {SERVICES.slice(0, 6).map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => onSelectService(s.id)}
            className={`px-2.5 py-1 rounded border font-bold transition-colors whitespace-nowrap ${
              s.id === service.id
                ? 'bg-light-primary-container border-light-primary text-light-on-primary-container'
                : 'bg-light-surface-container-lowest border-light-outline-variant text-light-on-surface-variant hover:border-light-primary'
            }`}
          >
            {s.title[lang].split('(')[0].trim()}
          </button>
        ))}
      </div>

      {/* STAGE 1: Service Detail */}
      {stage === 'detail' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="rounded-xl overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
              <div className="h-72 overflow-hidden bg-light-surface-container-low">
                <SmartImage
                  src={service.image}
                  alt={service.title[lang]}
                  className="w-full h-full object-cover"
                  fallbackIcon={service.fallbackIcon}
                  fallbackLabel={service.title[lang]}
                />
              </div>
              <div className="p-6 sm:p-8 flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-light-secondary">
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {isAr
                        ? 'موثق بعقد السلم الشرعي'
                        : isFr
                          ? 'Vérifié sous Contrat Salam'
                          : 'Salam Contract Verified'}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setShariaOpen(true)}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-light-primary underline underline-offset-4 hover:text-success"
                  >
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {isAr
                        ? 'تعرف على الحكم الشرعي'
                        : isFr
                          ? 'Lire l’avis juridique'
                          : 'Learn the Sharia Ruling'}
                    </span>
                  </button>
                </div>
                <h1 className="font-headline text-2xl sm:text-4xl font-bold text-light-on-surface text-balance">
                  {service.title[lang]}
                </h1>
                <p className="text-base text-light-on-surface-variant leading-relaxed">
                  {service.fullDesc[lang]}
                </p>
              </div>
            </div>

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex flex-col gap-4">
              <h2 className="font-headline text-xl font-bold text-light-on-surface">
                {isAr
                  ? 'بروتوكول التنفيذ الموثق'
                  : isFr
                    ? 'Protocole d’exécution vérifié'
                    : 'Verified Execution Protocol'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-light-surface border border-light-outline-variant flex flex-col gap-1.5">
                  <span className="text-xs font-bold text-light-secondary">
                    {isAr ? 'الخطوة 1 · التحقق' : isFr ? 'Étape 1 · Contrôle' : 'Step 1 · Pre-Audit'}
                  </span>
                  <p className="text-xs text-light-on-surface-variant leading-relaxed">
                    {isAr
                      ? 'فحص المواصفات الشرعية والصلاحية الكاملة قبل التوقيت الشرعي.'
                      : 'Specifications, fitness, and field scholar assignment audited prior to execution.'}
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-light-surface border border-light-outline-variant flex flex-col gap-1.5">
                  <span className="text-xs font-bold text-light-secondary">
                    {isAr ? 'الخطوة 2 · التوثيق' : isFr ? 'Étape 2 · Preuve' : 'Step 2 · Filmed Proof'}
                  </span>
                  <p className="text-xs text-light-on-surface-variant leading-relaxed">
                    {isAr
                      ? 'مقطع فيديو واضح يوثق التسمية واسم المستفيد ورقم طلبك الخاص.'
                      : 'Full HD recording announces the intention, beneficiary name, and your Order ID.'}
                  </p>
                </div>
                <div className="p-4 rounded-lg bg-light-surface border border-light-outline-variant flex flex-col gap-1.5">
                  <span className="text-xs font-bold text-light-secondary">
                    {isAr ? 'الخطوة 3 · الصك' : isFr ? 'Étape 3 · Certificat' : 'Step 3 · Sealed Deed'}
                  </span>
                  <p className="text-xs text-light-on-surface-variant leading-relaxed">
                    {isAr
                      ? 'إصدار شهادة رقمية برمز QR وإرسال رابط الفيديو عبر واتساب.'
                      : 'Digital Certificate and WhatsApp video link delivered to your vault within 24 hours.'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Configuration Sidebar */}
          <aside className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-bold text-light-secondary">
                {isAr ? 'تخصيص التوكيل' : isFr ? 'Configurer la délégation' : 'Configure Delegation'}
              </span>
              <h2 className="font-headline text-2xl font-bold text-light-on-surface">
                {service.optionLabel[lang]}
              </h2>
            </div>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-bold text-light-on-surface">
                {isAr ? 'بلد التنفيذ' : isFr ? 'Pays d’exécution' : 'Execution Country'}
              </span>
              <select
                value={countryId}
                onChange={(e) => setCountryId(e.target.value)}
                className="w-full px-4 py-2.5 rounded bg-light-surface border border-light-outline-variant text-light-on-surface text-sm focus:border-light-primary"
              >
                {service.countries.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label[lang]}
                  </option>
                ))}
              </select>
            </label>

            <div className="flex flex-col gap-2">
              <span className="text-sm font-bold text-light-on-surface">
                {service.optionLabel[lang]}
              </span>
              <div className="grid grid-cols-1 gap-2.5">
                {service.options.map((opt) => {
                  const selected = opt.id === optionId;
                  return (
                    <label
                      key={opt.id}
                      className={`flex items-center justify-between gap-3 p-4 rounded-lg border cursor-pointer transition-colors ${
                        selected
                          ? 'border-light-primary bg-light-surface'
                          : 'border-light-outline-variant bg-light-surface-container-lowest hover:border-light-outline'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="service-option"
                          checked={selected}
                          onChange={() => setOptionId(opt.id)}
                          className="text-light-primary focus:ring-light-primary accent-[#0D4F3C]"
                        />
                        <span className="font-bold text-sm text-light-on-surface">
                          {opt.label[lang]}
                        </span>
                      </span>
                      <span className="font-bold text-sm text-light-primary tabular-nums shrink-0">
                        £{opt.price}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-light-outline-variant flex items-center justify-between">
              <span className="text-sm text-light-on-surface-variant">
                {isAr
                  ? 'إجمالي قيمة عقد السلم'
                  : isFr
                    ? 'Valeur totale du contrat Salam'
                    : 'Total Salam Contract Value'}
              </span>
              <span className="font-headline text-2xl font-bold text-light-primary tabular-nums">
                £{subtotal.toFixed(2)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setStage('checkout')}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-light-primary text-light-on-primary text-sm font-bold hover:bg-success transition-colors"
            >
              <span>
                {isAr
                  ? 'الشراء والتوكيل الآن'
                  : isFr
                    ? 'Déléguer maintenant'
                    : 'Buy / Delegate Now'}
              </span>
              <NextIcon className="w-4 h-4" aria-hidden="true" />
            </button>
          </aside>
        </section>
      )}

      {/* STAGE 2: Salam Checkout */}
      {stage === 'checkout' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-8 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 flex flex-col gap-6"
          >
            <div className="flex flex-col gap-1 border-b border-light-outline-variant pb-4">
              <span className="text-xs font-bold text-light-secondary">
                {isAr
                  ? 'الخطوة 2 من 3 · توكيل ملزم شرعاً وقانوناً'
                  : isFr
                    ? 'Étape 2 sur 3 · Délégation contractuelle'
                    : 'Step 2 of 3 · Legally Binding Delegation'}
              </span>
              <h2 className="font-headline text-2xl font-bold text-light-on-surface">
                {isAr
                  ? 'إتمام دفع عقد السلم'
                  : isFr
                    ? 'Finalisation du contrat Salam'
                    : 'Salam Contract Checkout'}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-bold text-light-on-surface">
                  {isAr ? 'الاسم الكامل' : isFr ? 'Nom complet' : 'Full Name'}
                </span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded bg-light-surface border border-light-outline-variant text-sm focus:border-light-primary"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-bold text-light-on-surface">
                  {isAr ? 'بلد الإقامة' : isFr ? 'Pays de résidence' : 'Country of Residence'}
                </span>
                <input
                  type="text"
                  required
                  value={countryRes}
                  onChange={(e) => setCountryRes(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded bg-light-surface border border-light-outline-variant text-sm focus:border-light-primary"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-bold text-light-on-surface">
                  {isAr ? 'البريد الإلكتروني' : isFr ? 'Adresse e-mail' : 'Email Address'}
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded bg-light-surface border border-light-outline-variant text-sm focus:border-light-primary"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-bold text-light-on-surface">
                  {isAr
                    ? 'رقم الهاتف / واتساب لاستلام الفيديو'
                    : isFr
                      ? 'Téléphone / WhatsApp (Preuve vidéo)'
                      : 'Phone / WhatsApp (for Video Delivery)'}
                </span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded bg-light-surface border border-light-outline-variant text-sm focus:border-light-primary"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-bold text-light-on-surface">
                {isAr
                  ? 'اسم المستفيد والنية'
                  : isFr
                    ? 'Nom du bénéficiaire & Intention (النية)'
                    : 'Beneficiary Name(s) & Intention (النية)'}
              </span>
              <textarea
                rows={2}
                required
                value={beneficiary}
                onChange={(e) => setBeneficiary(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded bg-light-surface border border-light-outline-variant text-sm focus:border-light-primary"
              />
            </label>

            <label className="flex items-start gap-2.5 text-sm text-light-on-surface-variant cursor-pointer">
              <input
                type="checkbox"
                checked={privacyMasked}
                onChange={(e) => setPrivacyMasked(e.target.checked)}
                className="mt-1 accent-[#0D4F3C]"
              />
              <span>
                {isAr
                  ? 'إخفاء اسمي الكامل في بوابة التحقق العامة (وضع الخصوصية).'
                  : isFr
                    ? 'Masquer mon nom complet sur le portail public de vérification.'
                    : 'Mask my full name on the public Certificate Verification Portal (Privacy Mode).'}
              </span>
            </label>

            {/* Mandatory Salam Contract Checkbox */}
            <label className="flex items-start gap-3 p-4 rounded-lg bg-light-surface-container-low border border-light-outline-variant cursor-pointer">
              <input
                type="checkbox"
                required
                checked={salamAccepted}
                onChange={(e) => setSalamAccepted(e.target.checked)}
                className="mt-1 accent-[#0D4F3C]"
              />
              <span className="text-xs sm:text-sm text-light-on-surface leading-relaxed">
                {isAr ? (
                  <>
                    أوافق على شروط{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('governance')}
                      className="text-light-primary underline font-bold"
                    >
                      عقد السلم (Salam Contract)
                    </button>{' '}
                    وأوكل شركة Enabah Delegation Services Ltd بتنفيذ هذا النسك، وأقر بخيارات التعذر الثلاثة.
                  </>
                ) : (
                  <>
                    I agree to the{' '}
                    <button
                      type="button"
                      onClick={() => onNavigate('governance')}
                      className="text-light-primary underline font-bold"
                    >
                      Salam Contract (عقد السلم)
                    </button>{' '}
                    terms, authorizing Enabah Delegation Services Ltd to execute this ritual on my behalf and acknowledging the Three Force Majeure Options.
                  </>
                )}
              </span>
            </label>

            {/* Payment Details */}
            <div className="p-4 sm:p-5 rounded-lg border border-light-outline-variant bg-light-surface flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-sm text-light-on-surface">
                  {isAr ? 'وسيلة الدفع (محاكاة آمنة)' : isFr ? 'Moyen de paiement (Démo)' : 'Payment Method (Secure Demo)'}
                </span>
                <span className="font-mono text-xs text-light-on-surface-variant">
                  256-Bit Encrypted · Stripe UK
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  defaultValue="•••• •••• •••• 4242"
                  aria-label="Card number"
                  className="px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-mono text-sm"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    defaultValue="09/28"
                    aria-label="Expiry"
                    className="px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-mono text-sm"
                  />
                  <input
                    type="text"
                    defaultValue="842"
                    aria-label="CVC"
                    className="px-3.5 py-2.5 rounded bg-light-surface-container-lowest border border-light-outline-variant font-mono text-sm"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-light-primary text-light-on-primary text-sm font-bold hover:bg-success transition-colors"
            >
              <Lock className="w-4 h-4" aria-hidden="true" />
              <span className="tabular-nums">
                {isAr
                  ? `تأكيد عقد السلم ودفع £${total.toFixed(2)}`
                  : isFr
                    ? `Confirmer le Salam & Payer £${total.toFixed(2)}`
                    : `Confirm Salam Contract & Pay £${total.toFixed(2)}`}
              </span>
            </button>
          </form>

          <aside className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex flex-col gap-4">
            <h3 className="font-headline text-xl font-bold text-light-on-surface">
              {isAr ? 'ملخص الطلب' : isFr ? 'Récapitulatif' : 'Order Summary'}
            </h3>
            <div className="flex justify-between gap-2 text-sm">
              <span className="text-light-on-surface-variant">{isAr ? 'الخدمة' : 'Service'}</span>
              <span className="font-bold text-end">{service.title[lang]}</span>
            </div>
            <div className="flex justify-between gap-2 text-sm">
              <span className="text-light-on-surface-variant">{isAr ? 'الباقة' : 'Package'}</span>
              <span className="font-bold text-end">{selectedOption.label[lang]}</span>
            </div>
            <div className="flex justify-between gap-2 text-sm">
              <span className="text-light-on-surface-variant">{isAr ? 'البلد' : 'Country'}</span>
              <span className="text-end">{selectedCountry.label[lang].split('—')[0].trim()}</span>
            </div>
            <div className="flex justify-between gap-2 text-sm">
              <span className="text-light-on-surface-variant">{isAr ? 'رسوم الضمان' : 'Escrow Fee'}</span>
              <span>{isAr ? 'مشمولة' : isFr ? 'Incluse' : 'Included'}</span>
            </div>

            <div className="pt-3 border-t border-light-outline-variant flex flex-col gap-2">
              <span className="text-xs font-bold text-light-on-surface-variant">
                {isAr ? 'كود خصم الإحالة (مثال: ENABAH25-REF)' : 'Referral Voucher (try ENABAH25-REF)'}
              </span>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={voucherInput}
                  onChange={(e) => setVoucherInput(e.target.value)}
                  placeholder="ENABAH25-REF"
                  className="flex-1 min-w-0 px-3 py-2 rounded bg-light-surface border border-light-outline-variant font-mono text-xs"
                />
                <button
                  type="button"
                  onClick={() => setVoucherApplied(true)}
                  className="px-3 py-2 rounded border border-light-primary text-light-primary text-xs font-bold hover:bg-light-surface-container-low whitespace-nowrap"
                >
                  {isAr ? 'تطبيق' : isFr ? 'Appliquer' : 'Apply'}
                </button>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-xs font-bold text-success">
                  <span>{isAr ? 'خصم النقاط' : 'Referral Discount'}</span>
                  <span className="tabular-nums">-£{discount.toFixed(2)}</span>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-light-outline-variant flex justify-between font-bold text-lg text-light-primary">
              <span>{isAr ? 'الإجمالي المستحق' : isFr ? 'Total dû' : 'Total Due'}</span>
              <span className="tabular-nums">£{total.toFixed(2)}</span>
            </div>
          </aside>
        </section>
      )}

      {/* STAGE 3: Instant Acceptance Deed */}
      {stage === 'deed' && createdOrder && (
        <section className="max-w-3xl mx-auto w-full bg-light-surface-container-lowest border-2 border-muted-gold rounded-xl p-6 sm:p-10 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-light-outline-variant pb-5">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-8 h-8 text-light-primary shrink-0" aria-hidden="true" />
              <div>
                <span className="text-xs font-bold text-light-secondary block">
                  {isAr ? 'تأكيد فوري' : isFr ? 'Confirmation immédiate' : 'Instant Confirmation'}
                </span>
                <h2 className="font-headline text-2xl font-bold text-light-on-surface">
                  {isAr
                    ? 'صك قبول الطلب (Order Acceptance Deed)'
                    : isFr
                      ? 'Acte d’acceptation de commande'
                      : 'Order Acceptance Deed (صك قبول الطلب)'}
                </h2>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-warning">
              <Clock className="w-4 h-4" aria-hidden="true" />
              <span>
                {isAr
                  ? 'قيد التنفيذ الميداني'
                  : isFr
                    ? 'Exécution en cours'
                    : 'Execution in Progress'}
              </span>
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-light-surface p-5 rounded-lg border border-light-outline-variant">
            <div>
              <span className="text-xs font-bold text-light-on-surface-variant block">
                {isAr ? 'رقم الطلب' : 'Order ID'}
              </span>
              <span className="font-mono text-sm font-semibold text-light-primary break-all">
                {createdOrder.id}
              </span>
            </div>
            <div>
              <span className="text-xs font-bold text-light-on-surface-variant block">
                {isAr ? 'الموكِّل' : 'Delegator'}
              </span>
              <span className="font-bold text-sm text-light-on-surface">
                {createdOrder.delegatorName}
              </span>
            </div>
            <div>
              <span className="text-xs font-bold text-light-on-surface-variant block">
                {isAr ? 'نوع العقد' : 'Contract Type'}
              </span>
              <span className="font-bold text-sm text-light-on-surface">
                Salam (عقد السلم)
              </span>
            </div>
            <div>
              <span className="text-xs font-bold text-light-on-surface-variant block">
                {isAr ? 'الوقت' : 'Timestamp'}
              </span>
              <span className="font-mono text-xs text-light-on-surface tabular-nums">
                {createdOrder.dateUtc}
              </span>
            </div>
          </div>

          <p className="text-sm sm:text-base text-light-on-surface-variant leading-relaxed">
            {isAr
              ? 'تم توقيع عقد السلم إلكترونياً من شركة Enabah Delegation Services Ltd (UK #14892034) وأُضيف طلبك إلى لوحة حسابك ولوحة العمليات الميدانية.'
              : 'Your Salam Contract has been countersigned by Enabah Delegation Services Ltd (UK #14892034). Your order is now saved to your Customer Dashboard and queued in Admin Operations for video verification.'}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenDeed(createdOrder)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-primary text-light-on-primary text-sm font-bold hover:bg-success transition-colors"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>
                {isAr
                  ? 'عرض الصك والرسالة التلقائية'
                  : isFr
                    ? 'Voir l’acte & e-mail'
                    : 'View Printable Deed & Email'}
              </span>
            </button>
            <a
              href="https://wa.me/442079460912"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-whatsapp-green text-on-whatsapp-green text-sm font-bold hover:opacity-95 transition-opacity"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>
                {isAr
                  ? 'متابعة عبر واتساب'
                  : isFr
                    ? 'Ouvrir WhatsApp'
                    : 'Open WhatsApp Handoff'}
              </span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="text-sm font-bold text-light-primary underline underline-offset-4 hover:text-success"
            >
              {isAr ? 'الانتقال إلى حسابي' : isFr ? 'Aller au tableau de bord' : 'Go to My Dashboard'}
            </button>
          </div>
        </section>
      )}

      {/* Sharia Ruling Modal */}
      {shariaOpen && (
        <div
          className="fixed inset-0 z-50 bg-light-on-surface/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sharia-modal-title"
          onClick={() => setShariaOpen(false)}
        >
          <div
            className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl max-w-xl w-full p-6 sm:p-8 flex flex-col gap-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 id="sharia-modal-title" className="font-headline text-xl font-bold text-light-on-surface">
                {service.shariaRulingTitle[lang]}
              </h3>
              <button
                type="button"
                onClick={() => setShariaOpen(false)}
                aria-label="Close modal"
                className="p-1 rounded hover:bg-light-surface-container-low text-light-on-surface-variant"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm sm:text-base text-light-on-surface-variant leading-relaxed">
              {service.shariaRulingBody[lang]}
            </p>
            <p className="font-mono text-xs text-light-primary">
              {service.shariaSource[lang]}
            </p>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setShariaOpen(false)}
                className="px-5 py-2.5 rounded bg-light-primary text-light-on-primary text-sm font-bold hover:bg-success transition-colors"
              >
                {isAr ? 'إغلاق' : isFr ? 'Fermer' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
