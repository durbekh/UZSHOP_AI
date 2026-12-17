import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Minus, Plus, ShieldCheck, ShoppingBag, Truck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ProductVisual } from '@/components/shared/ProductVisual';
import { useStorefront } from '@/components/storefront/StorefrontContext';
import { useApp } from '@/context/AppContext';
import { useToast } from '@/components/ui/Toast';
import { cn, formatUZS } from '@/lib/utils';

export function StoreProductPage() {
  const { id } = useParams<{ id: string }>();
  const { store, products, slug, setCartOpen } = useStorefront();
  const { addToCart } = useApp();
  const { toast } = useToast();

  const product = products.find((p) => p.id === id);
  const [selectedImgIdx, setSelectedImgIdx] = useState(0);
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="text-xl font-semibold">Mahsulot topilmadi</h1>
        <Link to={`/store/${slug}`} className="mt-4 inline-block">
          <Button variant="outline">
            <ArrowLeft className="h-4 w-4" />
            Doʻkonga qaytish
          </Button>
        </Link>
      </div>
    );
  }

  const gallery = product.gallery?.length ? product.gallery : [product.image];
  const activeImg = gallery[selectedImgIdx] ?? product.image;
  const outOfStock = product.stock <= 0;
  const discountPct =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
      : null;

  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(slug, product.id, qty);
    toast({
      title: 'Savatga qoʻshildi',
      description: `${product.name} (${qty} dona)`,
    });
    setCartOpen(true);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <Link
        to={`/store/${slug}`}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Katalogga qaytish
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Gallery */}
        <div className="space-y-3 lg:col-span-6">
          <div className="overflow-hidden rounded-[20px] border border-border bg-white shadow-soft">
            <div className="aspect-[4/3]">
              <ProductVisual src={activeImg} alt={product.name} />
            </div>
          </div>
          {gallery.length > 1 && (
            <div className="flex gap-2.5">
              {gallery.map((img, idx) => (
                <button
                  key={`${img}_${idx}`}
                  type="button"
                  onClick={() => setSelectedImgIdx(idx)}
                  className={cn(
                    'h-16 w-16 overflow-hidden rounded-[12px] border bg-white transition-all',
                    selectedImgIdx === idx
                      ? 'border-primary ring-2 ring-primary/25'
                      : 'border-border opacity-75 hover:opacity-100'
                  )}
                >
                  <ProductVisual src={img} alt={product.name} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="lg:col-span-6">
          <div className="flex items-center gap-2">
            <Badge variant="neutral">{product.category}</Badge>
            {outOfStock ? (
              <Badge variant="danger">Tugagan</Badge>
            ) : product.stock <= 5 ? (
              <Badge variant="warning">Kam qoldi ({product.stock} dona)</Badge>
            ) : (
              <Badge variant="accent">Omborda mavjud ({product.stock})</Badge>
            )}
          </div>

          <h1
            className={cn(
              'mt-3 text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl',
              store.style === 'hashamatli' && 'font-serif'
            )}
          >
            {product.name}
          </h1>

          <div className="mt-4 flex flex-wrap items-baseline gap-3">
            <span
              className="text-2xl font-semibold tabular-nums"
              style={{ color: store.colors.primary }}
            >
              {formatUZS(product.price)}
            </span>
            {product.oldPrice && (
              <span className="text-base tabular-nums text-muted line-through">
                {formatUZS(product.oldPrice)}
              </span>
            )}
            {discountPct && <Badge variant="accent">−{discountPct}% chegirma</Badge>}
          </div>

          <p className="mt-5 text-sm leading-relaxed text-muted">{product.description}</p>

          {/* Quantity & Add */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="inline-flex h-11 items-center rounded-[10px] border border-border bg-white px-1">
              <button
                type="button"
                aria-label="Kamaytirish"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="p-2 text-muted hover:text-foreground"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center text-sm font-semibold tabular-nums">{qty}</span>
              <button
                type="button"
                aria-label="Koʻpaytirish"
                onClick={() => setQty((q) => Math.min(Math.max(1, product.stock), q + 1))}
                className="p-2 text-muted hover:text-foreground"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <Button
              size="lg"
              disabled={outOfStock}
              onClick={handleAddToCart}
              className="flex-1 sm:flex-none sm:min-w-[220px]"
              style={!outOfStock ? { backgroundColor: store.colors.primary } : undefined}
            >
              <ShoppingBag className="h-4 w-4" />
              {outOfStock ? 'Omborda mavjud emas' : 'Savatga qoʻshish'}
            </Button>
          </div>

          <div className="mt-8 space-y-2.5 rounded-[16px] border border-border bg-white p-4 text-xs text-muted">
            <p className="flex items-center gap-2 text-foreground">
              <Truck className="h-4 w-4 text-accent" />
              Toshkent boʻylab 24 soatda, viloyatlarga 2–3 kunda yetkazib beriladi
            </p>
            <p className="flex items-center gap-2 text-foreground">
              <ShieldCheck className="h-4 w-4 text-primary" />
              Click, Payme, Uzum va qabul qilishda naqd toʻlov
            </p>
            <p className="flex items-center gap-2 text-foreground">
              <Check className="h-4 w-4 text-accent" />
              7 kun ichida almashtirish kafolati
            </p>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-16 border-t border-border pt-10">
          <h2 className="text-lg font-semibold text-foreground">Oʻxshash mahsulotlar</h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/store/${slug}/mahsulot/${item.id}`}
                onClick={() => {
                  setSelectedImgIdx(0);
                  setQty(1);
                }}
                className="overflow-hidden rounded-[14px] border border-border bg-white transition-shadow hover:shadow-elevated"
              >
                <div className="aspect-[4/3] border-b border-border bg-background">
                  <ProductVisual src={item.image} alt={item.name} />
                </div>
                <div className="p-3.5">
                  <p className="truncate text-xs font-semibold text-foreground">{item.name}</p>
                  <p
                    className="mt-1 text-xs font-semibold tabular-nums"
                    style={{ color: store.colors.primary }}
                  >
                    {formatUZS(item.price)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
