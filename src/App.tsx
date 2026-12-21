import { useEffect, useState } from 'react';
import {
  INITIAL_CAMPAIGNS,
  INITIAL_CERTIFICATES,
  INITIAL_ORDERS,
  INITIAL_REFERRALS,
  INITIAL_TESTIMONIALS,
} from './data/amanaData';
import {
  CertificateRecord,
  Lang,
  OrderRecord,
  OrderStatus,
  PageRoute,
  ReminderSettings,
  TestimonialItem,
  UserProfile,
} from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { DeedEmailPage } from './pages/DeedEmailPage';
import { DashboardPage } from './pages/DashboardPage';
import { VerifyPage } from './pages/VerifyPage';
import { GovernancePage } from './pages/GovernancePage';
import { AboutPage } from './pages/AboutPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { ReferralPage } from './pages/ReferralPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';

const STORAGE_KEY = 'enabah_app_state_v1';

interface PersistedState {
  lang: Lang;
  orders: OrderRecord[];
  certificates: CertificateRecord[];
  testimonials: TestimonialItem[];
  reminders: ReminderSettings;
  pointsBalance: number;
  activeVoucher: string | null;
  user: UserProfile;
}

function loadState(): PersistedState {
  const defaults: PersistedState = {
    lang: 'en',
    orders: INITIAL_ORDERS,
    certificates: INITIAL_CERTIFICATES,
    testimonials: INITIAL_TESTIMONIALS,
    reminders: { dhulHijjah: true, ramadan: true },
    pointsBalance: 1450,
    activeVoucher: null,
    user: {
      name: 'Tariq Al-Mansoor',
      country: 'United Kingdom',
      email: 'tariq.mansoor@example.co.uk',
      signedIn: true,
    },
  };

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      lang: parsed.lang === 'ar' || parsed.lang === 'fr' ? parsed.lang : 'en',
      orders: Array.isArray(parsed.orders) && parsed.orders.length > 0 ? parsed.orders : defaults.orders,
      certificates:
        Array.isArray(parsed.certificates) && parsed.certificates.length > 0
          ? parsed.certificates
          : defaults.certificates,
      testimonials:
        Array.isArray(parsed.testimonials) && parsed.testimonials.length > 0
          ? parsed.testimonials
          : defaults.testimonials,
      reminders: parsed.reminders ?? defaults.reminders,
      pointsBalance:
        typeof parsed.pointsBalance === 'number' ? parsed.pointsBalance : defaults.pointsBalance,
      activeVoucher: parsed.activeVoucher ?? null,
      user: parsed.user ?? defaults.user,
    };
  } catch {
    return defaults;
  }
}

