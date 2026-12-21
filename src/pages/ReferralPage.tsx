import { useState } from 'react';
import { Check, Copy, Mail, MessageCircle } from 'lucide-react';
import { Lang, PageRoute, ReferralEntry } from '../types';

interface ReferralPageProps {
  lang: Lang;
  referrals: ReferralEntry[];
  pointsBalance: number;
  activeVoucher: string | null;
  onRedeemVoucher: () => void;
  onNavigate: (route: PageRoute) => void;
}

export function ReferralPage({
  lang,
  referrals,
  pointsBalance,
  activeVoucher,
  onRedeemVoucher,
  onNavigate,
}: ReferralPageProps) {
  const [copied, setCopied] = useState(false);
  const isAr = lang === 'ar';
  const isFr = lang === 'fr';
  const refLink = 'https://enabah.org.uk/ref/TARIQ-849';

  const handleCopy = () => {
    navigator.clipboard?.writeText(refLink).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-10">
      {/* Hero Referral Banner */}
      <section className="bg-light-primary text-light-on-primary rounded-xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col gap-3">
          <span className="text-xs font-bold text-light-secondary-container">
            {isAr
              ? 'برنامج «أرسل لصديق» · الدال على الخير كفاعله'
              : 'Refer a Friend Program · Share Goodness'}
          </span>
          <h1 className="font-headline text-2xl sm:text-4xl font-bold text-balance">
            {isAr
              ? 'شارك رابطك الخاص واجمع نقاط خصم مع كل طلب جديد'
              : isFr
                ? 'Partagez votre lien et cumulez des points de réduction'
                : 'Share Your Link & Earn Points on Every Completed Delegation'}
          </h1>
          <p className="text-sm sm:text-base text-light-on-primary/90 leading-relaxed">
            {isAr
              ? 'ينشأ لكل عميل يشتري أي خدمة رابط إحالة دائم؛ أرسله لعدد غير محدود من أصدقائك، ومع كل صديق يسجل ويتم طلبه تُضاف نقاط إلى رصيدك لاستبدالها بخصم مباشر.'
              : 'Every client receives a permanent referral link. Invite friends and community members; each completed delegation adds redeemable points toward direct checkout discounts.'}
          </p>
        </div>

        <div className="lg:col-span-5 bg-light-surface-container-lowest text-light-on-surface rounded-xl p-6 flex flex-col gap-3">
          <span className="text-xs font-bold text-light-secondary">
            {isAr ? 'رابط الإحالة الخاص بك' : 'Your Personal Referral Link'}
          </span>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={refLink}
              aria-label="Referral link"
              className="flex-1 min-w-0 px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface font-mono text-xs"
            />
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded bg-light-primary text-light-on-primary text-xs font-bold hover:bg-success transition-colors whitespace-nowrap"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? (isAr ? 'تم النسخ!' : 'Copied!') : isAr ? 'نسخ' : 'Copy'}</span>
            </button>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            <a
              href={`https://wa.me/?text=${encodeURIComponent(refLink)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-whatsapp-green text-on-whatsapp-green text-xs font-bold hover:opacity-95"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isAr ? 'مشاركة عبر واتساب' : 'Share on WhatsApp'}</span>
            </a>
            <a
              href={`mailto:?subject=Enabah%20Delegation&body=${encodeURIComponent(refLink)}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded border border-light-outline-variant text-xs font-bold text-light-on-surface hover:border-light-primary"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isAr ? 'إرسال بالإيميل' : 'Send via Email'}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Points & Ledger */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 flex flex-col gap-5">
          <div>
            <span className="text-xs font-bold text-light-secondary">
              {isAr ? 'رصيدك الحالي' : 'Current Balance'}
            </span>
            <div className="font-headline text-4xl font-bold text-light-primary tabular-nums mt-1">
              {pointsBalance.toLocaleString()} {isAr ? 'نقطة' : 'Points'}
            </div>
            <p className="text-sm text-light-on-surface-variant mt-1">
              {isAr
                ? 'تعادل خصم £25.00 عند شراء أي نسك قادم.'
                : 'Redeemable for a £25.00 direct discount at checkout.'}
            </p>
          </div>
          <div className="w-full h-3 rounded-full bg-light-surface-container overflow-hidden">
            <div
              className="h-full bg-light-primary transition-all"
              style={{ width: `${Math.min(100, Math.round((pointsBalance / 2000) * 100))}%` }}
            />
          </div>
          <button
            type="button"
            onClick={onRedeemVoucher}
            disabled={Boolean(activeVoucher) || pointsBalance < 500}
            className="py-3 rounded bg-light-primary text-light-on-primary text-sm font-bold hover:bg-success disabled:opacity-50 transition-colors"
          >
            {activeVoucher
              ? isAr
                ? 'تم تفعيل كود الخصم'
                : 'Discount Code Active'
              : isAr
                ? 'استبدال النقاط بكود خصم £25'
                : 'Redeem Points for £25 Voucher'}
          </button>

          {activeVoucher && (
            <div className="p-4 rounded-lg bg-success-container text-on-success-container text-xs font-bold flex flex-col gap-2">
              <span>
                {isAr
                  ? `تم تفعيل كود الخصم: ${activeVoucher} (صالح في صفحة الدفع).`
                  : `Voucher activated: ${activeVoucher} — ready to apply automatically at checkout.`}
              </span>
              <button
                type="button"
                onClick={() => onNavigate('catalog')}
                className="text-start underline underline-offset-2"
              >
                {isAr ? 'استخدمه الآن في صفحة الخدمات' : 'Use it on a delegation now'}
              </button>
            </div>
          )}
        </div>

        <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 flex flex-col gap-5">
          <h2 className="font-headline text-xl font-bold text-light-on-surface">
            {isAr
              ? 'سجل الأصدقاء المسجلين عبر رابطك'
              : isFr
                ? 'Historique de parrainage'
                : 'Referred Friends History'}
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse text-sm">
              <thead>
                <tr className="border-b border-light-outline-variant text-light-on-surface-variant text-xs font-bold">
                  <th className="py-3 pe-4 text-start">{isAr ? 'الصديق' : 'Friend'}</th>
                  <th className="py-3 pe-4 text-start">{isAr ? 'الخدمة المشتراة' : 'Service'}</th>
                  <th className="py-3 pe-4 text-end">{isAr ? 'النقاط' : 'Points'}</th>
                  <th className="py-3 text-end">{isAr ? 'الحالة' : 'Status'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {referrals.map((entry) => (
                  <tr key={entry.id}>
                    <td className="py-3.5 pe-4 font-bold text-light-on-surface">
                      {entry.friendName}
                      <span className="block text-xs font-normal text-light-on-surface-variant">
                        {entry.date}
                      </span>
                    </td>
                    <td className="py-3.5 pe-4">{entry.serviceName[lang]}</td>
                    <td className="py-3.5 pe-4 text-end font-mono font-semibold text-light-primary tabular-nums">
                      +{entry.points}
                    </td>
                    <td className="py-3.5 text-end text-xs font-bold text-success">
                      {entry.status === 'completed'
                        ? isAr
                          ? 'مكتمل'
                          : 'Completed'
                        : isAr
                          ? 'قيد الانتظار'
                          : 'Pending'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
