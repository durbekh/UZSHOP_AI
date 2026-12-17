import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Paintbrush,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input, Label, Textarea } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { IkatPattern } from '@/components/shared/IkatPattern';
import { ProductVisual } from '@/components/shared/ProductVisual';
import { CATEGORY_PRESETS, COLOR_PALETTES, STORE_STYLES } from '@/data/seed';
import { aiProvider, type GeneratedStoreResult } from '@/services/ai';
import { useApp } from '@/context/AppContext';
import { useToast } from '@/components/ui/Toast';
import { cn, formatUZS, slugify } from '@/lib/utils';
import type { StoreCategory, StoreColors, StoreStyle } from '@/types';

const CATEGORIES: StoreCategory[] = [
  'Kiyim',
  'Elektronika',
  'Kosmetika',
  'Oziq-ovqat',
  'Hunarmandchilik',
  'Uy-roʻzgʻor',
  'Boshqa',
];

const GENERATION_STEPS = [
  'Brend tahlil qilinmoqda…',
  'Logotip yaratilmoqda…',
  'Rang palitrasi tanlanmoqda…',
  'Mahsulotlar yozilmoqda…',
  'Sahifalar yigʻilmoqda…',
  'Doʻkon tayyor!',
];

export function AIBuilderPage() {
  const { user, addGeneratedStore } = useApp();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [storeName, setStoreName] = useState('Samarqand Boutique');
  const [category, setCategory] = useState<StoreCategory>('Kiyim');
  const [customPrompt, setCustomPrompt] = useState('');
  const [style, setStyle] = useState<StoreStyle>('milliy');
  const [colors, setColors] = useState<StoreColors>(COLOR_PALETTES[0]);

  const [phase, setPhase] = useState<'wizard' | 'generating' | 'done'>('wizard');
  const [activeGenStep, setActiveGenStep] = useState(0);
  const [generated, setGenerated] = useState<GeneratedStoreResult | null>(null);

  const previewSlug = useMemo(() => slugify(storeName || 'mening-dokonim'), [storeName]);
  const preset = CATEGORY_PRESETS[category] ?? CATEGORY_PRESETS.Boshqa;

  const handleGenerate = async () => {
    if (!storeName.trim()) {
      setStep(1);
      toast({
        title: 'Doʻkon nomini kiriting',
        description: 'Davom etish uchun doʻkoningiz nomini yozing.',
        variant: 'error',
      });
      return;
    }

    setPhase('generating');
    setActiveGenStep(0);

    try {
      const result = await aiProvider.generateStore(
        {
          storeName,
          category,
          customPrompt,
          style,
          colors,
        },
        user?.id ?? 'usr_demo_1',
        (idx) => setActiveGenStep(idx)
      );

      addGeneratedStore(result.store, result.products);
      setGenerated(result);
      setPhase('done');

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: [colors.primary, colors.accent, '#F59E0B'],
        });
      } catch {
        // Ignore confetti errors in headless mode
      }
    } catch {
      setPhase('wizard');
      toast({
        title: 'Xatolik yuz berdi',
        description: 'Qaytadan urinib koʻring.',
        variant: 'error',
      });
    }
  };

  if (phase === 'generating') {
    return (
      <div className="relative flex min-h-[560px] items-center justify-center overflow-hidden rounded-[24px] border border-border bg-surface p-6 shadow-elevated sm:p-12">
        <IkatPattern className="opacity-90" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-3xl"
          style={{
            background: `radial-gradient(circle, ${colors.primary}, ${colors.accent})`,
          }}
        />
        <div className="relative w-full max-w-md text-center">
          <div className="ai-gradient mx-auto flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-glow">
            <Sparkles className="h-6 w-6 animate-pulse" />
          </div>
          <h2 className="mt-5 text-2xl font-semibold tracking-[-0.02em] text-foreground">
            AI “{storeName}” doʻkonini yaratmoqda
          </h2>
          <p className="mt-1.5 text-sm text-muted">
            {category} yoʻnalishi · {STORE_STYLES.find((s) => s.id === style)?.title} uslubi
          </p>

          <div className="mt-8 space-y-2.5 text-left">
            {GENERATION_STEPS.map((label, idx) => {
              const isDone = idx < activeGenStep || (idx === activeGenStep && idx === GENERATION_STEPS.length - 1);
              const isCurrent = idx === activeGenStep && idx < GENERATION_STEPS.length - 1;
              return (
                <motion.div
                  key={label}
                  initial={{ opacity: 0.4, x: -4 }}
                  animate={{
                    opacity: idx <= activeGenStep ? 1 : 0.4,
                    x: 0,
                  }}
                  className={cn(
                    'flex items-center gap-3 rounded-[12px] border px-4 py-3 text-sm transition-colors',
                    idx <= activeGenStep
                      ? 'border-border bg-surface shadow-soft'
                      : 'border-transparent bg-background/60'
                  )}
                >
                  {isDone ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" strokeWidth={2} />
                  ) : isCurrent ? (
                    <Loader2 className="h-4 w-4 shrink-0 animate-spin text-primary" />
                  ) : (
                    <span className="h-4 w-4 shrink-0 rounded-full border border-border" />
                  )}
                  <span
                    className={cn(
                      'font-medium',
                      idx <= activeGenStep ? 'text-foreground' : 'text-muted'
                    )}
                  >
                    {label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'done' && generated) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="space-y-6"
      >
        <div className="relative overflow-hidden rounded-[22px] border border-[#DED8FF] bg-surface p-6 shadow-glow sm:p-8">
          <IkatPattern className="opacity-50" />
          <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <Badge variant="ai" className="mb-3">
                <Sparkles className="h-3 w-3" />
                Doʻkon muvaffaqiyatli yaratildi!
              </Badge>
              <h1 className="text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl">
                “{generated.store.name}” endi sotuvga tayyor
              </h1>
              <p className="mt-2 max-w-xl text-sm text-muted">
                AI siz uchun logotip, bosh sahifa banneri, {generated.products.length} ta tayyor
                mahsulot, aloqa boʻlimi va toʻlov sahifasini yaratdi.
              </p>
              <p className="mt-2 text-xs font-medium text-primary">
                Havola: uzshop.uz/store/{generated.store.slug}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Link to={`/store/${generated.store.slug}`}>
                <Button size="lg" variant="ai">
                  Doʻkonni koʻrish
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate('/dashboard/dokonim')}
              >
                <Paintbrush className="h-4 w-4" />
                Tahrirlash
              </Button>
              <Button
                size="lg"
                variant="ghost"
                onClick={() => {
                  setPhase('wizard');
                  setStep(1);
                }}
              >
                <RefreshCw className="h-4 w-4" />
                Qayta yaratish
              </Button>
            </div>
          </div>
        </div>

        {/* Generated Products Preview */}
        <Card className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-semibold text-foreground">
              AI yaratgan mahsulotlar ({generated.products.length} ta)
            </h2>
            <Link
              to="/dashboard/mahsulotlar"
              className="text-xs font-medium text-primary hover:underline"
            >
              Mahsulotlarni boshqarish →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {generated.products.slice(0, 4).map((p) => (
              <div
                key={p.id}
                className="overflow-hidden rounded-[14px] border border-border bg-background"
              >
                <div className="aspect-[4/3] border-b border-border bg-surface">
                  <ProductVisual src={p.image} alt={p.name} />
                </div>
                <div className="p-3.5">
                  <p className="truncate text-xs font-semibold text-foreground">{p.name}</p>
                  <p className="mt-1 text-xs font-semibold tabular-nums text-primary">
                    {formatUZS(p.price)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold tracking-[-0.02em] text-foreground">
              AI Store Builder
            </h1>
            <Badge variant="ai">AI</Badge>
          </div>
          <p className="mt-1 text-sm text-muted">
            4 ta savolga javob bering — AI siz uchun toʻliq internet-doʻkon yaratib beradi.
          </p>
        </div>
        <span className="text-xs font-medium tabular-nums text-muted">
          Qadam {step} / 4
        </span>
      </div>

      {/* Progress bar */}
      <div className="grid grid-cols-4 gap-2">
        {[
          { num: 1, label: 'Doʻkon nomi' },
          { num: 2, label: 'Yoʻnalish' },
          { num: 3, label: 'Dizayn uslubi' },
          { num: 4, label: 'Ranglar' },
        ].map((item) => (
          <button
            key={item.num}
            type="button"
            onClick={() => setStep(item.num as 1 | 2 | 3 | 4)}
            className="text-left"
          >
            <div
              className={cn(
                'h-1.5 w-full rounded-full transition-colors',
                step >= item.num ? 'bg-primary' : 'bg-[#E5E3DC]'
              )}
            />
            <span
              className={cn(
                'mt-1.5 hidden text-[11px] font-medium sm:block',
                step === item.num ? 'text-foreground' : 'text-muted'
              )}
            >
              {item.num}. {item.label}
            </span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Wizard Form */}
        <Card className="p-6 lg:col-span-7">
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-semibold text-foreground">1. Doʻkoningiz nomi nima?</h2>
                <p className="mt-1 text-xs text-muted">
                  Brend nomingizni yozing, AI unga mos logotip va havola manzilini yaratadi.
                </p>
              </div>
              <div>
                <Label htmlFor="wiz-name">Doʻkon nomi</Label>
                <Input
                  id="wiz-name"
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  placeholder="Masalan: Samarqand Silk yoki TexnoMarket"
                  className="h-11 text-base"
                />
              </div>
              <div className="rounded-[12px] border border-border bg-background px-4 py-3">
                <p className="text-[11px] text-muted">Doʻkoningiz manzili (slug):</p>
                <p className="mt-0.5 text-sm font-medium text-primary">
                  uzshop.uz/store/<span className="font-semibold">{previewSlug}</span>
                </p>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  2. Qanday mahsulot sotasiz?
                </h2>
                <p className="mt-1 text-xs text-muted">
                  Kategoriyani tanlang — AI shu sohaga mos mahsulotlar va taʼriflar tayyorlaydi.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => {
                  const selected = category === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setCategory(cat);
                        const p = CATEGORY_PRESETS[cat];
                        if (p) {
                          setStyle(p.defaultStyle);
                          setColors(p.defaultColors);
                        }
                      }}
                      className={cn(
                        'rounded-full border px-4 py-2 text-xs font-medium transition-all',
                        selected
                          ? 'border-primary bg-primary-soft text-primary shadow-sm'
                          : 'border-border bg-background text-foreground hover:border-[#D0CDC4]'
                      )}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
              <div>
                <Label htmlFor="wiz-prompt">Qoʻshimcha izoh (ixtiyoriy)</Label>
                <Textarea
                  id="wiz-prompt"
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  placeholder="Masalan: Ayollar uchun zamonaviy ipak liboslar va sharflar, Toshkent boʻylab bepul yetkazib berish..."
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  3. Qanday dizayn xohlaysiz?
                </h2>
                <p className="mt-1 text-xs text-muted">
                  Doʻkoningizning umumiy kayfiyati va tipografiyasini belgilang.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {STORE_STYLES.map((st) => {
                  const selected = style === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setStyle(st.id)}
                      className={cn(
                        'flex flex-col items-start rounded-[14px] border p-4 text-left transition-all',
                        selected
                          ? 'border-primary bg-primary-soft/50 ring-1 ring-primary'
                          : 'border-border bg-background hover:border-[#D0CDC4]'
                      )}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span className="text-sm font-semibold text-foreground">{st.title}</span>
                        <Badge variant={selected ? 'primary' : 'neutral'}>{st.badge}</Badge>
                      </div>
                      <p className="mt-1.5 text-xs text-muted">{st.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  4. Qaysi ranglardan foydalanamiz?
                </h2>
                <p className="mt-1 text-xs text-muted">
                  Tayyor palitralardan birini tanlang yoki oʻzingizning brend rangingizni belgilang.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {COLOR_PALETTES.map((pal) => {
                  const selected =
                    colors.primary.toLowerCase() === pal.primary.toLowerCase() &&
                    colors.accent.toLowerCase() === pal.accent.toLowerCase();
                  return (
                    <button
                      key={pal.name}
                      type="button"
                      onClick={() => setColors(pal)}
                      className={cn(
                        'flex items-center justify-between rounded-[14px] border p-3.5 text-left transition-all',
                        selected
                          ? 'border-primary bg-primary-soft/40 ring-1 ring-primary'
                          : 'border-border bg-background hover:border-[#D0CDC4]'
                      )}
                    >
                      <div>
                        <p className="text-xs font-semibold text-foreground">{pal.name}</p>
                        <div className="mt-2 flex items-center gap-1.5">
                          <span
                            className="h-5 w-5 rounded-full border border-black/10"
                            style={{ backgroundColor: pal.primary }}
                          />
                          <span
                            className="h-5 w-5 rounded-full border border-black/10"
                            style={{ backgroundColor: pal.accent }}
                          />
                          <span
                            className="h-5 w-5 rounded-full border border-border"
                            style={{ backgroundColor: pal.background }}
                          />
                        </div>
                      </div>
                      {selected && <Check className="h-4 w-4 text-primary" />}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 gap-4 rounded-[14px] border border-border bg-background p-4">
                <div>
                  <Label htmlFor="custom-primary">Asosiy rang</Label>
                  <div className="flex items-center gap-2.5">
                    <input
                      id="custom-primary"
                      type="color"
                      value={colors.primary}
                      onChange={(e) =>
                        setColors((c) => ({ ...c, primary: e.target.value, name: 'Maxsus' }))
                      }
                      className="h-9 w-12 cursor-pointer rounded-lg border border-border bg-surface p-0.5"
                    />
                    <span className="text-xs font-mono text-muted">{colors.primary}</span>
                  </div>
                </div>
                <div>
                  <Label htmlFor="custom-accent">Urgʻu rangi</Label>
                  <div className="flex items-center gap-2.5">
                    <input
                      id="custom-accent"
                      type="color"
                      value={colors.accent}
                      onChange={(e) =>
                        setColors((c) => ({ ...c, accent: e.target.value, name: 'Maxsus' }))
                      }
                      className="h-9 w-12 cursor-pointer rounded-lg border border-border bg-surface p-0.5"
                    />
                    <span className="text-xs font-mono text-muted">{colors.accent}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Footer navigation */}
          <div className="mt-8 flex items-center justify-between border-t border-border pt-5">
            <Button
              type="button"
              variant="outline"
              disabled={step === 1}
              onClick={() => setStep((s) => Math.max(1, s - 1) as 1 | 2 | 3 | 4)}
            >
              <ArrowLeft className="h-4 w-4" />
              Orqaga
            </Button>

            {step < 4 ? (
              <Button
                type="button"
                onClick={() => setStep((s) => Math.min(4, s + 1) as 1 | 2 | 3 | 4)}
              >
                Keyingi qadam
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button type="button" variant="ai" size="lg" onClick={handleGenerate}>
                <Sparkles className="h-4 w-4" />
                AI bilan doʻkon yaratish
              </Button>
            )}
          </div>
        </Card>

        {/* Right Live Preview */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 overflow-hidden rounded-[18px] border border-border bg-surface shadow-soft">
            <div className="flex items-center justify-between border-b border-border bg-[#FAF9F6] px-4 py-2.5">
              <span className="text-[11px] font-medium text-muted">Jonli koʻrinish</span>
              <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-[10px] text-muted">
                uzshop.uz/store/{previewSlug}
              </span>
            </div>

            <div className="p-4" style={{ backgroundColor: colors.background }}>
              {/* Mini Store Navbar */}
              <div className="flex items-center justify-between rounded-[12px] border border-border/80 bg-white/90 px-3.5 py-2.5">
                <span
                  className={cn(
                    'text-xs font-bold tracking-tight',
                    style === 'hashamatli' && 'font-serif text-sm italic'
                  )}
                  style={{ color: colors.primary }}
                >
                  {(storeName || 'DOʻKON').toUpperCase()}
                </span>
                <span
                  className="rounded-full px-2.5 py-0.5 text-[10px] font-medium text-white"
                  style={{ backgroundColor: colors.primary }}
                >
                  Savat (0)
                </span>
              </div>

              {/* Mini Hero */}
              <div
                className={cn(
                  'relative mt-3 overflow-hidden rounded-[14px] border border-border/70 bg-white p-5',
                  style === 'milliy' && 'bg-ikat-pattern'
                )}
              >
                <span
                  className="inline-block rounded-full px-2 py-0.5 text-[10px] font-medium text-white"
                  style={{ backgroundColor: colors.accent }}
                >
                  {category}
                </span>
                <h3
                  className={cn(
                    'mt-2.5 text-base font-semibold leading-snug text-foreground',
                    style === 'hashamatli' && 'font-serif text-lg'
                  )}
                >
                  {customPrompt.trim() || preset.heroHeadline}
                </h3>
                <p className="mt-1 line-clamp-2 text-[11px] text-muted">
                  {preset.heroSubheadline}
                </p>
                <span
                  className="mt-3 inline-block rounded-[8px] px-3 py-1.5 text-[11px] font-medium text-white"
                  style={{ backgroundColor: colors.primary }}
                >
                  Katalogni koʻrish
                </span>
              </div>

              {/* Mini Product Cards */}
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                {preset.products.slice(0, 2).map((p) => (
                  <div
                    key={p.name}
                    className="overflow-hidden rounded-[12px] border border-border/80 bg-white"
                  >
                    <div className="aspect-[4/3] bg-background">
                      <ProductVisual src={p.image} alt={p.name} />
                    </div>
                    <div className="p-2.5">
                      <p className="truncate text-[11px] font-medium text-foreground">{p.name}</p>
                      <p
                        className="mt-0.5 text-[11px] font-semibold tabular-nums"
                        style={{ color: colors.primary }}
                      >
                        {formatUZS(p.price)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
