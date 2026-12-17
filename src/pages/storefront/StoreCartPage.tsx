import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { ProductVisual } from '@/components/shared/ProductVisual';
import { useStorefront } from '@/components/storefront/StorefrontContext';
import { useApp } from '@/context/AppContext';
import { formatUZS } from '@/lib/utils';

export function StoreCartPage() {
  const { store, products, slug } = useStorefront();
  const { getCart, updateCartQty, removeFromCart } = useApp();

  const items = getCart(slug)
    .map((ci) => {
      const product = products.find((p) => p.id === ci.productId);
      return product ? { ...ci, product } : null;
    })
    .filter(Boolean) as { productId: string; quantity: number; product: (typeof products)[number] }[];

  const subtotal = items.reduce((s, item) => s + item.product.price * item.quantity, 0);
  const deliveryEstimate = items.length > 0 ? 25000 : 0;
  const total = subtotal + deliveryEstimate;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <Link
        to={`/store/${slug}`}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Katalogga qaytish
      </Link>

      <h1 className="mt-4 text-2xl font-semibold tracking-[-0.02em] text-foreground">
        Savatchangiz
      </h1>

      {items.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            icon={<ShoppingBag className="h-6 w-6" strokeWidth={1.5} />}
            title="Savatchangiz hozircha boʻsh"
            description="Xarid qilish uchun katalogdan mahsulotlarni tanlang."
            action={
              <Link to={`/store/${slug}`}>
                <Button style={{ backgroundColor: store.colors.primary }}>
                  Mahsulotlarni koʻrish
                </Button>
              </Link>
            }
          />
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-8">
            {items.map(({ product, quantity }) => (
              <Card key={product.id} className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-[12px] border border-border bg-background">
                  <ProductVisual src={product.image} alt={product.name} />
                </div>
                <div className="min-w-0 flex-1">
                  <Link
                    to={`/store/${slug}/mahsulot/${product.id}`}
                    className="text-sm font-semibold text-foreground hover:underline"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-0.5 text-xs text-muted">{product.category}</p>
                  <p
                    className="mt-1.5 text-sm font-semibold tabular-nums"
                    style={{ color: store.colors.primary }}
                  >
                    {formatUZS(product.price)}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="inline-flex items-center rounded-[10px] border border-border bg-background">
                    <button
                      type="button"
                      aria-label="Kamaytirish"
                      onClick={() => updateCartQty(slug, product.id, quantity - 1)}
                      className="p-2 text-muted hover:text-foreground"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center text-xs font-semibold tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Koʻpaytirish"
                      onClick={() => updateCartQty(slug, product.id, quantity + 1)}
                      className="p-2 text-muted hover:text-foreground"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <p className="min-w-[100px] text-right text-sm font-semibold tabular-nums">
                    {formatUZS(product.price * quantity)}
                  </p>

                  <button
                    type="button"
                    aria-label="Oʻchirish"
                    onClick={() => removeFromCart(slug, product.id)}
                    className="rounded-lg p-2 text-muted hover:bg-[#FEECEC] hover:text-danger"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </Card>
            ))}
          </div>

          <Card className="h-fit p-5 lg:col-span-4">
            <h2 className="text-base font-semibold text-foreground">Buyurtma xulosasi</h2>
            <div className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between text-muted">
                <span>Mahsulotlar</span>
                <span className="tabular-nums">{formatUZS(subtotal)}</span>
              </div>
              <div className="flex justify-between text-muted">
                <span>Yetkazib berish (taxminiy)</span>
                <span className="tabular-nums">{formatUZS(deliveryEstimate)}</span>
              </div>
              <div className="flex justify-between border-t border-border pt-3 text-base font-semibold text-foreground">
                <span>Jami</span>
                <span className="tabular-nums">{formatUZS(total)}</span>
              </div>
            </div>
            <Link to={`/store/${slug}/checkout`} className="mt-5 block">
              <Button
                size="lg"
                className="w-full"
                style={{ backgroundColor: store.colors.primary }}
              >
                Rasmiylashtirish
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </Card>
        </div>
      )}
    </div>
  );
}
