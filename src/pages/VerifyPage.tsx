import { FormEvent, useEffect, useState } from 'react';
import { Award, CheckCircle2, QrCode, Search, ShieldAlert, ShieldCheck } from 'lucide-react';
import { CertificateRecord, Lang } from '../types';
import { SmartImage } from '../components/SmartImage';
import { QrMatrix } from '../components/QrMatrix';

interface VerifyPageProps {
  lang: Lang;
  certificates: CertificateRecord[];
  initialId: string;
}

function maskName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  return parts.map((p) => (p.length <= 1 ? p : `${p[0]}***`)).join(' ');
}

export function VerifyPage({ lang, certificates, initialId }: VerifyPageProps) {
  const [query, setQuery] = useState(initialId || certificates[0]?.id || 'ENB-2026-UK-84920');
  const [searchedId, setSearchedId] = useState(initialId || certificates[0]?.id || 'ENB-2026-UK-84920');
  const [privacyOverride, setPrivacyOverride] = useState(false);

  const isAr = lang === 'ar';
  const isFr = lang === 'fr';

  useEffect(() => {
    if (initialId) {
      setQuery(initialId);
      setSearchedId(initialId);
    }
  }, [initialId]);

  const found = certificates.find(
    (c) =>
      c.id.toLowerCase() === searchedId.trim().toLowerCase() ||
      c.orderId.toLowerCase() === searchedId.trim().toLowerCase(),
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSearchedId(query.trim());
  };

  const masked = privacyOverride || Boolean(found?.privacyMasked);

  return (
    <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 flex flex-col gap-10">
      {/* Lookup Header & Search */}
      <section className="text-center flex flex-col items-center gap-4">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-light-primary">
          <ShieldCheck className="w-4 h-4" aria-hidden="true" />
          <span>
            {isAr
              ? 'السجل الرقمي العام للتحقق من الشهادات'
              : isFr
                ? 'Registre public cryptographique'
                : 'Public Cryptographic Registry'}
          </span>
        </div>

        <h1 className="font-headline text-3xl sm:text-4xl font-bold text-light-on-surface text-balance">
          {isAr
            ? 'بوابة التحقق من الشهادات والصكوك'
            : isFr
              ? 'Portail de vérification des certificats'
              : 'Certificate & Deed Verification Portal'}
        </h1>

        <p className="text-sm sm:text-base text-light-on-surface-variant max-w-2xl">
          {isAr
            ? 'أدخل رقم الشهادة أو امسح رمز QR من أي صك رقمي لإنابة للتحقق من التنفيذ والتاريخ والاعتماد الشرعي.'
            : isFr
              ? 'Saisissez un identifiant de certificat ou scannez un code QR Enabah pour vérifier l’exécution authentique et l’approbation Charia.'
              : 'Enter a Certificate ID or scan a QR code from any Enabah digital deed to verify authentic ritual execution, timestamp, and Sharia sign-off.'}
        </p>

        <form onSubmit={handleSubmit} className="w-full max-w-2xl flex flex-col sm:flex-row gap-2.5 mt-2">
          <div className="relative flex-1 flex items-center">
            <QrCode
              className="w-5 h-5 absolute start-3.5 text-light-on-surface-variant pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter Certificate ID (e.g. ENB-2026-UK-84920)"
              aria-label="Certificate ID"
              className="w-full ps-11 pe-4 py-3 rounded bg-light-surface-container-lowest border border-light-outline-variant font-mono text-sm text-light-on-surface focus:border-light-primary"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary text-light-on-primary text-sm font-bold hover:bg-success transition-colors whitespace-nowrap"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            <span>{isAr ? 'تحقق من الصك' : isFr ? 'Vérifier l’acte' : 'Verify Deed'}</span>
          </button>
        </form>

        {/* Quick Sample IDs */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-light-on-surface-variant">
          <span>{isAr ? 'أرقام موثقة للتجربة:' : isFr ? 'Exemples :' : 'Verified sample IDs:'}</span>
          {certificates.slice(0, 4).map((cert) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => {
                setQuery(cert.id);
                setSearchedId(cert.id);
              }}
              className="font-mono px-2.5 py-1 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-primary hover:border-light-primary transition-colors"
            >
              {cert.id}
            </button>
          ))}
        </div>
      </section>

      {/* Output Card */}
      {found ? (
        <section className="bg-light-surface-container-lowest border-2 border-muted-gold rounded-xl p-6 sm:p-10 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-light-outline-variant pb-5">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full bg-success-container text-on-success-container flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <span className="text-xs font-bold text-light-secondary block">
                  {isAr ? 'سجل إنابة موثق' : isFr ? 'Enregistrement authentique' : 'Authentic Enabah Record'}
                </span>
                <h2 className="font-headline text-2xl font-bold text-light-on-surface">
                  {isAr
                    ? 'تم التنفيذ والختم الرقمي بنجاح'
                    : isFr
                      ? 'Exécution confirmée & scellée'
                      : 'Execution Confirmed & Sealed'}
                </h2>
              </div>
            </div>

            <label className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded bg-light-surface border border-light-outline-variant cursor-pointer">
              <input
                type="checkbox"
                checked={privacyOverride}
                onChange={(e) => setPrivacyOverride(e.target.checked)}
                className="accent-[#0D4F3C]"
              />
              <span className="text-xs font-bold text-light-on-surface">
                {isAr
                  ? 'إخفاء اسم العميل (وضع الخصوصية)'
                  : isFr
                    ? 'Masquer le nom (Confidentialité)'
                    : 'Mask Customer Name (Privacy Mode)'}
              </span>
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Metadata Grid */}
            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-light-surface border border-light-outline-variant">
                <span className="text-xs font-bold text-light-on-surface-variant block mb-1">
                  {isAr ? 'رقم الطلب والشهادة' : 'Order & Certificate ID'}
                </span>
                <span className="font-mono text-sm font-semibold text-light-primary break-all">
                  {found.id}
                </span>
              </div>
              <div className="p-4 rounded-lg bg-light-surface border border-light-outline-variant">
                <span className="text-xs font-bold text-light-on-surface-variant block mb-1">
                  {isAr ? 'نوع النسك / الصدقة' : 'Ritual / Charity Type'}
                </span>
                <span className="font-bold text-sm text-light-on-surface">
                  {found.ritualTitle[lang]}
                </span>
              </div>
              <div className="p-4 rounded-lg bg-light-surface border border-light-outline-variant">
                <span className="text-xs font-bold text-light-on-surface-variant block mb-1">
                  {isAr ? 'الموكِّل / العميل' : 'Customer / Delegator'}
                </span>
                <span className="font-bold text-sm text-light-on-surface">
                  {masked
                    ? `${maskName(found.customerName)} (${isAr ? 'خصوصية محمية' : 'Privacy Protected'})`
                    : found.customerName}
                </span>
              </div>
              <div className="p-4 rounded-lg bg-light-surface border border-light-outline-variant">
                <span className="text-xs font-bold text-light-on-surface-variant block mb-1">
                  {isAr ? 'بلد التنفيذ' : 'Country of Execution'}
                </span>
                <span className="font-bold text-sm text-light-on-surface">{found.country}</span>
              </div>
              <div className="sm:col-span-2 p-4 rounded-lg bg-light-surface border border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold text-light-on-surface-variant block mb-1">
                    {isAr ? 'التاريخ والطابع الزمني' : 'Exact Date & Timestamp'}
                  </span>
                  <span className="font-mono text-sm text-light-on-surface tabular-nums">
                    {found.issuedAtUtc}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-success">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>{isAr ? 'مراجع شرعياً' : 'Sharia Audited'}</span>
                </span>
              </div>

              <div className="sm:col-span-2 flex items-center gap-4 p-4 rounded-lg border border-muted-gold bg-light-secondary-container/40">
                <QrMatrix value={found.id} size={64} />
                <div className="flex flex-col gap-0.5">
                  <span className="inline-flex items-center gap-1.5 font-headline text-base font-bold text-light-on-surface">
                    <Award className="w-4 h-4 text-light-secondary" aria-hidden="true" />
                    {isAr ? 'ختم إنابة الرقمي الرسمي' : 'Official Enabah Digital Seal'}
                  </span>
                  <span className="text-xs text-light-on-surface-variant">
                    {isAr ? 'اعتماد' : 'Countersigned by'} {found.signedBy}
                  </span>
                </div>
              </div>
            </div>

            {/* Verification Thumbnail */}
            <div className="md:col-span-5 flex flex-col gap-4">
              <div className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface">
                <div className="h-56 overflow-hidden">
                  <SmartImage
                    src={found.thumbnail}
                    alt={found.ritualTitle[lang]}
                    className="w-full h-full object-cover"
                    fallbackIcon="droplet"
                    fallbackLabel={found.ritualTitle[lang]}
                  />
                </div>
                <div className="p-3.5 flex items-center justify-between gap-2 text-xs">
                  <span className="text-light-on-surface-variant">{found.frameLabel}</span>
                  <span className="font-mono text-light-primary tabular-nums">
                    GPS: {found.gps}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-10 text-center flex flex-col items-center gap-3">
          <ShieldAlert className="w-8 h-8 text-warning" aria-hidden="true" />
          <h2 className="font-headline text-xl font-bold text-light-on-surface">
            {isAr ? 'لم يتم العثور على شهادة بهذا الرقم' : 'No Certificate Matched This ID'}
          </h2>
          <p className="text-sm text-light-on-surface-variant max-w-md">
            {isAr
              ? `تأكد من كتابة الرقم بدقة (${searchedId}) أو اختر أحد الأرقام الموثقة أعلاه.`
              : `Please double-check "${searchedId}" or choose one of the verified sample Certificate IDs above.`}
          </p>
        </section>
      )}
    </div>
  );
}
