import { Mail, MessageCircle, Printer, ShieldCheck } from 'lucide-react';
import { Lang, OrderRecord, PageRoute } from '../types';
import { QrMatrix } from '../components/QrMatrix';

interface DeedEmailPageProps {
  lang: Lang;
  order: OrderRecord;
  onNavigate: (route: PageRoute) => void;
}

export function DeedEmailPage({ lang, order, onNavigate }: DeedEmailPageProps) {
  const isAr = lang === 'ar';
  const isFr = lang === 'fr';

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left: Downloadable / Printable Order Acceptance Deed */}
      <section className="lg:col-span-7 bg-light-surface-container-lowest border-2 border-light-primary rounded-xl p-6 sm:p-10 flex flex-col gap-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-light-outline-variant pb-5">
          <div>
            <span className="text-xs font-bold text-light-secondary">
              {isAr
                ? 'وثيقة رسمية · صك قبول الطلب'
                : isFr
                  ? 'Document officiel · Acte d’acceptation'
                  : 'Official Document · Order Acceptance Deed'}
            </span>
            <h1 className="font-headline text-2xl sm:text-3xl font-bold text-light-primary mt-1">
              {order.status === 'verified'
                ? isAr
                  ? 'تم التنفيذ والتوثيق بنجاح'
                  : isFr
                    ? 'Exécution vérifiée & scellée'
                    : 'Execution Verified & Sealed'
                : isAr
                  ? 'تم استلام طلبك — جاري التنفيذ'
                  : isFr
                    ? 'Commande reçue — Exécution en cours'
                    : 'Order Accepted — Execution in Progress'}
            </h1>
          </div>
          <QrMatrix value={order.id} size={72} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div className="p-4 rounded-lg bg-light-surface border border-light-outline-variant">
            <span className="text-xs font-bold text-light-on-surface-variant block mb-1">
              {isAr ? 'رقم الطلب / الصك' : isFr ? 'Numéro de commande / acte' : 'Order / Deed ID'}
            </span>
            <span className="font-mono font-semibold text-light-primary break-all">
              {order.id}
            </span>
          </div>
          <div className="p-4 rounded-lg bg-light-surface border border-light-outline-variant">
            <span className="text-xs font-bold text-light-on-surface-variant block mb-1">
              {isAr ? 'نوع النسك والبلد' : isFr ? 'Rite & pays' : 'Ritual & Country'}
            </span>
            <span className="font-bold text-light-on-surface">
              {order.serviceTitle[lang]} · {order.countryLabel[lang].split('—')[0].trim()}
            </span>
          </div>
          <div className="p-4 rounded-lg bg-light-surface border border-light-outline-variant">
            <span className="text-xs font-bold text-light-on-surface-variant block mb-1">
              {isAr ? 'الموكِّل / المستفيد' : isFr ? 'Mandant / Bénéficiaire' : 'Delegator / Beneficiary'}
            </span>
            <span className="font-bold text-light-on-surface">
              {order.delegatorName} ({order.beneficiaryName})
            </span>
          </div>
          <div className="p-4 rounded-lg bg-light-surface border border-light-outline-variant">
            <span className="text-xs font-bold text-light-on-surface-variant block mb-1">
              {isAr ? 'صيغة التعاقد' : isFr ? 'Contrat' : 'Contract Format'}
            </span>
            <span className="font-bold text-light-on-surface tabular-nums">
              {isAr
                ? `عقد سَلَم مدفوع بالكامل (£${order.amount})`
                : isFr
                  ? `Contrat Salam payé (£${order.amount})`
                  : `Paid Salam Contract (£${order.amount})`}
            </span>
          </div>
        </div>

        <p className="text-sm text-light-on-surface-variant leading-relaxed">
          {isAr
            ? 'نشكرك على توكيل منصة إنابة. تم تسجيل عقد السَلَم بنجاح وبدأ فريقنا الميداني إجراءات التنفيذ. ستصلك التحديثات ومقطع الفيديو بالاسم ورقم الطلب عبر واتساب.'
            : isFr
              ? 'Merci de votre confiance. Votre contrat Salam a été enregistré et notre équipe terrain a démarré la préparation. Vous recevrez les mises à jour et la preuve vidéo via WhatsApp.'
              : 'Thank you for delegating with Enabah. Your Salam Contract has been countersigned and assigned to our field coordinators. Updates and named video proof will be sent via WhatsApp and saved inside your dashboard.'}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-light-outline-variant no-print">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-5 py-3 rounded bg-light-primary text-light-on-primary text-sm font-bold hover:bg-success transition-colors"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>
              {isAr ? 'طباعة / حفظ PDF' : isFr ? 'Imprimer / PDF' : 'Print / Save PDF'}
            </span>
          </button>
          <a
            href="https://wa.me/442079460912"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded bg-whatsapp-green text-on-whatsapp-green text-sm font-bold hover:opacity-95 transition-opacity"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>
              {isAr
                ? 'متابعة التنفيذ على واتساب'
                : isFr
                  ? 'Suivi sur WhatsApp'
                  : 'Track on WhatsApp'}
            </span>
          </a>
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded border border-light-primary text-light-primary text-sm font-bold hover:bg-light-surface-container-low transition-colors"
          >
            <span>
              {isAr ? 'حفظ الصك في حسابي' : isFr ? 'Ouvrir mon compte' : 'Save to My Account'}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs text-light-on-surface-variant">
          <ShieldCheck className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
          <span>Enabah Delegation Services Ltd · UK Co. No. 14892034 · Timestamp: {order.dateUtc}</span>
        </div>
      </section>

      {/* Right: Automated Thank-You Email Preview */}
      <section className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 flex flex-col gap-5 no-print">
        <div className="flex items-center justify-between border-b border-light-outline-variant pb-4">
          <span className="text-xs font-bold text-light-secondary">
            {isAr
              ? 'معاينة رسالة البريد التلقائية'
              : isFr
                ? 'Aperçu de l’e-mail automatique'
                : 'Automated Thank-You Email Preview'}
          </span>
          <Mail className="w-5 h-5 text-light-primary" aria-hidden="true" />
        </div>

        <div className="text-sm flex flex-col gap-3 bg-light-surface p-5 rounded-lg border border-light-outline-variant leading-relaxed">
          <div className="text-xs text-light-on-surface-variant pb-2 border-b border-light-outline-variant flex flex-col gap-1">
            <span>
              <strong>To:</strong> {order.email}
            </span>
            <span>
              <strong>From:</strong> deeds@enabah.org.uk
            </span>
          </div>
          <p className="font-bold text-light-primary text-balance">
            {isAr
              ? `الموضوع: شكراً لتوكيلك منصة إنابة — صك قبول الطلب #${order.id}`
              : isFr
                ? `Objet : Merci pour votre délégation Enabah — Acte #${order.id}`
                : `Subject: Thank you for trusting Enabah — Order Acceptance Deed #${order.id}`}
          </p>
          <p>
            {isAr
              ? `السلام عليكم ورحمة الله وبركاته، الأخ/ ${order.delegatorName}،`
              : `Assalamu Alaikum ${order.delegatorName},`}
          </p>
          <p>
            {isAr
              ? `نشكركم على ثقتكم في منصة إنابة. تم قبول طلبكم (${order.serviceTitle.ar}) وبدء إجراءات التنفيذ الميداني.`
              : `Thank you for your trust in Enabah. Your delegation for ${order.serviceTitle[lang]} has been accepted and assigned to our verified field team.`}
          </p>
          <p>
            {isAr
              ? 'مرفق لكم صك قبول الطلب، وللتواصل المباشر مع فريق التنفيذ واستلام الفيديو فور إتمام النسك يرجى مراسلتنا عبر واتساب.'
              : 'Attached is your official Order Acceptance Deed. Once executed, your named video link and QR-stamped certificate will be dispatched via WhatsApp and saved in your dashboard.'}
          </p>
          <p className="text-xs text-light-on-surface-variant pt-3 border-t border-light-outline-variant">
            Enabah Delegation Services Ltd · UK Co. No. 14892034
            <br />
            71-75 Shelton Street, Covent Garden, London, WC2H 9JQ
          </p>
        </div>
      </section>
    </div>
  );
}
