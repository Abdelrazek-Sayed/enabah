import { useState } from 'react';
import { Check, Copy, Printer } from 'lucide-react';
import { ASSETS } from '../data/amanaData';
import { Lang, PartnerCampaign } from '../types';
import { SmartImage } from '../components/SmartImage';

interface GovernancePageProps {
  lang: Lang;
  campaigns: PartnerCampaign[];
}

export function GovernancePage({ lang, campaigns }: GovernancePageProps) {
  const [orgName, setOrgName] = useState('East London Mosque Trust');
  const [orgType, setOrgType] = useState('Mosque / Islamic Center');
  const [partnerSlug, setPartnerSlug] = useState('east-london-mosque');
  const [copied, setCopied] = useState(false);

  const isAr = lang === 'ar';
  const isFr = lang === 'fr';

  const generatedLink = `https://enabah.org.uk/p/${partnerSlug}`;

  const handleGenerate = () => {
    const slug = orgName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    setPartnerSlug(slug || 'partner');
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(generatedLink).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const totalPayout = campaigns.reduce((sum, c) => sum + c.commission, 0);

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-16">
      {/* SECTION 1: Sharia Governance */}
      <section className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-bold text-light-secondary">
            {isAr
              ? 'الإطار الفقهي والقانوني'
              : isFr
                ? 'Cadre juridique & Charia'
                : 'Jurisprudence & Legal Framework'}
          </span>
          <h1 className="font-headline text-3xl sm:text-4xl font-bold text-light-on-surface text-balance">
            {isAr
              ? 'الحوكمة الشرعية وعقد السلم الموحد'
              : isFr
                ? 'Gouvernance Charia & Contrat Salam'
                : 'Sharia Governance & Salam Contract'}
          </h1>
          <p className="text-base text-light-on-surface-variant max-w-2xl">
            {isAr
              ? 'تخضع كل وكالة على منصة إنابة لعقد سَلَم مكتوب وتدقيق مستقل من هيئة الرقابة الشرعية.'
              : 'Every delegation on Enabah is governed by a written Salam Contract (عقد السلم) and audited by our independent Sharia Supervisory Board.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Sharia Advisor Profile */}
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 flex flex-col gap-5">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-muted-gold shrink-0">
                  <SmartImage
                    src={ASSETS.shariaAdvisor}
                    alt="Sheikh Dr. Abdullah Al-Harthi"
                    className="w-full h-full object-cover object-top"
                    fallbackIcon="book"
                  />
                </div>
                <div>
                  <span className="text-xs font-bold text-light-secondary block">
                    {isAr ? 'رئيس الهيئة الشرعية' : 'Chief Sharia Advisor'}
                  </span>
                  <h2 className="font-headline text-xl font-bold text-light-on-surface">
                    {isAr ? 'الشيخ د. عبدالله الحارثي' : 'Sheikh Dr. Abdullah Al-Harthi'}
                  </h2>
                  <span className="text-xs text-light-on-surface-variant">
                    AAOIFI Certified Sharia Scholar · PhD Fiqh
                  </span>
                </div>
              </div>
              <p className="text-sm text-light-on-surface-variant leading-relaxed">
                {isAr
                  ? 'يشرف على صياغة عقد السلم ومعايير توثيق الذبح وعمرة البدل، والمراجعة الفصلية لحسابات الضمان لدى شركة Enabah Delegation Services Ltd.'
                  : 'Oversees contract wording, slaughter & Umrah Badal verification protocols, and quarterly escrow audits for Enabah Delegation Services Ltd.'}
              </p>
              <div className="p-3.5 rounded-lg bg-light-surface border border-light-outline-variant flex items-center justify-between gap-2 text-xs">
                <span className="font-bold text-light-on-surface">
                  {isAr ? 'المعيار المعتمد' : 'Jurisprudence Standard'}
                </span>
                <span className="font-mono text-light-primary">
                  AAOIFI Standard No. 10
                </span>
              </div>
            </article>

            {/* Three Force Majeure Options */}
            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 flex flex-col gap-4">
              <h2 className="font-headline text-xl font-bold text-light-on-surface">
                {isAr
                  ? 'خيارات التعذر الثلاثة (Force Majeure)'
                  : 'Three Force Majeure Options (خيارات التعذر الثلاثة)'}
              </h2>
              <p className="text-xs sm:text-sm text-light-on-surface-variant leading-relaxed">
                {isAr
                  ? 'في حال تعذر التنفيذ بسبب قوة قاهرة خلال المدة المحددة، يحتفظ الموكِّل بحق الاختيار بين ثلاثة حلول شرعية:'
                  : 'If unforeseen circumstances prevent execution within the contracted window, the delegator retains full authority over three Sharia-compliant remedies:'}
              </p>
              <div className="flex flex-col gap-3">
                <div className="p-4 rounded-lg bg-light-surface border border-light-outline-variant">
                  <span className="font-bold text-sm text-light-primary block">
                    {isAr
                      ? '1. استرداد كامل رأس المال'
                      : '1. Full Capital Refund (استرداد رأس المال)'}
                  </span>
                  <span className="text-xs text-light-on-surface-variant">
                    {isAr
                      ? 'إرجاع 100% من المبلغ خلال 5 أيام عمل.'
                      : '100% of the Salam principal returned to your original payment method within 5 business days.'}
                  </span>
                </div>
                <div className="p-4 rounded-lg bg-light-surface border border-light-outline-variant">
                  <span className="font-bold text-sm text-light-primary block">
                    {isAr
                      ? '2. التأجيل لأقرب وقت متاح'
                      : '2. Defer to Next Window (التأجيل لأقرب وقت)'}
                  </span>
                  <span className="text-xs text-light-on-surface-variant">
                    {isAr
                      ? 'إعادة جدولة التنفيذ في أول موعد شرعي بنفس السعر المثبت.'
                      : 'Reschedule execution to the earliest valid date under the same locked pricing.'}
                  </span>
                </div>
                <div className="p-4 rounded-lg bg-light-surface border border-light-outline-variant">
                  <span className="font-bold text-sm text-light-primary block">
                    {isAr
                      ? '3. التحويل لصدقة أو مشروع مكافئ'
                      : '3. Redirect to Equivalent Charity (التحويل لصدقة مكافئة)'}
                  </span>
                  <span className="text-xs text-light-on-surface-variant">
                    {isAr
                      ? 'تحويل المبلغ بموافقتك الخطية إلى مشروع إغاثة مكافئ.'
                      : 'Reallocate funds with your explicit consent to an equivalent humanitarian relief project.'}
                  </span>
                </div>
              </div>
            </article>
          </div>

          {/* Full Salam Contract Viewer */}
          <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-light-outline-variant pb-4">
              <div>
                <span className="text-xs font-bold text-light-secondary block">
                  {isAr ? 'الوثيقة القانونية والشرعية الرسمية' : 'Official Legal & Sharia Deed'}
                </span>
                <h2 className="font-headline text-2xl font-bold text-light-on-surface">
                  {isAr
                    ? 'عقد السلم الموحد'
                    : 'Master Salam Contract (عقد السلم الموحد)'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-light-primary text-light-on-primary text-xs font-bold hover:bg-success transition-colors"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>{isAr ? 'طباعة / PDF' : 'Download PDF'}</span>
              </button>
            </div>

            <div className="bg-light-surface border border-light-outline-variant rounded-lg p-6 max-h-[460px] overflow-y-auto flex flex-col gap-4 text-sm text-light-on-surface-variant leading-relaxed">
              <p>
                <strong className="text-light-on-surface">Article 1 — Parties &amp; Capacity:</strong>{' '}
                This Salam Contract is entered into between the Delegator (Al-Musallim) and Enabah Delegation Services Ltd (Al-Musallam Ilayh), registered in England &amp; Wales under Company No. 14892034.
              </p>
              <p>
                <strong className="text-light-on-surface">Article 2 — Capital &amp; Specification (رأس المال والمسلم فيه):</strong>{' '}
                The Delegator pays the full agreed fee at contract execution into a segregated escrow account. Enabah specifies the exact ritual (Umrah Badal, Udhiyah livestock weight/age, or Sadaqah Jariyah deliverable), execution country, and delivery window prior to settlement.
              </p>
              <p>
                <strong className="text-light-on-surface">Article 3 — Video &amp; Documentary Proof:</strong>{' '}
                Enabah binds itself to record timestamped video evidence announcing the beneficiary name and unique Order ID, and to issue a cryptographically verifiable Certificate bearing a QR reference upon completion.
              </p>
              <p>
                <strong className="text-light-on-surface">Article 4 — Inability to Execute (التعذر):</strong>{' '}
                In accordance with AAOIFI Standard No. 10, if delivery becomes impossible due to force majeure, the Delegator retains exclusive authority to choose between full refund, deferral, or redirection to an equivalent charity.
              </p>
              <p>
                <strong className="text-light-on-surface">Article 5 — Privacy &amp; UK GDPR:</strong>{' '}
                Customer personal records are stored securely under UK GDPR standards. Public verification records offer Privacy Mode masking initials while preserving timestamp and seal integrity. No customer testimonial video is published on YouTube without explicit written consent.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Partners & Institutions Portal */}
      <section className="border-t border-light-outline-variant pt-14 flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-bold text-light-secondary">
            {isAr ? 'شبكة المؤسسات والشركاء' : 'Institutional Network'}
          </span>
          <h2 className="font-headline text-3xl font-bold text-light-on-surface">
            {isAr
              ? 'بوابة الشركاء والمساجد والمؤسسات'
              : 'Partners & Institutions Portal'}
          </h2>
          <p className="text-base text-light-on-surface-variant max-w-2xl">
            {isAr
              ? 'للمساجد والمراكز الإسلامية والبنوك الإسلامية الراغبة في إتاحة خدمات إنابة الموثقة لجمهورها.'
              : 'For Mosques, Islamic Centers, and Islamic Banks offering Enabah’s verified ritual delegation to their congregations.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Link Generator */}
          <div className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 flex flex-col gap-4">
            <h3 className="font-headline text-xl font-bold text-light-on-surface">
              {isAr
                ? 'تسجيل مؤسسة وتوليد رابط الشريك'
                : 'Institution Onboarding & Link Generator'}
            </h3>
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-bold text-light-on-surface">
                {isAr ? 'اسم المؤسسة' : 'Organization Name'}
              </span>
              <input
                type="text"
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded bg-light-surface border border-light-outline-variant text-sm"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-bold text-light-on-surface">
                {isAr ? 'نوع المؤسسة' : 'Institution Type'}
              </span>
              <select
                value={orgType}
                onChange={(e) => setOrgType(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded bg-light-surface border border-light-outline-variant text-sm"
              >
                <option>Mosque / Islamic Center</option>
                <option>Islamic Bank / FinTech</option>
                <option>Community Charity</option>
              </select>
            </label>
            <button
              type="button"
              onClick={handleGenerate}
              className="w-full py-3 rounded bg-light-primary text-light-on-primary text-sm font-bold hover:bg-success transition-colors"
            >
              {isAr ? 'توليد رابط شريك مخصص' : 'Generate Custom Partner Link'}
            </button>
            <div className="p-3.5 rounded-lg bg-light-surface border border-light-outline-variant flex items-center justify-between gap-2">
              <span className="font-mono text-xs text-light-primary truncate">
                {generatedLink}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy partner link"
                className="text-light-primary hover:text-success shrink-0"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            <span className="text-xs text-light-on-surface-variant">
              {isFr ? 'Type sélectionné :' : 'Selected tier:'} {orgType} · 5% transparent referral commission
            </span>
          </div>

          {/* Commission Table */}
          <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-headline text-xl font-bold text-light-on-surface">
                {isAr ? 'لوحة عمولات الشركاء' : 'Partner Commission Dashboard'}
              </h3>
              <span className="font-mono text-sm font-semibold text-light-primary tabular-nums">
                Q4 Payout: £{totalPayout.toLocaleString()}.00
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-start border-collapse">
                <thead>
                  <tr className="border-b border-light-outline-variant text-light-on-surface-variant text-xs font-bold">
                    <th className="py-3 pe-4 text-start">{isAr ? 'الحملة' : 'Campaign / Channel'}</th>
                    <th className="py-3 pe-4 text-end">{isAr ? 'التوكيلات' : 'Delegations'}</th>
                    <th className="py-3 pe-4 text-end">{isAr ? 'الحجم' : 'Volume'}</th>
                    <th className="py-3 pe-4 text-end">{isAr ? 'العمولة (5%)' : 'Commission (5%)'}</th>
                    <th className="py-3 text-end">{isAr ? 'الحالة' : 'Status'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant text-sm">
                  {campaigns.map((cmp) => (
                    <tr key={cmp.id}>
                      <td className="py-3.5 pe-4 font-bold text-light-on-surface">{cmp.name}</td>
                      <td className="py-3.5 pe-4 text-end tabular-nums">{cmp.delegations}</td>
                      <td className="py-3.5 pe-4 text-end tabular-nums">
                        £{cmp.volume.toLocaleString()}
                      </td>
                      <td className="py-3.5 pe-4 text-end font-mono text-light-primary tabular-nums">
                        £{cmp.commission.toLocaleString()}.00
                      </td>
                      <td className="py-3.5 text-end font-bold text-xs">
                        <span
                          className={
                            cmp.status === 'settled' ? 'text-success' : 'text-warning'
                          }
                        >
                          {cmp.status === 'settled'
                            ? isAr
                              ? 'مدفوعة'
                              : 'Settled'
                            : isAr
                              ? 'مجدولة'
                              : 'Scheduled'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
