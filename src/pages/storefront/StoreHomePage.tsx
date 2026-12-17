import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  MessageCircle,
  Phone,
  Search,
  ShoppingBag,
  Truck,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { IkatPattern } from '@/components/shared/IkatPattern';
import { ProductVisual } from '@/components/shared/ProductVisual';
import { useStorefront } from '@/components/storefront/StorefrontContext';
import { useApp } from '@/context/AppContext';
import { useToast } from '@/components/ui/Toast';
import { cn, formatUZS } from '@/lib/utils';

export function StoreHomePage() {
  const { store, products, slug, setCartOpen } = useStorefront();
  const { addToCart } = useApp();
  const { toast } = useToast();

  const [selectedCategory, setSelectedCategory] = useState('Barchasi');
  const [search, setSearch] = useState('');

  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category));
    return ['Barchasi', ...Array.from(set)];
  }, [products]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCat = selectedCategory === 'Barchasi' || p.category === selectedCategory;
      const matchQuery =
        !search.trim() ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchQuery;
    });
  }, [products, selectedCategory, search]);

  const handleAdd = (e: React.MouseEvent, productId: string, productName: string) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(slug, productId, 1);
    toast({ title: 'Savatga qoʻshildi', description: productName });
    setCartOpen(true);
  };

  return (
    <div>
      {/* Hero Banner */}
      <section
        className={cn(
          'relative overflow-hidden border-b border-border py-14 sm:py-20',
          store.style === 'milliy' && 'bg-ikat-pattern'
        )}
      >
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span
              className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium text-white"
              style={{ backgroundColor: store.colors.accent }}
            >
              {store.category} · Rasmiy onlayn doʻkon
            </span>
            <h1
              className={cn(
                'mt-4 text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-foreground sm:text-5xl',
                store.style === 'hashamatli' && 'font-serif'
              )}
            >
              {store.heroHeadline}
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
              {store.heroSubheadline}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="#katalog">
                <Button
                  size="lg"
                  style={{ backgroundColor: store.colors.primary }}
                >
                  {store.heroCta}
                </Button>
              </a>
              <a href="#aloqa">
                <Button size="lg" variant="outline" className="bg-white">
                  Bogʻlanish
                </Button>
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-6 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-4 w-4 text-accent" />
                Oʻzbekiston boʻylab yetkazib berish
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-primary" />
                Click · Payme · Uzum · Naqd
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[22px] border border-border bg-white p-3 shadow-elevated">
              <div className="aspect-[4/3] overflow-hidden rounded-[16px] bg-background">
                <ProductVisual
                  src={products[0]?.image ?? 'silk-dress'}
                  alt={store.name}
                />
              </div>
              {products[0] && (
                <div className="mt-3 flex items-center justify-between px-1">
                  <div>
                    <p className="text-xs font-semibold text-foreground">{products[0].name}</p>
                    <p
                      className="text-xs font-semibold tabular-nums"
                      style={{ color: store.colors.primary }}
                    >
                      {formatUZS(products[0].price)}
                    </p>
                  </div>
                  <Link to={`/store/${slug}/mahsulot/${products[0].id}`}>
                    <Button size="sm" variant="outline">
                      Koʻrish
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Section */}
      <section id="katalog" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              className={cn(
                'text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl',
                store.style === 'hashamatli' && 'font-serif'
              )}
            >
              Mahsulotlar katalogi
            </h2>
            <p className="mt-1 text-sm text-muted">
              Jami {filtered.length} ta sara mahsulot
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Mahsulot qidirish..."
              className="bg-white pl-9"
            />
          </div>
        </div>

        {/* Category Chips */}
        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  'rounded-full border px-4 py-1.5 text-xs font-medium transition-all',
                  active
                    ? 'border-transparent text-white shadow-soft'
                    : 'border-border bg-white text-foreground hover:border-[#D0CDC4]'
                )}
                style={active ? { backgroundColor: store.colors.primary } : undefined}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((product) => {
            const outOfStock = product.stock <= 0;
            const discountPct =
              product.oldPrice && product.oldPrice > product.price
                ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
                : null;

            return (
              <Link
                key={product.id}
                to={`/store/${slug}/mahsulot/${product.id}`}
                className="group flex flex-col overflow-hidden rounded-[16px] border border-border bg-white shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-elevated"
              >
                <div className="relative aspect-[4/3] overflow-hidden border-b border-border bg-background">
                  <ProductVisual
                    src={product.image}
                    alt={product.name}
                    className="transition-transform duration-300 group-hover:scale-105"
                  />
                  {discountPct && (
                    <span
                      className="absolute left-3 top-3 rounded-full px-2 py-0.5 text-[11px] font-semibold text-white"
                      style={{ backgroundColor: store.colors.accent }}
                    >
                      −{discountPct}%
                    </span>
                  )}
                  {outOfStock && (
                    <span className="absolute right-3 top-3 rounded-full bg-foreground/80 px-2.5 py-0.5 text-[11px] font-medium text-white">
                      Tugagan
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <span className="text-[11px] text-muted">{product.category}</span>
                    <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-foreground">
                      {product.name}
                    </h3>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-baseline gap-2">
                      <span
                        className="text-base font-semibold tabular-nums"
                        style={{ color: store.colors.primary }}
                      >
                        {formatUZS(product.price)}
                      </span>
                      {product.oldPrice && (
                        <span className="text-xs tabular-nums text-muted line-through">
                          {formatUZS(product.oldPrice)}
                        </span>
                      )}
                    </div>

                    <Button
                      size="sm"
                      disabled={outOfStock}
                      onClick={(e) => handleAdd(e, product.id, product.name)}
                      className="mt-3 w-full"
                      style={
                        !outOfStock ? { backgroundColor: store.colors.primary } : undefined
                      }
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      {outOfStock ? 'Omborda yoʻq' : 'Savatga qoʻshish'}
                    </Button>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* About Section */}
      <section id="haqida" className="relative overflow-hidden border-y border-border bg-white py-14">
        <IkatPattern variant="subtle" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
          <Badge variant="neutral" className="mb-3">
            Biz haqimizda
          </Badge>
          <h2
            className={cn(
              'text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl',
              store.style === 'hashamatli' && 'font-serif'
            )}
          >
            {store.aboutTitle}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            {store.aboutText}
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="aloqa" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-[16px] border border-border bg-white p-5">
            <Phone className="h-5 w-5" style={{ color: store.colors.primary }} />
            <p className="mt-3 text-xs text-muted">Telefon raqam</p>
            <p className="mt-1 text-sm font-semibold tabular-nums text-foreground">
              {store.contact.phone}
            </p>
          </div>
          <div className="rounded-[16px] border border-border bg-white p-5">
            <MessageCircle className="h-5 w-5" style={{ color: store.colors.primary }} />
            <p className="mt-3 text-xs text-muted">Telegram & Instagram</p>
            <p className="mt-1 text-sm font-semibold text-foreground">
              {store.contact.telegram} · {store.contact.instagram}
            </p>
          </div>
          <div className="rounded-[16px] border border-border bg-white p-5">
            <MapPin className="h-5 w-5" style={{ color: store.colors.primary }} />
            <p className="mt-3 text-xs text-muted">Manzil</p>
            <p className="mt-1 text-sm font-semibold text-foreground">
              {store.contact.city}, {store.contact.address}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
