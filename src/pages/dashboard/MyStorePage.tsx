import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  Copy,
  ExternalLink,
  Monitor,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input, Label, Textarea } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { ProductVisual } from '@/components/shared/ProductVisual';
import { COLOR_PALETTES, STORE_STYLES, UZBEK_CITIES } from '@/data/seed';
import { useApp } from '@/context/AppContext';
import { useToast } from '@/components/ui/Toast';
import { cn, formatUZS } from '@/lib/utils';
import type { StoreStyle } from '@/types';

export function MyStorePage() {
  const { activeStore, activeStoreProducts, updateStore } = useApp();
  const { toast } = useToast();

  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [copied, setCopied] = useState(false);

  if (!activeStore) {
    return (
      <Card className="p-8 text-center">
        <p className="text-sm text-muted">Sizda hali doʻkon mavjud emas.</p>
        <Link to="/dashboard/ai-builder" className="mt-4 inline-block">
          <Button variant="ai">
            <Sparkles className="h-4 w-4" />
            AI bilan doʻkon yaratish
          </Button>
        </Link>
      </Card>
    );
  }

  const storePath = `/store/${activeStore.slug}`;

  const copyLink = async () => {
    const full = `${window.location.origin}${storePath}`;
    try {
      await navigator.clipboard.writeText(full);
    } catch {
      // Clipboard fallback
    }
    setCopied(true);
    toast({
      title: 'Doʻkon havolasi nusxalandi',
      description: storePath,
    });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-[-0.02em] text-foreground">
            Mening doʻkonim
          </h1>
          <p className="mt-1 text-sm text-muted">
            Doʻkon koʻrinishi, matnlari va aloqa maʼlumotlarini jonli tahrirlang.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button variant="outline" onClick={copyLink}>
            {copied ? <Check className="h-4 w-4 text-accent" /> : <Copy className="h-4 w-4" />}
            Doʻkon havolasini nusxalash
          </Button>
          <Link to={storePath}>
            <Button>
              Saytni ochish
              <ExternalLink className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Edit Panel */}
        <Card className="space-y-5 p-5 xl:col-span-5">
          <h2 className="text-sm font-semibold text-foreground">Vitrina sozlamalari</h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="ms-name">Doʻkon nomi</Label>
              <Input
                id="ms-name"
                value={activeStore.name}
                onChange={(e) => updateStore(activeStore.id, { name: e.target.value })}
              />
            </div>
            <div>
              <Label htmlFor="ms-logo">Logotip matni</Label>
              <Input
                id="ms-logo"
                value={activeStore.logoText}
                onChange={(e) => updateStore(activeStore.id, { logoText: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="ms-style">Dizayn uslubi</Label>
              <Select
                id="ms-style"
                value={activeStore.style}
                onValueChange={(v) => updateStore(activeStore.id, { style: v as StoreStyle })}
                options={STORE_STYLES.map((s) => ({ value: s.id, label: s.title }))}
              />
            </div>
            <div>
              <Label>Rang palitrasi</Label>
              <div className="flex flex-wrap gap-2 pt-1">
                {COLOR_PALETTES.map((pal) => {
                  const active =
                    pal.primary.toLowerCase() === activeStore.colors.primary.toLowerCase();
                  return (
                    <button
                      key={pal.name}
                      type="button"
                      title={pal.name}
                      onClick={() => updateStore(activeStore.id, { colors: pal })}
                      className={cn(
                        'h-7 w-7 rounded-full border transition-transform',
                        active ? 'scale-110 ring-2 ring-primary ring-offset-2' : 'border-black/15'
                      )}
                      style={{ backgroundColor: pal.primary }}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          <div>
            <Label htmlFor="ms-hero-title">Asosiy sarlavha (Hero)</Label>
            <Input
              id="ms-hero-title"
              value={activeStore.heroHeadline}
              onChange={(e) => updateStore(activeStore.id, { heroHeadline: e.target.value })}
            />
          </div>

          <div>
            <Label htmlFor="ms-hero-sub">Qoʻshimcha matn</Label>
            <Textarea
              id="ms-hero-sub"
              value={activeStore.heroSubheadline}
              onChange={(e) => updateStore(activeStore.id, { heroSubheadline: e.target.value })}
              className="min-h-[76px]"
            />
          </div>

          <div className="border-t border-border pt-4 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
              Aloqa va ijtimoiy tarmoqlar
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <Label htmlFor="ms-phone">Telefon</Label>
                <Input
                  id="ms-phone"
                  value={activeStore.contact.phone}
                  onChange={(e) =>
                    updateStore(activeStore.id, {
                      contact: { ...activeStore.contact, phone: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <Label htmlFor="ms-city">Shahar</Label>
                <Select
                  id="ms-city"
                  value={activeStore.contact.city}
                  onValueChange={(city) =>
                    updateStore(activeStore.id, {
                      contact: { ...activeStore.contact, city },
                    })
                  }
                  options={UZBEK_CITIES.map((c) => ({ value: c, label: c }))}
                />
              </div>
              <div>
                <Label htmlFor="ms-tg">Telegram</Label>
                <Input
                  id="ms-tg"
                  value={activeStore.contact.telegram}
                  onChange={(e) =>
                    updateStore(activeStore.id, {
                      contact: { ...activeStore.contact, telegram: e.target.value },
                    })
                  }
                />
              </div>
              <div>
                <Label htmlFor="ms-ig">Instagram</Label>
                <Input
                  id="ms-ig"
                  value={activeStore.contact.instagram}
                  onChange={(e) =>
                    updateStore(activeStore.id, {
                      contact: { ...activeStore.contact, instagram: e.target.value },
                    })
                  }
                />
              </div>
            </div>
            <div>
              <Label htmlFor="ms-addr">Manzil</Label>
              <Input
                id="ms-addr"
                value={activeStore.contact.address}
                onChange={(e) =>
                  updateStore(activeStore.id, {
                    contact: { ...activeStore.contact, address: e.target.value },
                  })
                }
              />
            </div>
          </div>
        </Card>

        {/* Live Storefront Preview */}
        <Card className="flex flex-col overflow-hidden xl:col-span-7">
          <div className="flex items-center justify-between border-b border-border bg-[#FAF9F6] px-4 py-3">
            <span className="text-xs font-medium text-muted">
              Jonli koʻrinish: <span className="text-foreground">{storePath}</span>
            </span>
            <div className="inline-flex rounded-[10px] border border-border bg-surface p-0.5">
              <button
                type="button"
                aria-label="Desktop koʻrinish"
                onClick={() => setViewport('desktop')}
                className={cn(
                  'rounded-[8px] px-2.5 py-1 text-xs font-medium transition-colors',
                  viewport === 'desktop'
                    ? 'bg-primary-soft text-primary'
                    : 'text-muted hover:text-foreground'
                )}
              >
                <Monitor className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                aria-label="Mobil koʻrinish"
                onClick={() => setViewport('mobile')}
                className={cn(
                  'rounded-[8px] px-2.5 py-1 text-xs font-medium transition-colors',
                  viewport === 'mobile'
                    ? 'bg-primary-soft text-primary'
                    : 'text-muted hover:text-foreground'
                )}
              >
                <Smartphone className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-1 justify-center bg-[#F1EFE9] p-4 sm:p-6">
            <div
              className={cn(
                'w-full overflow-hidden rounded-[16px] border border-border bg-white shadow-elevated transition-all duration-200',
                viewport === 'mobile' ? 'max-w-[375px]' : 'max-w-full'
              )}
              style={{ backgroundColor: activeStore.colors.background }}
            >
              {/* Preview Header */}
              <div className="flex items-center justify-between border-b border-border bg-white/95 px-4 py-3">
                <span
                  className={cn(
                    'text-sm font-bold tracking-tight',
                    activeStore.style === 'hashamatli' && 'font-serif italic text-base'
                  )}
                  style={{ color: activeStore.colors.primary }}
                >
                  {activeStore.logoText}
                </span>
                <div className="flex items-center gap-3 text-[11px] font-medium text-muted">
                  {viewport === 'desktop' && (
                    <>
                      <span>Katalog</span>
                      <span>Biz haqimizda</span>
                      <span>Aloqa</span>
                    </>
                  )}
                  <span
                    className="rounded-full px-2.5 py-1 text-white"
                    style={{ backgroundColor: activeStore.colors.primary }}
                  >
                    Savat
                  </span>
                </div>
              </div>

              {/* Preview Hero */}
              <div
                className={cn(
                  'border-b border-border/60 p-6 sm:p-8',
                  activeStore.style === 'milliy' && 'bg-ikat-pattern'
                )}
              >
                <span
                  className="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-medium text-white"
                  style={{ backgroundColor: activeStore.colors.accent }}
                >
                  {activeStore.category}
                </span>
                <h3
                  className={cn(
                    'mt-3 text-xl font-semibold leading-tight text-foreground sm:text-2xl',
                    activeStore.style === 'hashamatli' && 'font-serif'
                  )}
                >
                  {activeStore.heroHeadline}
                </h3>
                <p className="mt-2 max-w-lg text-xs leading-relaxed text-muted">
                  {activeStore.heroSubheadline}
                </p>
                <span
                  className="mt-4 inline-block rounded-[10px] px-4 py-2 text-xs font-medium text-white"
                  style={{ backgroundColor: activeStore.colors.primary }}
                >
                  {activeStore.heroCta}
                </span>
              </div>

              {/* Preview Products */}
              <div className="p-5">
                <p className="mb-3 text-xs font-semibold text-foreground">Tanlangan mahsulotlar</p>
                <div
                  className={cn(
                    'grid gap-3',
                    viewport === 'mobile' ? 'grid-cols-2' : 'grid-cols-3'
                  )}
                >
                  {activeStoreProducts
                    .filter((p) => p.active)
                    .slice(0, viewport === 'mobile' ? 4 : 6)
                    .map((p) => (
                      <div
                        key={p.id}
                        className="overflow-hidden rounded-[12px] border border-border bg-white"
                      >
                        <div className="aspect-[4/3] bg-background">
                          <ProductVisual src={p.image} alt={p.name} />
                        </div>
                        <div className="p-2.5">
                          <p className="truncate text-[11px] font-medium text-foreground">
                            {p.name}
                          </p>
                          <p
                            className="mt-1 text-[11px] font-semibold tabular-nums"
                            style={{ color: activeStore.colors.primary }}
                          >
                            {formatUZS(p.price)}
                          </p>
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              {/* Preview Footer */}
              <div className="border-t border-border bg-white px-5 py-4 text-[11px] text-muted">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-medium text-foreground">{activeStore.name}</span>
                  <span>
                    {activeStore.contact.city} · {activeStore.contact.phone} ·{' '}
                    {activeStore.contact.telegram}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
