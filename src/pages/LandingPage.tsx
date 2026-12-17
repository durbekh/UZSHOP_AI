import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  Check,
  ChevronDown,
  CreditCard,
  ExternalLink,
  Menu,
  Package,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Star,
  Wand2,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Logo } from '@/components/shared/Logo';
import { IkatPattern } from '@/components/shared/IkatPattern';
import { FadeRise, HoverLiftCard } from '@/components/shared/MotionPrimitives';
import { ProductVisual } from '@/components/shared/ProductVisual';
import { CATEGORY_PRESETS } from '@/data/seed';
import { useApp } from '@/context/AppContext';
import { cn, formatUZS } from '@/lib/utils';
import type { StoreCategory } from '@/types';

const TEMPLATE_CATEGORIES: StoreCategory[] = [
  'Kiyim',
  'Elektronika',
  'Kosmetika',
  'Oziq-ovqat',
  'Hunarmandchilik',
  'Uy-roʻzgʻor',
];

const FEATURES = [
  {
    icon: Sparkles,
    title: 'AI doʻkon yaratish',
    desc: 'Bir necha savolga javob bering — AI siz uchun logotip, ranglar, sahifalar va namuna mahsulotlarni 10 soniyada yaratadi.',
  },
  {
    icon: Wand2,
    title: 'AI mahsulot taʼrifi',
    desc: 'Mahsulot nomini kiriting, sunʼiy intellekt xaridorlarni jalb qiluvchi oʻzbekcha taʼrifni darhol yozib beradi.',
  },
  {
    icon: Package,
    title: 'Buyurtmalar boshqaruvi',
    desc: 'Yangi buyurtmalarni bir oynada qabul qiling, kuryerga topshiring va holatini real vaqtda kuzating.',
  },
  {
    icon: CreditCard,
    title: 'Mahalliy toʻlovlar',
    desc: 'Click, Payme, Uzum va naqd toʻlov usullari bilan tayyor checkout sahifasi mijozlar uchun bir zumda ishlaydi.',
  },
  {
    icon: Smartphone,
    title: 'Mobilga moslashgan',
    desc: 'Oʻzbekistondagi 85% xaridorlar telefondan kiradi — doʻkoningiz har qanday ekranda tez va chiroyli ochiladi.',
  },
  {
    icon: BarChart3,
    title: 'Statistika va AI tahlil',
    desc: 'Shaharlar kesimidagi savdo, top mahsulotlar va AI maslahatchi orqali daromadingizni oshiring.',
  },
];

const TESTIMONIALS = [
  {
    name: 'Dilnoza Karimova',
    role: 'Atlas & Silk asoschisi, Toshkent',
    quote:
      'Avval Instagram orqali buyurtma yozib olishga qiynalardik. UZSHOP AI bilan 5 daqiqada tayyor sayt ochdik, hozir barcha buyurtmalar tartibli keladi.',
    metric: '+42% buyurtmalar',
  },
  {
    name: 'Sardorbek Xolmatov',
    role: 'TexnoLine UZ, Samarqand',
    quote:
      'AI mahsulot taʼriflarini shunchalik tabiiy oʻzbek tilida yozib beradiki, vaqtimiz 3 barobar tejaldi. Click va Payme tayyorligi juda qulay.',
    metric: '120+ mahsulot',
  },
  {
    name: 'Kamola Ismoilova',
    role: 'Rishton Craft, Fargʻona',
    quote:
      'Milliy uslubdagi shablon bizning sopol buyumlarimizga juda mos tushdi. Endi Toshkent va xorijdan ham oson buyurtma olishimiz mumkin.',
    metric: '18 mln soʻm / oy',
  },
];

