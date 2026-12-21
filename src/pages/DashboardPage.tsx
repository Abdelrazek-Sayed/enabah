import { useState } from 'react';
import { BellRing, Check, CheckCircle2, Clock, Copy, RotateCcw } from 'lucide-react';
import { Lang, OrderRecord, PageRoute, ReminderSettings, UserProfile } from '../types';

interface DashboardPageProps {
  lang: Lang;
  user: UserProfile;
  orders: OrderRecord[];
  reminders: ReminderSettings;
  pointsBalance: number;
  onToggleReminder: (key: keyof ReminderSettings) => void;
  onNavigate: (route: PageRoute) => void;
  onOpenDeed: (order: OrderRecord) => void;
  onVerifyId: (id: string) => void;
  onReorder: (serviceId: string) => void;
  onRedeemVoucher: () => void;
  activeVoucher: string | null;
}

export function DashboardPage({
  lang,
  user,
  orders,
  reminders,
  pointsBalance,
  onToggleReminder,
  onNavigate,
  onOpenDeed,
  onVerifyId,
  onReorder,
  onRedeemVoucher,
  activeVoucher,
}: DashboardPageProps) {
  const [tab, setTab] = useState<'mine' | 'family'>('mine');
  const [copied, setCopied] = useState(false);

  const isAr = lang === 'ar';
  const isFr = lang === 'fr';

  const mineOrders = orders.filter((o) => o.scope === 'mine');
  const familyOrders = orders.filter((o) => o.scope === 'family');
  const currentList = tab === 'mine' ? mineOrders : familyOrders;

  // Group orders by year descending
  const years = Array.from(new Set(currentList.map((o) => o.year))).sort((a, b) => b - a);
  const referralLink = 'https://enabah.org.uk/r/TARIQ26';

  const handleCopy = () => {
    navigator.clipboard?.writeText(referralLink).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-8">
      {/* Summary & Seasonal Reminders */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <span className="text-xs font-bold text-light-secondary">
              {isAr
                ? 'خزينة الفرد والعائلة'
                : isFr
                  ? 'Coffre personnel & familial'
                  : 'Individual & Family Vault'}
            </span>
            <h1 className="font-headline text-2xl sm:text-4xl font-bold text-light-on-surface mt-1">
              {isAr
                ? `السلام عليكم، ${user.name.split(' ')[0]}`
                : isFr
                  ? `Assalamu Alaikum, ${user.name.split(' ')[0]}`
                  : `Assalamu Alaikum, ${user.name.split(' ')[0]}`}
            </h1>
            <p className="text-sm sm:text-base text-light-on-surface-variant mt-1">
              {isAr
                ? 'إدارة توكيلات السلم، وصكوك العائلة، وتذكيرات المواسم الشرعية.'
                : isFr
                  ? 'Gérez vos délégations Salam, vos actes familiaux et vos rappels saisonniers.'
                  : 'Manage your Salam delegations, family deeds, and annual ritual reminders.'}
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4 pt-5 border-t border-light-outline-variant">
            <div>
              <span className="text-xs font-bold text-light-on-surface-variant block">
                {isAr ? 'إجمالي التوكيلات' : isFr ? 'Délégations' : 'Total Delegations'}
              </span>
              <span className="font-headline text-xl sm:text-2xl font-bold text-light-primary tabular-nums">
                {orders.length} {isAr ? 'صك' : 'Deeds'}
              </span>
            </div>
            <div>
              <span className="text-xs font-bold text-light-on-surface-variant block">
                {isAr ? 'أفراد العائلة' : isFr ? 'Famille' : 'Family Members'}
              </span>
              <span className="font-headline text-xl sm:text-2xl font-bold text-light-on-surface tabular-nums">
                4 {isAr ? 'مرتبطين' : 'Linked'}
              </span>
            </div>
            <div>
              <span className="text-xs font-bold text-light-on-surface-variant block">
                {isAr ? 'نقاط إنابة' : isFr ? 'Points Enabah' : 'Enabah Points'}
              </span>
              <span className="font-headline text-xl sm:text-2xl font-bold text-light-secondary tabular-nums">
                {pointsBalance.toLocaleString()} pts
              </span>
            </div>
          </div>
        </div>

        {/* Seasonal Reminders */}
        <div className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-xl font-bold text-light-on-surface">
              {isAr
                ? 'تذكيرات المواسم الشرعية'
                : isFr
                  ? 'Rappels saisonniers'
                  : 'Seasonal Ritual Reminders'}
            </h2>
            <BellRing className="w-5 h-5 text-light-primary" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-3">
            <label className="flex items-center justify-between gap-4 p-4 rounded-lg bg-light-surface border border-light-outline-variant cursor-pointer">
              <div>
                <span className="font-bold text-sm text-light-on-surface block">
                  {isAr ? 'تنبيه أضحية ذي الحجة' : 'Dhul Hijjah Udhiyah Alert'}
                </span>
                <span className="text-xs text-light-on-surface-variant">
                  {isAr ? 'واتساب وإيميل قبل العيد بـ 14 يوماً' : 'WhatsApp & Email 14 days before Eid'}
                </span>
              </div>
              <input
                type="checkbox"
                checked={reminders.dhulHijjah}
                onChange={() => onToggleReminder('dhulHijjah')}
                className="w-5 h-5 accent-[#0D4F3C]"
              />
            </label>
            <label className="flex items-center justify-between gap-4 p-4 rounded-lg bg-light-surface border border-light-outline-variant cursor-pointer">
              <div>
                <span className="font-bold text-sm text-light-on-surface block">
                  {isAr ? 'تنبيه فدية ومصاحف رمضان' : 'Ramadan Fidyah & Quran Alert'}
                </span>
                <span className="text-xs text-light-on-surface-variant">
                  {isAr ? 'تنبيه في غرة شعبان' : 'Notify on 1st of Sha’ban'}
                </span>
              </div>
              <input
                type="checkbox"
                checked={reminders.ramadan}
                onChange={() => onToggleReminder('ramadan')}
                className="w-5 h-5 accent-[#0D4F3C]"
              />
            </label>
          </div>
        </div>
      </section>

      {/* Orders Tabs */}
      <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 flex flex-col gap-6">
        <div
          role="tablist"
          aria-label="Order History Tabs"
          className="flex flex-wrap items-center justify-between gap-4 border-b border-light-outline-variant"
        >
          <div className="flex items-center gap-2">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'mine'}
              onClick={() => setTab('mine')}
              className={`px-4 py-3 border-b-2 text-sm font-bold transition-colors whitespace-nowrap ${
                tab === 'mine'
                  ? 'border-light-primary text-light-primary'
                  : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              {isAr
                ? `طلباتي (${mineOrders.length})`
                : isFr
                  ? `Mes commandes (${mineOrders.length})`
                  : `My Orders (${mineOrders.length})`}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'family'}
              onClick={() => setTab('family')}
              className={`px-4 py-3 border-b-2 text-sm font-bold transition-colors whitespace-nowrap ${
                tab === 'family'
                  ? 'border-light-primary text-light-primary'
                  : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              {isAr
                ? `طلبات عائلتي (${familyOrders.length})`
                : isFr
                  ? `Commandes famille (${familyOrders.length})`
                  : `My Family's Orders (${familyOrders.length})`}
            </button>
          </div>
          <span className="text-xs text-light-on-surface-variant pb-2">
            {isAr
              ? 'مجمّعة سنوياً (2026 – 2025)'
              : 'Grouped Year-by-Year (2026 – 2025)'}
          </span>
        </div>

        <div className="flex flex-col gap-6">
          {years.length === 0 && (
            <div className="p-8 text-center rounded-lg bg-light-surface border border-light-outline-variant">
              <p className="text-sm text-light-on-surface-variant mb-4">
                {isAr ? 'لا توجد طلبات مسجلة في هذا القسم بعد.' : 'No orders found in this view yet.'}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('catalog')}
                className="px-5 py-2.5 rounded bg-light-primary text-light-on-primary text-sm font-bold"
              >
                {isAr ? 'استكشف الخدمات' : 'Browse Services'}
              </button>
            </div>
          )}

          {years.map((year) => {
            const yearOrders = currentList.filter((o) => o.year === year);
            return (
              <div key={year} className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-base text-light-on-surface">
                    {year} {isAr ? 'ميلادي / هجري' : 'Hijri / Gregorian'}
                  </h3>
                  <span className="font-mono text-xs text-light-on-surface-variant">
                    {yearOrders[0]?.hijriYear}
                  </span>
                </div>

                {yearOrders.map((order) => {
                  const isVerified = order.status === 'verified';
                  return (
                    <div
                      key={order.id}
                      className="p-5 rounded-lg border border-light-outline-variant bg-light-surface flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                    >
                      <div className="flex flex-col gap-1.5">
                        <div className="flex flex-wrap items-center gap-3 text-xs">
                          <span className="font-mono font-semibold text-light-primary">
                            {order.id}
                          </span>
                          <span aria-hidden="true" className="text-light-outline-variant">·</span>
                          <span
                            className={`inline-flex items-center gap-1 font-bold ${
                              isVerified ? 'text-success' : 'text-warning'
                            }`}
                          >
                            {isVerified ? (
                              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                            ) : (
                              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                            )}
                            <span>
                              {isVerified
                                ? isAr
                                  ? 'موثق ومنفذ'
                                  : isFr
                                    ? 'Vérifié & Exécuté'
                                    : 'Verified & Executed'
                                : isAr
                                  ? 'جاري التنفيذ'
                                  : isFr
                                    ? 'Exécution en cours'
                                    : 'Execution in Progress'}
                            </span>
                          </span>
                        </div>
                        <h4 className="font-headline text-lg font-bold text-light-on-surface">
                          {order.serviceTitle[lang]} — {order.countryLabel[lang].split('—')[0].trim()}
                        </h4>
                        <span className="text-xs text-light-on-surface-variant tabular-nums">
                          {order.dateUtc} · £{order.amount.toFixed(2)} ·{' '}
                          {order.orderedBy
                            ? `${isAr ? 'بواسطة' : 'Ordered by'} ${order.orderedBy}`
                            : `${isAr ? 'المستفيد' : 'Beneficiary'}: ${order.beneficiaryName}`}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {isVerified ? (
                          <button
                            type="button"
                            onClick={() => onVerifyId(order.id)}
                            className="px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-xs font-bold text-light-primary hover:border-light-primary transition-colors whitespace-nowrap"
                          >
                            {isAr ? 'الشهادة النهائية' : isFr ? 'Certificat final' : 'Final Certificate'}
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onOpenDeed(order)}
                            className="px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-xs font-bold text-light-on-surface hover:border-light-primary transition-colors whitespace-nowrap"
                          >
                            {isAr ? 'صك القبول / الفاتورة' : isFr ? 'Acte / Facture' : 'Deed / Invoice PDF'}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onNavigate('governance')}
                          className="px-3 py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-xs font-bold text-light-on-surface hover:border-light-primary transition-colors whitespace-nowrap"
                        >
                          {isAr ? 'عقد السلم' : isFr ? 'Contrat Salam' : 'Salam Contract'}
                        </button>
                        <button
                          type="button"
                          onClick={() => onReorder(order.serviceId)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-light-primary text-light-on-primary text-xs font-bold hover:bg-success transition-colors whitespace-nowrap"
                        >
                          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>
                            {isAr
                              ? 'إعادة الطلب بنقرة'
                              : isFr
                                ? 'Recommander'
                                : 'One-Click Reorder'}
                          </span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </section>

      {/* Referral Hub */}
      <section className="bg-light-primary text-light-on-primary rounded-xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <span className="text-xs font-bold text-light-secondary-container">
            {isAr ? 'مركز الإحالات' : isFr ? 'Hub Parrainage' : 'Referral Hub'}
          </span>
          <h2 className="font-headline text-2xl sm:text-3xl font-bold">
            {isAr
              ? 'ادعُ أصدقاءك واستبدل رصيدك بصدقات أو خصومات'
              : isFr
                ? 'Invitez vos proches et obtenez du crédit'
                : 'Invite Friends & Redeem Sadaqah Credit'}
          </h2>
          <p className="text-sm text-light-on-primary/90 leading-relaxed max-w-xl">
            {isAr
              ? 'شارك رابطك الخاص؛ كل توكيل مكتمل يمنحك نقاطاً قابلة للاستبدال بخصم £25 أو توزيع مصاحف.'
              : 'Share your unique link below. Every completed delegation awards points redeemable toward Quran distribution, Fidyah, or checkout discounts.'}
          </p>
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <input
              type="text"
              readOnly
              value={referralLink}
              aria-label="Your unique referral link"
              className="px-3.5 py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface font-mono text-xs sm:text-sm w-64 sm:w-72"
            />
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded bg-muted-gold text-charcoal text-sm font-bold hover:opacity-90 transition-opacity"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? (isAr ? 'تم النسخ!' : 'Copied!') : isAr ? 'نسخ الرابط' : 'Copy Link'}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('referral')}
              className="text-sm font-bold underline underline-offset-4 text-light-secondary-container hover:text-white"
            >
              {isAr ? 'سجل الإحالات الكامل' : 'Full Referral Log'}
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 bg-light-surface-container-lowest text-light-on-surface rounded-xl p-6 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-light-on-surface-variant">
              {isAr ? 'الرصيد المتاح' : 'Available Balance'}
            </span>
            <span className="font-mono text-sm font-semibold text-light-primary tabular-nums">
              {pointsBalance.toLocaleString()} pts (£{((pointsBalance / 1450) * 29).toFixed(2)})
            </span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-light-surface-container overflow-hidden">
            <div
              className="h-full bg-light-primary transition-all"
              style={{ width: `${Math.min(100, Math.round((pointsBalance / 2000) * 100))}%` }}
            />
          </div>
          <p className="text-xs text-light-on-surface-variant">
            {activeVoucher
              ? `${isAr ? 'كود الخصم مفعّل:' : 'Active voucher:'} ${activeVoucher} (£25 off)`
              : isAr
                ? '550 نقطة إضافية للحصول على باقة مصاحف مجانية.'
                : 'Redeem points directly for a £25 discount voucher at checkout.'}
          </p>
          <button
            type="button"
            onClick={onRedeemVoucher}
            disabled={Boolean(activeVoucher) || pointsBalance < 500}
            className="mt-1 w-full py-2.5 rounded bg-light-primary text-light-on-primary text-sm font-bold hover:bg-success disabled:opacity-50 transition-colors"
          >
            {activeVoucher
              ? isAr
                ? 'تم تفعيل كود £25'
                : '£25 Voucher Activated'
              : isAr
                ? 'استبدال النقاط بكود £25'
                : 'Redeem £25 Discount Voucher'}
          </button>
        </div>
      </section>
    </div>
  );
}
