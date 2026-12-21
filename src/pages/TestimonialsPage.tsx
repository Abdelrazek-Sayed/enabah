import { FormEvent, useState } from 'react';
import { PlayCircle, Youtube } from 'lucide-react';
import { Lang, TestimonialItem } from '../types';
import { SmartImage } from '../components/SmartImage';

interface TestimonialsPageProps {
  lang: Lang;
  testimonials: TestimonialItem[];
  onAddTestimonial: (item: TestimonialItem) => void;
}

export function TestimonialsPage({
  lang,
  testimonials,
  onAddTestimonial,
}: TestimonialsPageProps) {
  const [filter, setFilter] = useState<'all' | 'video' | 'text'>('all');
  const [orderId, setOrderId] = useState('');
  const [consentType, setConsentType] = useState<'video' | 'text'>('video');
  const [authorName, setAuthorName] = useState('');
  const [quoteText, setQuoteText] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const isAr = lang === 'ar';
  const isFr = lang === 'fr';

  const visibleVideo = testimonials.filter(
    (t) => t.type === 'video' && (filter === 'all' || filter === 'video'),
  );
  const visibleText = testimonials.filter(
    (t) => t.type === 'text' && (filter === 'all' || filter === 'text'),
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const newItem: TestimonialItem = {
      id: `rev-${Date.now()}`,
      type: consentType,
      title: {
        en: 'Verified Client Experience',
        ar: 'تجربة عميل موثقة',
        fr: 'Expérience client vérifiée',
      },
      quote: {
        en: `“${quoteText.trim()}”`,
        ar: `«${quoteText.trim()}»`,
        fr: `« ${quoteText.trim()} »`,
      },
      author: {
        en: authorName.trim() || 'Enabah Client',
        ar: authorName.trim() || 'عميل إنابة',
        fr: authorName.trim() || 'Client Enabah',
      },
      location: {
        en: consentType === 'text' ? 'Privacy Protected (Text)' : 'Verified YouTube Consent',
        ar: consentType === 'text' ? 'شهادة نصية فقط' : 'بموافقة خطية (فيديو)',
        fr: consentType === 'text' ? 'Texte confidentiel' : 'Consentement vidéo',
      },
      orderId: orderId.trim() || 'ENB-2026-UK-84920',
      youtubeUrl: consentType === 'video' ? 'https://youtube.com' : undefined,
    };
    onAddTestimonial(newItem);
    setOrderId('');
    setAuthorName('');
    setQuoteText('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-10">
      {/* Hero Banner */}
      <section className="bg-light-primary text-light-on-primary rounded-xl p-6 sm:p-10 flex flex-wrap items-center justify-between gap-6">
        <div className="max-w-2xl flex flex-col gap-3">
          <span className="text-xs font-bold text-light-secondary-container">
            {isAr
              ? 'قناة إنابة الموثقة · آراء العملاء'
              : 'Verified Enabah Channel · Customer Voices'}
          </span>
          <h1 className="font-headline text-2xl sm:text-4xl font-bold text-balance">
            {isAr
              ? 'تجارب حقيقية موثقة بالفيديو والرسائل النصية'
              : isFr
                ? 'Expériences réelles en vidéo et témoignages écrits'
                : 'Authentic Experiences Documented by Video & Written Notes'}
          </h1>
          <p className="text-sm sm:text-base text-light-on-primary/90 leading-relaxed">
            {isAr
              ? 'بعد إتمام كل نسك وإرسال فيديو التوثيق للعميل، نتيح له مشاركة رأيه بفيديو قصير على قناتنا الرسمية في يوتيوب (بعد موافقته الخطية) أو برسالة نصية تحفظ خصوصيته.'
              : 'After completing each ritual and sending proof to the client, families may share a short reflection on our YouTube channel (with written consent) or submit a private text note.'}
          </p>
        </div>

        <a
          href="https://youtube.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-3 rounded bg-light-secondary-container text-light-on-secondary-container text-sm font-bold hover:opacity-95 transition-opacity whitespace-nowrap"
        >
          <Youtube className="w-5 h-5" aria-hidden="true" />
          <span>
            {isAr
              ? 'زيارة قناة يوتيوب'
              : isFr
                ? 'Visiter la chaîne YouTube'
                : 'Visit YouTube Channel'}
          </span>
        </a>
      </section>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="font-headline text-2xl font-bold text-light-on-surface">
          {isAr ? 'شهادات عملائنا' : isFr ? 'Témoignages vérifiés' : 'Verified Client Stories'}
        </h2>
        <div
          className="inline-flex items-center gap-1 p-1 bg-light-surface-container-low rounded-lg border border-light-outline-variant"
          role="group"
          aria-label="Filter testimonials"
        >
          {(
            [
              { id: 'all' as const, label: isAr ? 'الكل' : isFr ? 'Tous' : 'All' },
              { id: 'video' as const, label: isAr ? 'فيديو يوتيوب' : isFr ? 'Vidéo YouTube' : 'YouTube Video' },
              { id: 'text' as const, label: isAr ? 'رسائل نصية' : isFr ? 'Texte uniquement' : 'Text Only' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-bold whitespace-nowrap transition-colors ${
                filter === tab.id
                  ? 'bg-light-primary text-light-on-primary shadow-sm'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Video Testimonials */}
      {visibleVideo.length > 0 && (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {visibleVideo.map((item) => (
            <article
              key={item.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 overflow-hidden bg-light-surface-container-low">
                  <SmartImage
                    src={item.image ?? ''}
                    alt={item.title[lang]}
                    className="w-full h-full object-cover"
                    fallbackIcon="landmark"
                    fallbackLabel={item.title[lang]}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-4">
                    <a
                      href={item.youtubeUrl || 'https://youtube.com'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-light-primary/90 px-3 py-1.5 rounded hover:bg-light-primary transition-colors"
                    >
                      <PlayCircle className="w-4 h-4" aria-hidden="true" />
                      <span>YouTube Video</span>
                    </a>
                  </div>
                </div>
                <div className="p-5 flex flex-col gap-2">
                  <h3 className="font-bold text-base text-light-on-surface">
                    {item.title[lang]}
                  </h3>
                  <p className="text-sm text-light-on-surface-variant leading-relaxed">
                    {item.quote[lang]}
                  </p>
                </div>
              </div>
              <div className="px-5 py-3.5 border-t border-light-outline-variant flex items-center justify-between gap-2 text-xs text-light-on-surface-variant">
                <span>
                  {item.author[lang]} · {item.location[lang]}
                </span>
                <span className="font-mono text-light-primary shrink-0">{item.orderId}</span>
              </div>
            </article>
          ))}
        </section>
      )}

      {/* Text Testimonials + Submission Form */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 flex flex-col gap-4">
          <h2 className="font-headline text-2xl font-bold text-light-on-surface">
            {isAr
              ? 'شهادات نصية (عملاء فضّلوا الخصوصية)'
              : isFr
                ? 'Témoignages écrits (Confidentialité)'
                : 'Text Testimonials (Privacy-Preferring Clients)'}
          </h2>
          {visibleText.length === 0 ? (
            <p className="text-sm text-light-on-surface-variant">
              {isAr ? 'اختر "الكل" أو "رسائل نصية" لعرض الشهادات المكتوبة.' : 'Switch filter to All or Text Only to view written client notes.'}
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {visibleText.map((item) => (
                <article
                  key={item.id}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex flex-col justify-between gap-4"
                >
                  <p className="text-sm text-light-on-surface leading-relaxed">
                    {item.quote[lang]}
                  </p>
                  <div className="text-xs font-bold text-light-secondary">
                    {item.author[lang]} · {item.location[lang]}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 sm:p-8 flex flex-col gap-4">
          <h2 className="font-headline text-xl font-bold text-light-on-surface">
            {isAr
              ? 'شارك شهادتك (فيديو أو نص)'
              : isFr
                ? 'Partager votre témoignage'
                : 'Share Your Experience'}
          </h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input
              type="text"
              required
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder={isAr ? 'الاسم أو الكنية' : 'Your name or initials'}
              className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface text-sm"
            />
            <input
              type="text"
              required
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder={isAr ? 'رقم الطلب (مثال: ENB-2026-8492)' : 'Order ID (e.g. ENB-2026-8492)'}
              className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface font-mono text-sm"
            />
            <select
              value={consentType}
              onChange={(e) => setConsentType(e.target.value as 'video' | 'text')}
              className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface text-sm"
            >
              <option value="video">
                {isAr
                  ? 'أوافق على نشر فيديو قصير على يوتيوب'
                  : 'I consent to a short YouTube video'}
              </option>
              <option value="text">
                {isAr
                  ? 'أفضل نشر شهادة نصية فقط بدون فيديو'
                  : 'Prefer text-only testimonial (private)'}
              </option>
            </select>
            <textarea
              rows={3}
              required
              value={quoteText}
              onChange={(e) => setQuoteText(e.target.value)}
              placeholder={isAr ? 'اكتب انطباعك عن الخدمة...' : 'Write your experience with Enabah...'}
              className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface text-sm"
            />
            <button
              type="submit"
              className="py-2.5 rounded bg-light-primary text-light-on-primary text-sm font-bold hover:bg-success transition-colors"
            >
              {isAr ? 'إرسال الشهادة' : isFr ? 'Envoyer' : 'Submit Testimonial'}
            </button>
            {submitted && (
              <p className="p-3 rounded bg-success-container text-on-success-container text-xs font-bold">
                {isAr
                  ? 'تمت إضافة شهادتك بنجاح وعرضها ضمن آراء العملاء.'
                  : 'Thank you — your testimonial has been published to the list.'}
              </p>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}