const FAQS = [
  {
    q: 'Dasturlash yoki dizayn bilimi kerakmi?',
    a: 'Mutlaqo kerak emas. Siz doʻkoningiz nomi, yoʻnalishi va rangini tanlaysiz, qolgan barcha texnik va dizayn ishlarini AI bajaradi.',
  },
  {
    q: 'Doʻkon yaratish qancha vaqt oladi?',
    a: 'Savollarga javob berish uchun 1 daqiqa va AI doʻkonni yigʻib berishi uchun atigi bir necha soniya kifoya. Darhol mahsulot qoʻshib sotuvni boshlashingiz mumkin.',
  },
  {
    q: 'Click, Payme va Uzum bilan qanday ishlaydi?',
    a: 'Checkout sahifasida mahalliy toʻlov usullari oldindan sozlangan. Biznes va Pro tariflarida oʻz merchangizni bir necha klikda ulashingiz mumkin.',
  },
  {
    q: 'Oʻz domeningizni (masalan, brendim.uz) ulash mumkinmi?',
    a: 'Ha, har bir doʻkonga bepul uzshop.uz/store/nomingiz havolasi beriladi. Biznes va Pro tariflarida esa shaxsiy .uz domeningizni ulash imkoniyati mavjud.',
  },
  {
    q: 'Telegram bot yoki kanal bilan integratsiya bormi?',
    a: 'Ha, yangi buyurtmalar haqida bildirishnomalar va tayyor doʻkon havolasini Telegram kanalingizga biriktirib mijozlarni toʻgʻri savatchaga yoʻnaltirishingiz mumkin.',
  },
  {
    q: 'Bepul tarifda cheklovlar bormi?',
    a: 'Boshlangʻich tarifda 1 ta doʻkon va 15 tagacha mahsulot joylash mutlaqo bepul. Biznesingiz kengayganda istalgan payt Biznes yoki Pro tarifiga oʻtishingiz mumkin.',
  },
];