export default function App() {
  const initial = loadState();
  const [lang, setLang] = useState<Lang>(initial.lang);
  const [route, setRoute] = useState<PageRoute>('home');
  const [selectedServiceId, setSelectedServiceId] = useState<string>('udhiyah');
  const [orders, setOrders] = useState<OrderRecord[]>(initial.orders);
  const [certificates, setCertificates] = useState<CertificateRecord[]>(initial.certificates);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(initial.testimonials);
  const [reminders, setReminders] = useState<ReminderSettings>(initial.reminders);
  const [pointsBalance, setPointsBalance] = useState<number>(initial.pointsBalance);
  const [activeVoucher, setActiveVoucher] = useState<string | null>(initial.activeVoucher);
  const [user, setUser] = useState<UserProfile>(initial.user);
  const [activeDeedOrder, setActiveDeedOrder] = useState<OrderRecord>(initial.orders[0]);
  const [verifyQueryId, setVerifyQueryId] = useState<string>(initial.certificates[0].id);

  // Sync HTML lang and dir attributes for full RTL/LTR support
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  // Persist user workflow state to localStorage
  useEffect(() => {
    const state: PersistedState = {
      lang,
      orders,
      certificates,
      testimonials,
      reminders,
      pointsBalance,
      activeVoucher,
      user,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [lang, orders, certificates, testimonials, reminders, pointsBalance, activeVoucher, user]);

  const navigate = (next: PageRoute) => {
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    navigate('checkout');
  };

  const handleCreateOrder = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setActiveDeedOrder(order);
    setPointsBalance((prev) => prev + 250);
    if (order.discountApplied && order.discountApplied > 0) {
      setActiveVoucher(null);
    }
  };

  const handleOpenDeed = (order: OrderRecord) => {
    setActiveDeedOrder(order);
    navigate('deed');
  };

  const handleVerifyId = (id: string) => {
    setVerifyQueryId(id);
    navigate('verify');
  };

  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, status, videoReady: status === 'verified' } : o,
      ),
    );
  };

  const handleIssueCertificate = (cert: CertificateRecord) => {
    setCertificates((prev) => {
      const existing = prev.findIndex((c) => c.id === cert.id);
      if (existing >= 0) {
        const next = [...prev];
        next[existing] = cert;
        return next;
      }
      return [cert, ...prev];
    });
  };

  const handleToggleReminder = (key: keyof ReminderSettings) => {
    setReminders((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleRedeemVoucher = () => {
    if (activeVoucher || pointsBalance < 500) return;
    setActiveVoucher('ENABAH25-REF');
    setPointsBalance((prev) => Math.max(0, prev - 500));
  };

  const handleAddTestimonial = (item: TestimonialItem) => {
    setTestimonials((prev) => [item, ...prev]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header
        lang={lang}
        onLangChange={setLang}
        route={route}
        onNavigate={navigate}
        user={user}
      />

      <main className="flex-1">
        {route === 'home' && (
          <HomePage
            lang={lang}
            onNavigate={navigate}
            onSelectService={handleSelectService}
          />
        )}
        {route === 'catalog' && (
          <CatalogPage lang={lang} onSelectService={handleSelectService} />
        )}
        {route === 'checkout' && (
          <CheckoutPage
            lang={lang}
            serviceId={selectedServiceId}
            user={user}
            activeVoucher={activeVoucher}
            onCreateOrder={handleCreateOrder}
            onNavigate={navigate}
            onOpenDeed={handleOpenDeed}
            onSelectService={handleSelectService}
          />
        )}
        {route === 'deed' && (
          <DeedEmailPage
            lang={lang}
            order={activeDeedOrder}
            onNavigate={navigate}
          />
        )}
        {route === 'dashboard' && (
          <DashboardPage
            lang={lang}
            user={user}
            orders={orders}
            reminders={reminders}
            pointsBalance={pointsBalance}
            onToggleReminder={handleToggleReminder}
            onNavigate={navigate}
            onOpenDeed={handleOpenDeed}
            onVerifyId={handleVerifyId}
            onReorder={handleSelectService}
            onRedeemVoucher={handleRedeemVoucher}
            activeVoucher={activeVoucher}
          />
        )}
        {route === 'verify' && (
          <VerifyPage
            lang={lang}
            certificates={certificates}
            initialId={verifyQueryId}
          />
        )}
        {route === 'governance' && (
          <GovernancePage lang={lang} campaigns={INITIAL_CAMPAIGNS} />
        )}
        {route === 'about' && (
          <AboutPage lang={lang} onNavigate={navigate} />
        )}
        {route === 'testimonials' && (
          <TestimonialsPage
            lang={lang}
            testimonials={testimonials}
            onAddTestimonial={handleAddTestimonial}
          />
        )}
        {route === 'referral' && (
          <ReferralPage
            lang={lang}
            referrals={INITIAL_REFERRALS}
            pointsBalance={pointsBalance}
            activeVoucher={activeVoucher}
            onRedeemVoucher={handleRedeemVoucher}
            onNavigate={navigate}
          />
        )}
        {route === 'contact' && (
          <ContactPage
            lang={lang}
            user={user}
            onLogin={setUser}
            onNavigate={navigate}
          />
        )}
        {route === 'admin' && (
          <AdminPage
            lang={lang}
            orders={orders}
            certificates={certificates}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onIssueCertificate={handleIssueCertificate}
            onNavigate={navigate}
            onVerifyId={handleVerifyId}
          />
        )}
      </main>

      <Footer lang={lang} onNavigate={navigate} />
      <WhatsAppWidget lang={lang} />
    </div>
  );
}
