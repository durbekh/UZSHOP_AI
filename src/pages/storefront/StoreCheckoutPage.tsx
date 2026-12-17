import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, CreditCard, MapPin, Truck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input, Label, Textarea } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Badge } from '@/components/ui/Badge';
import { ProductVisual } from '@/components/shared/ProductVisual';
import { useStorefront } from '@/components/storefront/StorefrontContext';
import { UZBEK_CITIES } from '@/data/seed';
import { useApp } from '@/context/AppContext';
import { useToast } from '@/components/ui/Toast';
import { cn, formatUZS, formatUzPhone } from '@/lib/utils';
import type { DeliveryMethod, Order, PaymentMethod } from '@/types';

const PAYMENT_OPTIONS: { id: PaymentMethod; desc: string }[] = [
  { id: 'Payme', desc: 'Payme ilovasi orqali tezkor toʻlov' },
  { id: 'Click', desc: 'Click Evolution yoki Telegram bot orqali' },
  { id: 'Uzum', desc: 'Uzum Bank orqali boʻlib toʻlash yoki karta' },
  { id: 'Naqd pul', desc: 'Buyurtma yetkazib berilganda toʻlash' },
];

export function StoreCheckoutPage() {
  const { store, products, slug } = useStorefront();
  const { getCart, placeOrder, clearCart } = useApp();
  const { toast } = useToast();

  const items = getCart(slug)
    .map((ci) => {
      const product = products.find((p) => p.id === ci.productId);
      return product ? { product, quantity: ci.quantity } : null;
    })
    .filter(Boolean) as { product: (typeof products)[number]; quantity: number }[];

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('+998 ');
  const [city, setCity] = useState('Toshkent');
  const [address, setAddress] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('Kuryer');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Payme');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string; address?: string }>({});
  const [submittedOrder, setSubmittedOrder] = useState<Order | null>(null);

  const subtotal = items.reduce((s, it) => s + it.product.price * it.quantity, 0);
  const deliveryFee =
    deliveryMethod === 'Olib ketish' ? 0 : city === 'Toshkent' ? 25000 : 35000;
  const total = subtotal + deliveryFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; phone?: string; address?: string } = {};
    if (!customerName.trim()) nextErrors.name = 'Ismingizni kiriting';
    if (customerPhone.replace(/\D/g, '').length < 12) {
      nextErrors.phone = 'Toʻliq +998 raqamini kiriting';
    }
    if (deliveryMethod === 'Kuryer' && !address.trim()) {
      nextErrors.address = 'Yetkazib berish manzilini kiriting';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || items.length === 0) return;

    const order = placeOrder({
      storeId: store.id,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      city,
      address: address.trim() || `${city}, doʻkondan olib ketish`,
      deliveryMethod,
      paymentMethod,
      items,
      note: note.trim() || undefined,
    });

    clearCart(slug);
    setSubmittedOrder(order);
    toast({
      title: `Buyurtma ${order.orderNumber} qabul qilindi!`,
      description: 'Tez orada operatorimiz bogʻlanadi.',
    });
  };

  if (submittedOrder) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6">
        <Card className="p-8 shadow-elevated">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E6F8F6] text-accent">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <Badge variant="accent" className="mt-4">
            Buyurtma tasdiqlandi
          </Badge>
          <h1 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-foreground">
            Rahmat, {submittedOrder.customerName}!
          </h1>
          <p className="mt-2 text-sm text-muted">
            Sizning buyurtmangiz muvaffaqiyatli qabul qilindi va doʻkonning{' '}
            <span className="font-medium text-foreground">Buyurtmalar</span> boʻlimiga
            tushdi.
          </p>

          <div className="mt-6 space-y-2 rounded-[14px] border border-border bg-background p-4 text-left text-xs">
            <div className="flex justify-between">
              <span className="text-muted">Buyurtma raqami:</span>
              <span className="font-semibold tabular-nums text-foreground">
                {submittedOrder.orderNumber}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Toʻlov usuli:</span>
              <span className="font-medium text-foreground">
                {submittedOrder.paymentMethod}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Jami summa:</span>
              <span className="font-semibold tabular-nums text-foreground">
                {formatUZS(submittedOrder.total)}
              </span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to={`/store/${slug}`}>
              <Button style={{ backgroundColor: store.colors.primary }}>
                Doʻkonga qaytish
              </Button>
            </Link>
            <Link to="/dashboard/buyurtmalar">
              <Button variant="outline">Sotuvchi panelida koʻrish</Button>
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="text-xl font-semibold">Rasmiylashtirish uchun savat boʻsh</h1>
        <Link to={`/store/${slug}`} className="mt-4 inline-block">
          <Button style={{ backgroundColor: store.colors.primary }}>
            Katalogga oʻtish
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <Link
        to={`/store/${slug}/savat`}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Savatchaga qaytish
      </Link>

      <h1 className="mt-4 text-2xl font-semibold tracking-[-0.02em] text-foreground">
        Buyurtmani rasmiylashtirish
      </h1>

      <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          {/* Customer Info */}
          <Card className="space-y-4 p-5">
            <h2 className="text-sm font-semibold text-foreground">1. Aloqa maʼlumotlari</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="chk-name">Ism va familiya</Label>
                <Input
                  id="chk-name"
                  placeholder="Masalan: Jasur Aliyev"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  error={errors.name}
                />
                {errors.name && <p className="mt-1 text-xs text-danger">{errors.name}</p>}
              </div>
              <div>
                <Label htmlFor="chk-phone">Telefon raqam</Label>
                <Input
                  id="chk-phone"
                  inputMode="tel"
                  placeholder="+998 90 123 45 67"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(formatUzPhone(e.target.value))}
                  error={errors.phone}
                />
                {errors.phone && <p className="mt-1 text-xs text-danger">{errors.phone}</p>}
              </div>
            </div>
          </Card>

          {/* Delivery */}
          <Card className="space-y-4 p-5">
            <h2 className="text-sm font-semibold text-foreground">2. Yetkazib berish</h2>
            <div className="grid grid-cols-2 gap-3">
              {(['Kuryer', 'Olib ketish'] as DeliveryMethod[]).map((method) => {
                const selected = deliveryMethod === method;
                return (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setDeliveryMethod(method)}
                    className={cn(
                      'flex items-center gap-2.5 rounded-[12px] border p-3.5 text-left transition-all',
                      selected
                        ? 'border-primary bg-primary-soft/40 ring-1 ring-primary'
                        : 'border-border bg-background'
                    )}
                  >
                    {method === 'Kuryer' ? (
                      <Truck className="h-4 w-4 text-primary" />
                    ) : (
                      <MapPin className="h-4 w-4 text-primary" />
                    )}
                    <div>
                      <p className="text-xs font-semibold text-foreground">{method}</p>
                      <p className="text-[11px] text-muted">
                        {method === 'Olib ketish' ? 'Bepul' : '25 000 – 35 000 soʻm'}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="chk-city">Viloyat / Shahar</Label>
                <Select
                  id="chk-city"
                  value={city}
                  onValueChange={setCity}
                  options={UZBEK_CITIES.map((c) => ({ value: c, label: c }))}
                />
              </div>
              <div>
                <Label htmlFor="chk-addr">Manzil (koʻcha, uy)</Label>
                <Input
                  id="chk-addr"
                  placeholder="Chilonzor, 7-mavze, 12-uy"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  error={errors.address}
                />
                {errors.address && (
                  <p className="mt-1 text-xs text-danger">{errors.address}</p>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="chk-note">Kuryer uchun izoh (ixtiyoriy)</Label>
              <Textarea
                id="chk-note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Masalan: Soat 18:00 dan keyin yetkazib bering..."
                className="min-h-[70px]"
              />
            </div>
          </Card>

          {/* Payment */}
          <Card className="space-y-4 p-5">
            <h2 className="text-sm font-semibold text-foreground">3. Toʻlov usuli</h2>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {PAYMENT_OPTIONS.map((opt) => {
                const selected = paymentMethod === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPaymentMethod(opt.id)}
                    className={cn(
                      'flex items-start gap-2.5 rounded-[12px] border p-3.5 text-left transition-all',
                      selected
                        ? 'border-primary bg-primary-soft/40 ring-1 ring-primary'
                        : 'border-border bg-background'
                    )}
                  >
                    <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <div>
                      <p className="text-xs font-semibold text-foreground">{opt.id}</p>
                      <p className="mt-0.5 text-[11px] text-muted">{opt.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Summary */}
        <Card className="h-fit p-5 lg:col-span-5">
          <h2 className="text-base font-semibold text-foreground">Buyurtma tarkibi</h2>
          <div className="mt-4 divide-y divide-border">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="flex items-center gap-3 py-3">
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-[10px] border border-border bg-background">
                  <ProductVisual src={product.image} alt={product.name} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-foreground">{product.name}</p>
                  <p className="text-[11px] tabular-nums text-muted">
                    {quantity} × {formatUZS(product.price)}
                  </p>
                </div>
                <span className="text-xs font-semibold tabular-nums text-foreground">
                  {formatUZS(product.price * quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 space-y-2 border-t border-border pt-4 text-xs">
            <div className="flex justify-between text-muted">
              <span>Mahsulotlar</span>
              <span className="tabular-nums">{formatUZS(subtotal)}</span>
            </div>
            <div className="flex justify-between text-muted">
              <span>Yetkazib berish</span>
              <span className="tabular-nums">
                {deliveryFee === 0 ? 'Bepul' : formatUZS(deliveryFee)}
              </span>
            </div>
            <div className="flex justify-between border-t border-border pt-2.5 text-sm font-semibold text-foreground">
              <span>Jami toʻlov</span>
              <span className="tabular-nums">{formatUZS(total)}</span>
            </div>
          </div>

          <Button
            type="submit"
            size="lg"
            className="mt-5 w-full"
            style={{ backgroundColor: store.colors.primary }}
          >
            Buyurtmani tasdiqlash
          </Button>
        </Card>
      </form>
    </div>
  );
}