export function LandingPage() {
  const { loginDemo } = useApp();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [yearly, setYearly] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleDemo = () => {
    loginDemo();
    navigate('/dashboard');
  };

  const plans = [
    {
      name: 'Boshlangʻich',
      desc: 'Yangi boshlayotganlar va gʻoyani sinab koʻrish uchun',
      monthly: 0,
      highlight: false,
      features: [
        '1 ta AI internet-doʻkon',
        '15 tagacha mahsulot',
        'uzshop.uz subdomeni',
        'Buyurtmalarni boshqarish',
      ],
      cta: 'Bepul boshlash',
    },
    {
      name: 'Biznes',
      desc: 'Faol sotayotgan doʻkonlar va kichik brendlar uchun',
      monthly: 149000,
      highlight: true,
      features: [
        'Cheksiz mahsulotlar',
        'AI taʼrif va reklama matnlari',
        'Click, Payme, Uzum integratsiyasi',
        'Shaxsiy .uz domen ulash',
        'Kengaytirilgan shaharlar statistikasi',
      ],
      cta: 'Biznesni tanlash',
    },
    {
      name: 'Pro',
      desc: 'Katta jamoalar va bir nechta doʻkon egalari uchun',
      monthly: 399000,
      highlight: false,
      features: [
        '5 tagacha alohida doʻkon',
        'Shaxsiy AI biznes maslahatchi',
        'Ustuvor 24/7 qoʻllab-quvvatlash',
        'Jamoa aʼzolari uchun ruxsatlar',
      ],
      cta: 'Pro tarifini tanlash',
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Sticky Navbar */}
      <header
        className={cn(
          'sticky top-0 z-40 transition-all duration-200',
          scrolled
            ? 'border-b border-border bg-background/85 backdrop-blur-md shadow-soft'
            : 'bg-transparent'
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" aria-label="UZSHOP AI bosh sahifa">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-muted md:flex">
            <a href="#imkoniyatlar" className="hover:text-foreground transition-colors">
              Imkoniyatlar
            </a>
            <a href="#shablonlar" className="hover:text-foreground transition-colors">
              Shablonlar
            </a>
            <a href="#narxlar" className="hover:text-foreground transition-colors">
              Narxlar
            </a>
            <a href="#faq" className="hover:text-foreground transition-colors">
              FAQ
            </a>
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            <Link to="/kirish">
              <Button variant="ghost" size="sm">
                Kirish
              </Button>
            </Link>
            <Link to="/royxatdan-otish">
              <Button size="sm">Bepul boshlash</Button>
            </Link>
          </div>

          <button
            type="button"
            aria-label="Menyuni ochish"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-border bg-surface md:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-b border-border bg-surface px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium">
              <a
                href="#imkoniyatlar"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 text-foreground"
              >
                Imkoniyatlar
              </a>
              <a
                href="#shablonlar"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 text-foreground"
              >
                Shablonlar
              </a>
              <a
                href="#narxlar"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 text-foreground"
              >
                Narxlar
              </a>
              <a
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 text-foreground"
              >
                FAQ
              </a>
              <div className="mt-2 flex gap-2 border-t border-border pt-3">
                <Link to="/kirish" className="flex-1">
                  <Button variant="outline" className="w-full">
                    Kirish
                  </Button>
                </Link>
                <Link to="/royxatdan-otish" className="flex-1">
                  <Button className="w-full">Bepul boshlash</Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-28">
        <IkatPattern className="opacity-70" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[680px] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(91,61,245,0.28) 0%, rgba(20,184,166,0.18) 55%, transparent 75%)',
          }}
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <FadeRise>
              <Badge variant="primary" className="mb-6 px-3.5 py-1 text-xs">
                <Sparkles className="h-3.5 w-3.5" strokeWidth={1.75} />
                Oʻzbekiston tadbirkorlari uchun AI e-tijorat platformasi
              </Badge>

              <h1 className="text-[40px] font-semibold leading-[1.06] tracking-[-0.025em] text-foreground sm:text-[58px] lg:text-[70px]">
                AI yordamida oʻz internet-doʻkoningizni{' '}
                <span className="font-serif italic font-normal text-primary">yarating.</span>
              </h1>

              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                Dasturlashni bilmasdan, bir necha daqiqada professional internet-doʻkoningizni
                ishga tushiring.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link to="/royxatdan-otish" className="w-full sm:w-auto">
                  <Button size="xl" className="w-full sm:w-auto">
                    Bepul boshlash
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </Button>
                </Link>
                <Button
                  size="xl"
                  variant="outline"
                  onClick={handleDemo}
                  className="w-full bg-surface sm:w-auto"
                >
                  <Sparkles className="h-4 w-4 text-primary" strokeWidth={1.75} />
                  Demo koʻrish
                </Button>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5 font-medium text-foreground/80">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  Click · Payme · Uzum bilan integratsiya
                </span>
                <span className="hidden h-3 w-px bg-border sm:inline-block" />
                <span>2 000+ tadbirkor ishonadi</span>
              </div>
            </FadeRise>
          </div>

          {/* Animated Dashboard Mockup Preview */}
          <FadeRise delay={0.12} className="relative mx-auto mt-14 max-w-5xl">
            <div className="rounded-[20px] border border-border bg-surface p-2 shadow-elevated sm:p-3">
              <div className="flex items-center justify-between rounded-t-[12px] border-b border-border bg-[#FAF9F6] px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E5E3DC]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E5E3DC]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E5E3DC]" />
                </div>
                <div className="rounded-full border border-border bg-surface px-3 py-0.5 text-[11px] text-muted">
                  app.uzshop.uz/dashboard
                </div>
                <div className="w-10" />
              </div>

              <div className="grid grid-cols-1 gap-4 bg-[#FAFAF7] p-4 sm:grid-cols-12 sm:p-6">
                {/* Mini sidebar */}
                <div className="hidden rounded-[12px] border border-border bg-surface p-3 sm:col-span-3 sm:block">
                  <Logo size="sm" />
                  <div className="mt-5 space-y-1.5 text-xs">
                    {[
                      { label: 'Umumiy koʻrinish', active: true },
                      { label: 'Mahsulotlar', active: false },
                      { label: 'Buyurtmalar', active: false },
                      { label: 'Mening doʻkonim', active: false },
                      { label: 'AI Store Builder', ai: true },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className={cn(
                          'flex items-center justify-between rounded-[8px] px-2.5 py-2 font-medium',
                          item.active
                            ? 'bg-primary-soft text-primary'
                            : 'text-muted'
                        )}
                      >
                        <span>{item.label}</span>
                        {item.ai && (
                          <span className="ai-gradient rounded-full px-1.5 py-0.5 text-[9px] text-white">
                            AI
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Mini overview content */}
                <div className="space-y-4 sm:col-span-9">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-xs text-muted">Atlas & Silk · uzshop.uz/store/atlas-silk</p>
                      <p className="text-base font-semibold text-foreground">
                        Xayrli kun, Dilnoza 👋
                      </p>
                    </div>
                    <Badge variant="accent">Jonli doʻkon faol</Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {[
                      { label: 'Umumiy savdo', val: '18 450 000 soʻm', trend: '+24%' },
                      { label: 'Buyurtmalar', val: '48 ta', trend: '+18%' },
                      { label: 'Mahsulotlar', val: '36 ta', trend: '+6' },
                      { label: 'Mijozlar', val: '124 nafar', trend: '+15%' },
                    ].map((kpi) => (
                      <div
                        key={kpi.label}
                        className="rounded-[12px] border border-border bg-surface p-3"
                      >
                        <p className="text-[11px] text-muted">{kpi.label}</p>
                        <p className="mt-1 text-sm font-semibold tabular-nums text-foreground">
                          {kpi.val}
                        </p>
                        <span className="mt-1 inline-block text-[11px] font-medium text-accent">
                          {kpi.trend}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Mini SVG Chart */}
                  <div className="rounded-[12px] border border-border bg-surface p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-xs font-medium text-foreground">
                        Oxirgi 30 kunlik savdo dinamikasi
                      </span>
                      <span className="text-[11px] text-muted">UZS</span>
                    </div>
                    <svg viewBox="0 0 600 120" className="h-24 w-full">
                      <defs>
                        <linearGradient id="heroArea" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#5B3DF5" stopOpacity="0.24" />
                          <stop offset="100%" stopColor="#5B3DF5" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0 95 C60 88, 100 62, 160 68 C220 74, 260 40, 320 44 C380 48, 420 22, 490 26 C540 28, 570 12, 600 10 L600 120 L0 120 Z"
                        fill="url(#heroArea)"
                      />
                      <path
                        d="M0 95 C60 88, 100 62, 160 68 C220 74, 260 40, 320 44 C380 48, 420 22, 490 26 C540 28, 570 12, 600 10"
                        fill="none"
                        stroke="#5B3DF5"
                        strokeWidth="2.5"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating AI Prompt Card */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-4 rounded-[16px] border border-border bg-surface p-3.5 shadow-elevated sm:absolute sm:-bottom-6 sm:right-6 sm:mt-0 sm:w-80"
            >
              <div className="flex items-start gap-3">
                <div className="ai-gradient flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] text-white">
                  <Sparkles className="h-4 w-4" strokeWidth={1.75} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-medium text-primary">AI Store Builder</p>
                  <p className="mt-0.5 text-xs font-medium text-foreground">
                    “Margʻilon ipak liboslari uchun zamonaviy doʻkon yarat”
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#ECEAE3]">
                      <span className="ai-gradient block h-full w-4/5 rounded-full" />
                    </span>
                    <span className="text-[10px] font-medium text-accent">Tayyor!</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </FadeRise>
        </div>
      </section>

      {/* Qanday ishlaydi (3 steps) */}
      <section className="border-t border-border bg-surface py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <FadeRise className="mx-auto max-w-2xl text-center">
            <Badge variant="neutral" className="mb-3">
              Qanday ishlaydi?
            </Badge>
            <h2 className="text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
              Uch oddiy qadamda{' '}
              <span className="font-serif italic font-normal text-primary">tayyor biznes</span>
            </h2>
            <p className="mt-3 text-sm text-muted sm:text-base">
              Murakkab sozlamalarsiz, bir necha daqiqa ichida birinchi buyurtmani qabul qiling.
            </p>
          </FadeRise>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'Savollarga javob bering',
                desc: 'Doʻkoningiz nomi, mahsulot turi, dizayn uslubi va rang palitrasini tanlang.',
              },
              {
                step: '02',
                title: 'AI doʻkon yaratadi',
                desc: 'Sunʼiy intellekt brendingizga mos vitrina, mahsulotlar va matnlarni yigʻib beradi.',
              },
              {
                step: '03',
                title: 'Sotishni boshlang',
                desc: 'Havolani Instagram va Telegramda ulashing, Click va Payme orqali toʻlov oling.',
              },
            ].map((item, idx) => (
              <FadeRise key={item.step} delay={idx * 0.06}>
                <div className="relative h-full rounded-[16px] border border-border bg-background p-6">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary-soft text-xs font-semibold tabular-nums text-primary">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.desc}</p>
                </div>
              </FadeRise>
            ))}
          </div>
        </div>
      </section>

      {/* Imkoniyatlar (6 cards) */}
      <section id="imkoniyatlar" className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <FadeRise className="mx-auto max-w-2xl text-center">
            <Badge variant="primary" className="mb-3">
              Imkoniyatlar
            </Badge>
            <h2 className="text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
              Onlayn savdo uchun{' '}
              <span className="font-serif italic font-normal text-primary">barcha vositalar</span>
            </h2>
            <p className="mt-3 text-sm text-muted sm:text-base">
              Oʻzbekiston bozori ehtiyojlariga moslashtirilgan zamonaviy boshqaruv paneli.
            </p>
          </FadeRise>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <FadeRise key={feat.title} delay={idx * 0.04}>
                  <HoverLiftCard className="h-full p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-primary-soft text-primary">
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-foreground">{feat.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{feat.desc}</p>
                  </HoverLiftCard>
                </FadeRise>
              );
            })}
          </div>
        </div>
      </section>

      {/* Shablonlar (6 templates) */}
      <section id="shablonlar" className="border-t border-border bg-surface py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <FadeRise className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <Badge variant="accent" className="mb-3">
                Shablonlar
              </Badge>
              <h2 className="text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
                Har bir soha uchun{' '}
                <span className="font-serif italic font-normal text-primary">tayyor koʻrinish</span>
              </h2>
            </div>
            <Button variant="outline" onClick={handleDemo}>
              AI Builderʼda sinash
              <ArrowRight className="h-4 w-4" />
            </Button>
          </FadeRise>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {TEMPLATE_CATEGORIES.map((cat, idx) => {
              const preset = CATEGORY_PRESETS[cat];
              const previewImg = preset.products[0]?.image ?? 'silk-dress';
              return (
                <FadeRise key={cat} delay={idx * 0.04}>
                  <HoverLiftCard className="group overflow-hidden">
                    <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-background">
                      <ProductVisual
                        src={previewImg}
                        alt={preset.sampleName}
                        className="transition-transform duration-300 group-hover:scale-105"
                      />
                      <span
                        className="absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-[11px] font-medium text-white shadow-sm"
                        style={{ backgroundColor: preset.defaultColors.primary }}
                      >
                        {cat}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-3 p-5">
                      <div className="min-w-0">
                        <h3 className="truncate text-base font-semibold text-foreground">
                          {preset.sampleName}
                        </h3>
                        <p className="truncate text-xs text-muted">{preset.tagline}</p>
                      </div>
                      <Link to={`/store/preview-${encodeURIComponent(cat)}`}>
                        <Button size="sm" variant="outline">
                          Koʻrish
                          <ExternalLink className="h-3.5 w-3.5" />
                        </Button>
                      </Link>
                    </div>
                  </HoverLiftCard>
                </FadeRise>
              );
            })}
          </div>
        </div>
      </section>

      {/* Narxlar */}
      <section id="narxlar" className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <FadeRise className="mx-auto max-w-2xl text-center">
            <Badge variant="neutral" className="mb-3">
              Narxlar
            </Badge>
            <h2 className="text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
              Shaffof va qulay{' '}
              <span className="font-serif italic font-normal text-primary">tariflar</span>
            </h2>

            <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-border bg-surface p-1">
              <button
                type="button"
                onClick={() => setYearly(false)}
                className={cn(
                  'rounded-full px-4 py-1.5 text-xs font-medium transition-colors',
                  !yearly ? 'bg-foreground text-white' : 'text-muted hover:text-foreground'
                )}
              >
                Oylik toʻlov
              </button>
              <button
                type="button"
                onClick={() => setYearly(true)}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-colors',
                  yearly ? 'bg-foreground text-white' : 'text-muted hover:text-foreground'
                )}
              >
                Yillik
                <span className="rounded-full bg-accent/15 px-1.5 py-0.5 text-[10px] font-semibold text-accent">
                  −20%
                </span>
              </button>
            </div>
          </FadeRise>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {plans.map((plan, idx) => {
              const price =
                plan.monthly === 0
                  ? 0
                  : yearly
                  ? Math.round(plan.monthly * 0.8)
                  : plan.monthly;
              return (
                <FadeRise key={plan.name} delay={idx * 0.05}>
                  <div
                    className={cn(
                      'relative flex h-full flex-col rounded-[18px] border bg-surface p-6',
                      plan.highlight
                        ? 'border-primary shadow-glow'
                        : 'border-border shadow-soft'
                    )}
                  >
                    {plan.highlight && (
                      <Badge variant="ai" className="absolute -top-3 right-6">
                        Eng mashhur
                      </Badge>
                    )}
                    <h3 className="text-lg font-semibold text-foreground">{plan.name}</h3>
                    <p className="mt-1 text-xs text-muted">{plan.desc}</p>

                    <div className="mt-6 flex items-baseline gap-1.5">
                      <span className="text-3xl font-semibold tabular-nums tracking-[-0.02em]">
                        {price === 0 ? 'Bepul' : formatUZS(price)}
                      </span>
                      {price > 0 && <span className="text-xs text-muted">/ oy</span>}
                    </div>

                    <ul className="mt-6 flex-1 space-y-3 text-sm">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-foreground/90">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                            strokeWidth={2}
                          />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>

                    <Link to="/royxatdan-otish" className="mt-8 block">
                      <Button
                        variant={plan.highlight ? 'primary' : 'outline'}
                        className="w-full"
                      >
                        {plan.cta}
                      </Button>
                    </Link>
                  </div>
                </FadeRise>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t border-border bg-surface py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <FadeRise className="mx-auto max-w-2xl text-center">
            <Badge variant="neutral" className="mb-3">
              Mijozlar fikri
            </Badge>
            <h2 className="text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
              Oʻzbekistonlik tadbirkorlar{' '}
              <span className="font-serif italic font-normal text-primary">tajribasi</span>
            </h2>
          </FadeRise>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t, idx) => (
              <FadeRise key={t.name} delay={idx * 0.05}>
                <div className="flex h-full flex-col justify-between rounded-[16px] border border-border bg-background p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-0.5 text-warning">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </div>
                      <Badge variant="accent">{t.metric}</Badge>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-foreground/90">
                      “{t.quote}”
                    </p>
                  </div>
                  <div className="mt-6 border-t border-border pt-4">
                    <p className="text-sm font-semibold text-foreground">{t.name}</p>
                    <p className="text-xs text-muted">{t.role}</p>
                  </div>
                </div>
              </FadeRise>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <FadeRise className="text-center">
            <Badge variant="neutral" className="mb-3">
              Koʻp soʻraladigan savollar
            </Badge>
            <h2 className="text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
              Savollaringizga{' '}
              <span className="font-serif italic font-normal text-primary">javoblar</span>
            </h2>
          </FadeRise>

          <div className="mt-10 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-[14px] border border-border bg-surface"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-foreground hover:bg-[#FAF9F6] transition-colors"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 shrink-0 text-muted transition-transform duration-200',
                        isOpen && 'rotate-180'
                      )}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-border px-5 py-3.5 text-sm leading-relaxed text-muted">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 pb-20 sm:px-6">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[24px] border border-border bg-foreground px-6 py-14 text-center text-white shadow-elevated sm:px-12">
          <IkatPattern className="opacity-20" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
              Bugunoq oʻz onlayn doʻkoningizni{' '}
              <span className="font-serif italic font-normal text-[#6EE7B7]">ishga tushiring</span>
            </h2>
            <p className="mt-3 text-sm text-white/75 sm:text-base">
              Roʻyxatdan oʻtish bepul. Demo rejimda esa barcha imkoniyatlarni hoziroq tekshirib
              koʻrishingiz mumkin.
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/royxatdan-otish">
                <Button size="lg" variant="ai">
                  Bepul boshlash
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                onClick={handleDemo}
                className="border-white/20 bg-white/10 text-white hover:bg-white/20 hover:border-white/30"
              >
                Demo koʻrish
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-surface py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <Logo />
            <p className="mt-2 text-xs text-muted">
              Oʻzbekiston tadbirkorlari uchun AI internet-doʻkon yaratish platformasi.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-muted">
            <a href="#imkoniyatlar" className="hover:text-foreground">
              Imkoniyatlar
            </a>
            <a href="#shablonlar" className="hover:text-foreground">
              Shablonlar
            </a>
            <a href="#narxlar" className="hover:text-foreground">
              Narxlar
            </a>
            <a
              href="https://t.me/uzshop_ai"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-primary"
            >
              Telegram
              <ExternalLink className="h-3 w-3" />
            </a>
            <span className="text-muted/80">© 2026 UZSHOP AI</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
