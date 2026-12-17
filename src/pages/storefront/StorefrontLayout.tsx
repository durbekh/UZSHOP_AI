import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Sheet } from '@/components/ui/Sheet';
import { ProductVisual } from '@/components/shared/ProductVisual';
import { StorefrontProvider, useStorefront } from '@/components/storefront/StorefrontContext';
import { useApp } from '@/context/AppContext';
import { cn, formatUZS } from '@/lib/utils';

function StorefrontShell() {
  const { store, products, slug, isTemplatePreview, cartOpen, setCartOpen } = useStorefront();
  const { user, getCart, updateCartQty, removeFromCart } = useApp();
  const navigate = useNavigate();

  const cartItems = getCart(slug);
  const resolvedCart = cartItems
    .map((ci) => {
      const product = products.find((p) => p.id === ci.productId);
      return product ? { ...ci, product } : null;
    })
    .filter(Boolean) as { productId: string; quantity: number; product: (typeof products)[number] }[];

  const totalCount = resolvedCart.reduce((s, item) => s + item.quantity, 0);
  const subtotal = resolvedCart.reduce((s, item) => s + item.product.price * item.quantity, 0);

  return (
    <div
      className="flex min-h-screen flex-col text-foreground"
      style={{ backgroundColor: store.colors.background }}
    >
      {/* Top Preview/Merchant Banner */}
      {(user || isTemplatePreview) && (
        <div className="border-b border-border bg-foreground px-4 py-2 text-xs text-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-white/85">
              <Sparkles className="h-3.5 w-3.5 text-[#6EE7B7]" />
              {isTemplatePreview
                ? `Shablon koʻrinishi: ${store.name} (${store.category})`
                : `Siz "${store.name}" doʻkonini xaridor sifatida koʻryapsiz`}
            </span>
            <Link
              to={user ? '/dashboard/dokonim' : '/'}
              className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 font-medium text-white hover:bg-white/25 transition-colors"
            >
              <ArrowLeft className="h-3 w-3" />
              {user ? 'Panelga qaytish' : 'Bosh sahifaga'}
            </Link>
          </div>
        </div>
      )}

      {/* Store Header */}
      <header className="sticky top-0 z-30 border-b border-border bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link
            to={`/store/${slug}`}
            className={cn(
              'text-lg font-bold tracking-tight',
              store.style === 'hashamatli' && 'font-serif italic text-xl'
            )}
            style={{ color: store.colors.primary }}
          >
            {store.logoText}
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium text-muted md:flex">
            <a href="#katalog" className="hover:text-foreground transition-colors">
              Katalog
            </a>
            <a href="#haqida" className="hover:text-foreground transition-colors">
              Biz haqimizda
            </a>
            <a href="#aloqa" className="hover:text-foreground transition-colors">
              Aloqa
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white shadow-soft transition-transform hover:opacity-95 active:scale-[0.98]"
              style={{ backgroundColor: store.colors.primary }}
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
              <span>Savat</span>
              <span className="rounded-full bg-white/20 px-1.5 py-0.5 text-[11px] tabular-nums">
                {totalCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-white py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <p
              className={cn(
                'text-base font-bold',
                store.style === 'hashamatli' && 'font-serif italic text-lg'
              )}
              style={{ color: store.colors.primary }}
            >
              {store.logoText}
            </p>
            <p className="mt-1 text-xs text-muted">
              {store.contact.city}, {store.contact.address} · {store.contact.phone}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-muted">
            <span>Telegram: {store.contact.telegram}</span>
            <span>Instagram: {store.contact.instagram}</span>
            <Link to="/" className="font-medium text-primary hover:underline">
              UZSHOP AI platformasida yaratilgan
            </Link>
          </div>
        </div>
      </footer>

      {/* Cart Drawer */}
      <Sheet
        open={cartOpen}
        onOpenChange={setCartOpen}
        title={`Savatchangiz (${totalCount})`}
        description={`${store.name} doʻkonidan tanlangan mahsulotlar`}
      >
        {resolvedCart.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center py-16 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-background text-muted">
              <ShoppingBag className="h-6 w-6" strokeWidth={1.5} />
            </div>
            <p className="mt-4 text-sm font-semibold text-foreground">Savatcha boʻsh</p>
            <p className="mt-1 text-xs text-muted">
              Katalogdan oʻzingizga yoqqan mahsulotlarni qoʻshing.
            </p>
            <Button
              variant="outline"
              size="sm"
              className="mt-5"
              onClick={() => setCartOpen(false)}
            >
              Xaridni davom ettirish
            </Button>
          </div>
        ) : (
          <div className="flex h-full flex-col justify-between gap-4">
            <div className="space-y-3">
              {resolvedCart.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex gap-3 rounded-[14px] border border-border bg-background p-3"
                >
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-[10px] border border-border bg-white">
                    <ProductVisual src={product.image} alt={product.name} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-foreground">
                      {product.name}
                    </p>
                    <p
                      className="mt-0.5 text-xs font-semibold tabular-nums"
                      style={{ color: store.colors.primary }}
                    >
                      {formatUZS(product.price)}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-lg border border-border bg-white">
                        <button
                          type="button"
                          aria-label="Kamaytirish"
                          onClick={() => updateCartQty(slug, product.id, quantity - 1)}
                          className="p-1.5 text-muted hover:text-foreground"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Koʻpaytirish"
                          onClick={() => updateCartQty(slug, product.id, quantity + 1)}
                          className="p-1.5 text-muted hover:text-foreground"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <button
                        type="button"
                        aria-label="Oʻchirish"
                        onClick={() => removeFromCart(slug, product.id)}
                        className="rounded-lg p-1.5 text-muted hover:bg-[#FEECEC] hover:text-danger"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 border-t border-border pt-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted">Jami mahsulotlar</span>
                <span className="font-semibold tabular-nums text-foreground">
                  {formatUZS(subtotal)}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  onClick={() => {
                    setCartOpen(false);
                    navigate(`/store/${slug}/savat`);
                  }}
                >
                  Savat sahifasi
                </Button>
                <Button
                  style={{ backgroundColor: store.colors.primary }}
                  onClick={() => {
                    setCartOpen(false);
                    navigate(`/store/${slug}/checkout`);
                  }}
                >
                  Buyurtma berish
                </Button>
              </div>
            </div>
          </div>
        )}
      </Sheet>
    </div>
  );
}

export function StorefrontLayout() {
  return (
    <StorefrontProvider>
      <StorefrontShell />
    </StorefrontProvider>
  );
}
