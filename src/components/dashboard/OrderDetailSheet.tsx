import React from 'react';
import { Check, MapPin, Phone, Truck, CreditCard } from 'lucide-react';
import { Sheet } from '@/components/ui/Sheet';
import { Badge } from '@/components/ui/Badge';
import { Select } from '@/components/ui/Select';
import { ProductVisual } from '@/components/shared/ProductVisual';
import { formatDate, formatUZS, cn } from '@/lib/utils';
import type { Order, OrderStatus } from '@/types';

export const ORDER_STATUS_META: Record<
  OrderStatus,
  {
    label: string;
    variant: 'info' | 'primary' | 'warning' | 'accent' | 'danger';
  }
> = {
  yangi: { label: 'Yangi', variant: 'info' },
  tasdiqlangan: { label: 'Tasdiqlangan', variant: 'primary' },
  yetkazilmoqda: { label: 'Yetkazilmoqda', variant: 'warning' },
  yetkazildi: { label: 'Yetkazildi', variant: 'accent' },
  bekor_qilindi: { label: 'Bekor qilindi', variant: 'danger' },
};

const TIMELINE_STEPS: OrderStatus[] = [
  'yangi',
  'tasdiqlangan',
  'yetkazilmoqda',
  'yetkazildi',
];

export function OrderDetailSheet({
  order,
  open,
  onOpenChange,
  onStatusChange,
}: {
  order: Order | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onStatusChange: (orderId: string, status: OrderStatus) => void;
}) {
  if (!order) return null;
  const meta = ORDER_STATUS_META[order.status];
  const currentStepIdx = TIMELINE_STEPS.indexOf(order.status);

  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
      title={`Buyurtma ${order.orderNumber}`}
      description={`Qabul qilingan sana: ${formatDate(order.createdAt)}`}
    >
      <div className="space-y-6">
        {/* Status Selector */}
        <div className="rounded-[14px] border border-border bg-background p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs text-muted">Joriy holat</p>
              <Badge variant={meta.variant} className="mt-1">
                {meta.label}
              </Badge>
            </div>
            <div className="w-44">
              <Select
                aria-label="Buyurtma holatini oʻzgartirish"
                value={order.status}
                onValueChange={(val) => onStatusChange(order.id, val as OrderStatus)}
                options={[
                  { value: 'yangi', label: 'Yangi' },
                  { value: 'tasdiqlangan', label: 'Tasdiqlangan' },
                  { value: 'yetkazilmoqda', label: 'Yetkazilmoqda' },
                  { value: 'yetkazildi', label: 'Yetkazildi' },
                  { value: 'bekor_qilindi', label: 'Bekor qilindi' },
                ]}
              />
            </div>
          </div>

          {/* Timeline */}
          {order.status !== 'bekor_qilindi' && (
            <div className="mt-5 grid grid-cols-4 gap-2">
              {TIMELINE_STEPS.map((st, idx) => {
                const done = currentStepIdx >= idx;
                return (
                  <div key={st} className="flex flex-col items-center text-center">
                    <div
                      className={cn(
                        'flex h-6 w-6 items-center justify-center rounded-full border text-[11px] font-semibold',
                        done
                          ? 'border-accent bg-accent text-white'
                          : 'border-border bg-surface text-muted'
                      )}
                    >
                      {done ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                    </div>
                    <span
                      className={cn(
                        'mt-1.5 text-[10px] font-medium',
                        done ? 'text-foreground' : 'text-muted'
                      )}
                    >
                      {ORDER_STATUS_META[st].label}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Customer Info */}
        <div className="rounded-[14px] border border-border bg-surface p-4 space-y-2.5 text-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
            Mijoz maʼlumotlari
          </p>
          <p className="font-semibold text-foreground">{order.customerName}</p>
          <div className="flex items-center gap-2 text-xs text-muted">
            <Phone className="h-3.5 w-3.5 shrink-0" />
            <span className="tabular-nums">{order.customerPhone}</span>
          </div>
          <div className="flex items-start gap-2 text-xs text-muted">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>
              {order.city}, {order.address}
            </span>
          </div>
          <div className="flex flex-wrap gap-4 pt-1 text-xs text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Truck className="h-3.5 w-3.5" />
              {order.deliveryMethod}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CreditCard className="h-3.5 w-3.5" />
              {order.paymentMethod}
            </span>
          </div>
          {order.note && (
            <p className="rounded-lg bg-background p-2.5 text-xs text-muted">
              Izoh: {order.note}
            </p>
          )}
        </div>

        {/* Items */}
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
            Mahsulotlar ({order.items.length})
          </p>
          <div className="divide-y divide-border rounded-[14px] border border-border bg-surface">
            {order.items.map((item, idx) => (
              <div key={`${item.productId}_${idx}`} className="flex items-center gap-3 p-3">
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-[10px] border border-border bg-background">
                  <ProductVisual src={item.productImage} alt={item.productName} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-foreground">
                    {item.productName}
                  </p>
                  <p className="mt-0.5 text-[11px] tabular-nums text-muted">
                    {item.quantity} × {formatUZS(item.price)}
                  </p>
                </div>
                <p className="text-xs font-semibold tabular-nums text-foreground">
                  {formatUZS(item.price * item.quantity)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Totals */}
        <div className="space-y-2 rounded-[14px] border border-border bg-background p-4 text-sm">
          <div className="flex justify-between text-xs text-muted">
            <span>Mahsulotlar summasi</span>
            <span className="tabular-nums">{formatUZS(order.subtotal)}</span>
          </div>
          <div className="flex justify-between text-xs text-muted">
            <span>Yetkazib berish</span>
            <span className="tabular-nums">
              {order.deliveryFee === 0 ? 'Bepul' : formatUZS(order.deliveryFee)}
            </span>
          </div>
          <div className="flex justify-between border-t border-border pt-2.5 text-sm font-semibold text-foreground">
            <span>Jami summa</span>
            <span className="tabular-nums">{formatUZS(order.total)}</span>
          </div>
        </div>
      </div>
    </Sheet>
  );
}
