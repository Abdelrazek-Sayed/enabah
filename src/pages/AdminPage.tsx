import { useState } from 'react';
import { CheckCircle2, CloudUpload, ShieldCheck } from 'lucide-react';
import { ASSETS } from '../data/amanaData';
import { CertificateRecord, Lang, OrderRecord, OrderStatus, PageRoute } from '../types';
import { SmartImage } from '../components/SmartImage';
import { QrMatrix } from '../components/QrMatrix';

interface AdminPageProps {
  lang: Lang;
  orders: OrderRecord[];
  certificates: CertificateRecord[];
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onIssueCertificate: (cert: CertificateRecord) => void;
  onNavigate: (route: PageRoute) => void;
  onVerifyId: (id: string) => void;
}

export function AdminPage({
  lang,
  orders,
  certificates,
  onUpdateOrderStatus,
  onIssueCertificate,
  onNavigate,
  onVerifyId,
}: AdminPageProps) {
  const isAr = lang === 'ar';
  const defaultOrder = orders[0];

  const [genId, setGenId] = useState(defaultOrder?.id ?? 'ENB-2026-UK-84920');
  const [genRitual, setGenRitual] = useState(defaultOrder?.serviceTitle[lang] ?? 'Udhiyah / Qurbani');
  const [genCountry, setGenCountry] = useState(
    defaultOrder?.countryLabel[lang].split('—')[0].trim() ?? 'Tanzania',
  );
  const [genClient, setGenClient] = useState(defaultOrder?.delegatorName ?? 'Tariq Al-Mansoor');
  const [genGps, setGenGps] = useState(defaultOrder?.gps ?? '-6.1630, 35.7516');
  const [genThumb, setGenThumb] = useState(defaultOrder?.thumbnail ?? ASSETS.waterWell);
  const [issuedToast, setIssuedToast] = useState<string | null>(null);

  const pendingCount = orders.filter((o) => o.status !== 'verified').length;
  const awaitingVideoCount = orders.filter((o) => o.status === 'pending_video').length;

  const selectOrderForCert = (order: OrderRecord) => {
    setGenId(order.id);
    setGenRitual(order.serviceTitle[lang]);
    setGenCountry(order.countryLabel[lang].split('—')[0].trim());
    setGenClient(order.delegatorName);
    setGenGps(order.gps ?? '21.4225, 39.8262');
    setGenThumb(order.thumbnail);
    setIssuedToast(null);
  };

  const handleIssue = () => {
    const newCert: CertificateRecord = {
      id: genId.trim() || `ENB-2026-UK-${Math.floor(10000 + Math.random() * 89999)}`,
      orderId: genId.trim(),
      ritualTitle: {
        en: genRitual,
        ar: genRitual,
        fr: genRitual,
      },
      customerName: genClient.trim() || 'Tariq Al-Mansoor',
      country: genCountry.trim() || 'Tanzania',
      issuedAtUtc: new Date().toISOString().replace('T', ' · ').slice(0, 21) + ' UTC',
      gps: genGps.trim() || '-6.1630, 35.7516',
      frameLabel: 'Field Verification Frame #01',
      thumbnail: genThumb,
      privacyMasked: false,
      signedBy: 'Sheikh Dr. Abdullah Al-Harthi · UK #14892034',
    };
    onIssueCertificate(newCert);
    onUpdateOrderStatus(newCert.orderId, 'verified');
    setIssuedToast(newCert.id);
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-light-secondary">
            {isAr ? 'لوحة العمليات الداخلية' : 'Enabah Internal Operations Console'}
          </span>
          <h1 className="font-headline text-2xl sm:text-4xl font-bold text-light-on-surface mt-1">
            {isAr
              ? 'إدارة الطلبات ومولّد الشهادات الرقمية'
              : 'Operations & Certificate Generator'}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('verify')}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-light-primary text-light-primary text-sm font-bold hover:bg-light-surface-container-low transition-colors"
        >
          <ShieldCheck className="w-4 h-4" aria-hidden="true" />
          <span>{isAr ? 'فتح بوابة التحقق' : 'Open Verification Portal'}</span>
        </button>
      </div>

      {/* KPI Summary */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5">
          <span className="text-xs font-bold text-light-on-surface-variant block">
            {isAr ? 'طلبات قيد التنفيذ' : 'Active Orders'}
          </span>
          <span className="font-headline text-3xl font-bold text-light-primary tabular-nums mt-1 block">
            {pendingCount}
          </span>
        </div>
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5">
          <span className="text-xs font-bold text-light-on-surface-variant block">
            {isAr ? 'بانتظار رفع الفيديو' : 'Awaiting Video Upload'}
          </span>
          <span className="font-headline text-3xl font-bold text-light-secondary tabular-nums mt-1 block">
            {awaitingVideoCount}
          </span>
        </div>
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5">
          <span className="text-xs font-bold text-light-on-surface-variant block">
            {isAr ? 'الشهادات الصادرة' : 'Issued Certificates'}
          </span>
          <span className="font-headline text-3xl font-bold text-light-primary tabular-nums mt-1 block">
            {certificates.length}
          </span>
        </div>
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5">
          <span className="text-xs font-bold text-light-on-surface-variant block">
            {isAr ? 'إجمالي التوكيلات' : 'Total Vault Orders'}
          </span>
          <span className="font-headline text-3xl font-bold text-light-on-surface tabular-nums mt-1 block">
            {orders.length}
          </span>
        </div>
      </section>

      {/* Orders Execution Table */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 flex flex-col gap-5">
        <div>
          <span className="text-xs font-bold text-light-secondary">
            {isAr ? 'العمليات الميدانية' : 'Field Operations'}
          </span>
          <h2 className="font-headline text-2xl font-bold text-light-on-surface mt-1">
            {isAr
              ? 'متابعة الطلبات وتحديث مراحل التنفيذ'
              : 'Track Orders & Update Execution Stages'}
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-start border-collapse text-sm">
            <thead>
              <tr className="border-b border-light-outline-variant text-light-on-surface-variant text-xs font-bold">
                <th className="py-3 px-3 text-start">{isAr ? 'رقم الطلب' : 'Order ID'}</th>
                <th className="py-3 px-3 text-start">{isAr ? 'النسك / البلد' : 'Ritual / Country'}</th>
                <th className="py-3 px-3 text-start">{isAr ? 'العميل' : 'Client'}</th>
                <th className="py-3 px-3 text-start">{isAr ? 'مرحلة التنفيذ' : 'Stage'}</th>
                <th className="py-3 px-3 text-end">{isAr ? 'الوسائط والختم' : 'Action'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-light-surface/60">
                  <td className="py-3 px-3 font-mono font-semibold text-light-primary whitespace-nowrap">
                    {order.id}
                  </td>
                  <td className="py-3 px-3">
                    {order.serviceTitle[lang]} · {order.countryLabel[lang].split('—')[0].trim()}
                  </td>
                  <td className="py-3 px-3">{order.delegatorName}</td>
                  <td className="py-3 px-3">
                    <select
                      value={order.status}
                      onChange={(e) =>
                        onUpdateOrderStatus(order.id, e.target.value as OrderStatus)
                      }
                      aria-label={`Status for ${order.id}`}
                      className="px-2.5 py-1.5 rounded border border-light-outline-variant bg-light-surface text-xs font-bold"
                    >
                      <option value="in_progress">
                        {isAr ? 'جاري التنفيذ (الإحرام / التجهيز)' : 'Execution in Progress'}
                      </option>
                      <option value="pending_video">
                        {isAr ? 'بانتظار رفع الفيديو' : 'Awaiting Video Upload'}
                      </option>
                      <option value="verified">
                        {isAr ? 'مكتمل + صدرت الشهادة' : 'Verified & Certificate Issued'}
                      </option>
                    </select>
                  </td>
                  <td className="py-3 px-3 text-end">
                    <button
                      type="button"
                      onClick={() => selectOrderForCert(order)}
                      className="px-3 py-1.5 rounded bg-light-primary text-light-on-primary text-xs font-bold hover:bg-success transition-colors whitespace-nowrap"
                    >
                      {isAr ? 'توليد الشهادة' : 'Load in Generator'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Media Upload + Live Certificate Generator */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 flex flex-col gap-5">
          <h2 className="font-headline text-xl font-bold text-light-on-surface">
            {isAr
              ? 'رفع وسائط التوثيق وتوليد الشهادة'
              : 'Upload Proof Media & Issue Certificate'}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <label className="flex flex-col gap-1">
              <span className="text-xs font-bold">{isAr ? 'رقم الطلب' : 'Order / Cert ID'}</span>
              <input
                type="text"
                value={genId}
                onChange={(e) => setGenId(e.target.value)}
                className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface font-mono text-sm"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs font-bold">{isAr ? 'النسك' : 'Ritual'}</span>
              <input
                type="text"
                value={genRitual}
                onChange={(e) => setGenRitual(e.target.value)}
                className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface text-sm"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs font-bold">{isAr ? 'بلد التنفيذ' : 'Country'}</span>
              <input
                type="text"
                value={genCountry}
                onChange={(e) => setGenCountry(e.target.value)}
                className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface text-sm"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-xs font-bold">{isAr ? 'اسم العميل' : 'Client Name'}</span>
              <input
                type="text"
                value={genClient}
                onChange={(e) => setGenClient(e.target.value)}
                className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface text-sm"
              />
            </label>
            <label className="sm:col-span-2 flex flex-col gap-1">
              <span className="text-xs font-bold">{isAr ? 'إحداثيات GPS' : 'GPS Coordinates'}</span>
              <input
                type="text"
                value={genGps}
                onChange={(e) => setGenGps(e.target.value)}
                className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface font-mono text-sm"
              />
            </label>
          </div>

          <div className="p-5 rounded-lg border border-dashed border-light-outline-variant bg-light-surface text-center flex flex-col items-center gap-1.5">
            <CloudUpload className="w-7 h-7 text-light-primary" aria-hidden="true" />
            <p className="text-xs text-light-on-surface-variant">
              {isAr
                ? 'فيديو التوثيق بالاسم (MP4) + صورة مصغرة للتنفيذ (JPG)'
                : 'Named verification clip (MP4) + execution thumbnail (JPG) attached'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleIssue}
            className="py-3 rounded bg-light-primary text-light-on-primary text-sm font-bold hover:bg-success transition-colors"
          >
            {isAr
              ? 'إصدار الشهادة برمز QR وتفعيلها في بوابة التحقق'
              : 'Issue QR Certificate & Publish to Registry'}
          </button>

          {issuedToast && (
            <div className="p-3.5 rounded-lg bg-success-container text-on-success-container text-xs font-bold flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                {isAr
                  ? `تم إصدار الشهادة ${issuedToast} وتفعيلها في بوابة التحقق.`
                  : `Certificate ${issuedToast} issued and live in Verification Portal.`}
              </span>
              <button
                type="button"
                onClick={() => onVerifyId(issuedToast)}
                className="underline whitespace-nowrap"
              >
                {isAr ? 'معاينة في بوابة التحقق' : 'Verify Now'}
              </button>
            </div>
          )}
        </div>

        {/* Live Certificate Preview */}
        <div className="lg:col-span-6 bg-light-surface-container-lowest border-2 border-light-primary rounded-xl p-6 sm:p-8 flex flex-col gap-5">
          <div className="flex items-start justify-between gap-4 border-b border-light-outline-variant pb-4">
            <div>
              <span className="text-xs font-bold text-light-secondary block">
                {isAr ? 'معاينة الشهادة الرقمية الصادرة' : 'Live Digital Certificate Preview'}
              </span>
              <h3 className="font-headline text-xl font-bold text-light-primary mt-0.5">
                {isAr ? 'شهادة إتمام نسك موثقة' : 'Verified Ritual Completion Deed'}
              </h3>
            </div>
            <QrMatrix value={genId || 'AMN'} size={68} />
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="p-3 rounded-lg bg-light-surface border border-light-outline-variant">
              <span className="text-xs text-light-on-surface-variant block">
                {isAr ? 'رقم الشهادة' : 'Certificate ID'}
              </span>
              <span className="font-mono font-semibold text-light-primary text-xs break-all">
                {genId}
              </span>
            </div>
            <div className="p-3 rounded-lg bg-light-surface border border-light-outline-variant">
              <span className="text-xs text-light-on-surface-variant block">
                {isAr ? 'النسك / البلد' : 'Ritual / Country'}
              </span>
              <span className="font-bold text-xs">
                {genRitual} · {genCountry}
              </span>
            </div>
            <div className="p-3 rounded-lg bg-light-surface border border-light-outline-variant">
              <span className="text-xs text-light-on-surface-variant block">
                {isAr ? 'الموكِّل' : 'Delegator'}
              </span>
              <span className="font-bold text-xs">{genClient}</span>
            </div>
            <div className="p-3 rounded-lg bg-light-surface border border-light-outline-variant">
              <span className="text-xs text-light-on-surface-variant block">
                {isAr ? 'الختم الرقمي' : 'Digital Seal'}
              </span>
              <span className="font-bold text-xs text-light-primary">
                {isAr ? 'معتمد · Enabah UK' : 'Sealed · Enabah UK'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-1">
            <div className="w-24 h-16 rounded overflow-hidden border border-light-outline-variant shrink-0">
              <SmartImage
                src={genThumb}
                alt="Execution proof thumbnail"
                className="w-full h-full object-cover"
                fallbackIcon="droplet"
              />
            </div>
            <p className="text-xs text-light-on-surface-variant leading-relaxed">
              {isAr
                ? 'قابلة للتحقق الفوري عبر رمز QR أو الرقم المرجعي في بوابة التحقق العامة.'
                : 'Instantly auditable via QR scan or reference ID on the Public Verification Portal.'}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
