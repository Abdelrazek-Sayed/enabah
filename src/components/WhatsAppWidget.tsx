import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { Lang } from '../types';

interface WhatsAppWidgetProps {
  lang: Lang;
}

export function WhatsAppWidget({ lang }: WhatsAppWidgetProps) {
  const [open, setOpen] = useState(false);
  const isAr = lang === 'ar';
  const isFr = lang === 'fr';

  return (
    <div
      className={`fixed bottom-5 z-50 flex flex-col gap-2 no-print ${
        isAr ? 'left-5 items-start' : 'right-5 items-end'
      }`}
    >
      {open && (
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 w-72 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="font-bold text-sm text-light-on-surface">
              {isAr
                ? 'مكتب التنسيق والشرعية — إنابة'
                : isFr
                  ? 'Bureau Charia & Commandes'
                  : 'Enabah Sharia & Order Desk'}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp support popover"
              className="text-light-on-surface-variant hover:text-light-on-surface p-0.5 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-light-on-surface-variant leading-relaxed mb-3">
            {isAr
              ? 'تواصل مباشرة مع منسقي لندن ومكة المكرمة بخصوص توكيلك أو شهادة التنفيذ.'
              : isFr
                ? 'Échangez directement avec nos coordinateurs à Londres et La Mecque au sujet de votre acte.'
                : 'Speak directly with our London & Makkah coordinators regarding your delegation or certificate.'}
          </p>
          <a
            href="https://wa.me/442079460912"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-whatsapp-green text-on-whatsapp-green text-sm font-bold hover:opacity-95 transition-opacity"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>
              {isAr ? 'ابدأ محادثة واتساب' : isFr ? 'Ouvrir WhatsApp' : 'Start WhatsApp Chat'}
            </span>
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-whatsapp-green text-on-whatsapp-green text-sm font-bold shadow-lg hover:opacity-95 transition-opacity"
      >
        <MessageCircle className="w-5 h-5" aria-hidden="true" />
        <span>
          {isAr ? 'واتساب الدعم' : isFr ? 'Support WhatsApp' : 'WhatsApp Support'}
        </span>
      </button>
    </div>
  );
}
