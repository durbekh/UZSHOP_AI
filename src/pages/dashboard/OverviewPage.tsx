import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowUpRight,
  MapPin,
  Package,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Tabs } from '@/components/ui/Tabs';
import { CountUp } from '@/components/shared/CountUp';
import { ProductVisual } from '@/components/shared/ProductVisual';
import { ORDER_STATUS_META, OrderDetailSheet } from '@/components/dashboard/OrderDetailSheet';
import { useApp } from '@/context/AppContext';
import { useToast } from '@/components/ui/Toast';
import { formatDate, formatUZS, cn } from '@/lib/utils';
import type { Order, OrderStatus } from '@/types';

const REFERENCE_NOW = new Date('2026-12-17T23:59:59Z').getTime();

export function OverviewPage() {
  const {
    user,
    activeStore,
    activeStoreProducts,
    activeStoreOrders,
    updateOrderStatus,
  } = useApp();
  const { toast } = useToast();

  const [range, setRange] = useState<'7' | '30' | '90'>('30');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const daysNum = Number(range);

  const { currentOrders, prevOrders } = useMemo(() => {
    const msInDay = 86_400_000;
    const cutoff = REFERENCE_NOW - daysNum * msInDay;
    const prevCutoff = cutoff - daysNum * msInDay;

    const current = activeStoreOrders.filter((o) => {
      const t = new Date(o.createdAt).getTime();
      return t >= cutoff;
    });
    const prev = activeStoreOrders.filter((o) => {
      const t = new Date(o.createdAt).getTime();
      return t >= prevCutoff && t < cutoff;
    });

    return { currentOrders: current, prevOrders: prev };
  }, [activeStoreOrders, daysNum]);

  const validOrders = currentOrders.filter((o) => o.status !== 'bekor_qilindi');
  const prevValidOrders = prevOrders.filter((o) => o.status !== 'bekor_qilindi');

  const totalSales = validOrders.reduce((sum, o) => sum + o.total, 0);
  const prevSales = prevValidOrders.reduce((sum, o) => sum + o.total, 0);

  const calcTrend = (curr: number, prev: number, fallback: string) => {
    if (prev === 0) return fallback;
    const pct = Math.round(((curr - prev) / prev) * 100);
    return `${pct >= 0 ? '+' : ''}${pct}%`;
  };

  const uniqueCustomers = new Set(validOrders.map((o) => o.customerPhone)).size;

  // Build daily/bucketed chart series
  const chartData = useMemo(() => {
    const buckets = range === '7' ? 7 : range === '30' ? 10 : 12;
    const stepDays = daysNum / buckets;
    const msInDay = 86_400_000;
    const start = REFERENCE_NOW - daysNum * msInDay;

    return Array.from({ length: buckets }, (_, idx) => {
      const bStart = start + idx * stepDays * msInDay;
      const bEnd = start + (idx + 1) * stepDays * msInDay;
      const sum = validOrders
        .filter((o) => {
          const t = new Date(o.createdAt).getTime();
          return t >= bStart && t <= bEnd;
        })
        .reduce((acc, o) => acc + o.total, 0);

      const d = new Date(bEnd);
      const label = `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(
        2,
        '0'
      )}`;
      return {
        label,
        savdo: sum,
      };
    });
  }, [validOrders, range, daysNum]);

  // Top products
  const topProducts = useMemo(() => {
    const map: Record<string, { name: string; image: string; qty: number; rev: number }> = {};
    for (const o of validOrders) {
      for (const item of o.items) {
        if (!map[item.productId]) {
          map[item.productId] = {
            name: item.productName,
            image: item.productImage,
            qty: 0,
            rev: 0,
          };
        }
        map[item.productId].qty += item.quantity;
        map[item.productId].rev += item.price * item.quantity;
      }
    }
    return Object.values(map)
      .sort((a, b) => b.rev - a.rev)
      .slice(0, 4);
  }, [validOrders]);

  // Sales by city
  const cityStats = useMemo(() => {
    const map: Record<string, number> = {};
    for (const o of validOrders) {
      map[o.city] = (map[o.city] || 0) + o.total;
    }
    const entries = Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const max = entries[0]?.[1] || 1;
    return entries.map(([city, amount]) => ({
      city,
      amount,
      pct: Math.round((amount / max) * 100),
    }));
  }, [validOrders]);

  const lowStockItem = activeStoreProducts.find((p) => p.stock > 0 && p.stock <= 5);
  const firstName = (user?.name ?? 'Tadbirkor').split(' ')[0];

  const kpis = [
    {
      label: 'Umumiy savdo',
      value: totalSales,
      formatter: (v: number) => formatUZS(v),
      trend: calcTrend(totalSales, prevSales, '+24%'),
      positive: totalSales >= prevSales,
      icon: Wallet,
    },
    {
      label: 'Buyurtmalar',
      value: validOrders.length,
      formatter: (v: number) => `${Math.round(v)} ta`,
      trend: calcTrend(validOrders.length, prevValidOrders.length, '+18%'),
      positive: validOrders.length >= prevValidOrders.length,
      icon: ShoppingBag,
    },
    {
      label: 'Mahsulotlar',
      value: activeStoreProducts.length,
      formatter: (v: number) => `${Math.round(v)} ta`,
      trend: `${activeStoreProducts.filter((p) => p.active).length} ta faol`,
      positive: true,
      icon: Package,
    },
    {
      label: 'Mijozlar',
      value: uniqueCustomers,
      formatter: (v: number) => `${Math.round(v)} nafar`,
      trend: '+14%',
      positive: true,
      icon: Users,
    },
  ];

  const handleStatusChange = (orderId: string, status: OrderStatus) => {
    updateOrderStatus(orderId, status);
    setSelectedOrder((prev) => (prev && prev.id === orderId ? { ...prev, status } : prev));
    toast({
      title: 'Buyurtma holati yangilandi',
      description: `Yangi holat: ${ORDER_STATUS_META[status].label}`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header & Range Selector */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-[26px]">
            Xayrli kun, {firstName} 👋
          </h1>
          <p className="mt-1 text-sm text-muted">
            {activeStore
              ? `${activeStore.name} doʻkonining oxirgi ${range} kunlik koʻrsatkichlari`
              : 'Doʻkoningiz koʻrsatkichlari'}
          </p>
        </div>

        <Tabs
          value={range}
          onValueChange={(v) => setRange(v as '7' | '30' | '90')}
          options={[
            { value: '7', label: '7 kun' },
            { value: '30', label: '30 kun' },
            { value: '90', label: '90 kun' },
          ]}
        />
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.label} className="p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted">{kpi.label}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-background text-foreground border border-border">
                  <Icon className="h-4 w-4" strokeWidth={1.6} />
                </span>
              </div>
              <p className="mt-3 text-xl font-semibold tracking-[-0.02em] text-foreground">
                <CountUp value={kpi.value} formatter={kpi.formatter} />
              </p>
              <div className="mt-2 flex items-center gap-1.5 text-xs">
                <span
                  className={cn(
                    'inline-flex items-center gap-0.5 font-medium',
                    kpi.positive ? 'text-accent' : 'text-danger'
                  )}
                >
                  <TrendingUp className="h-3 w-3" />
                  {kpi.trend}
                </span>
                <span className="text-muted">oldingi davrga nisbatan</span>
              </div>
            </Card>
          );
        })}
      </div>

      {/* AI Recommendation Card */}
      <div className="relative overflow-hidden rounded-[16px] border border-[#DED8FF] bg-surface p-5 shadow-soft">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3.5">
            <div className="ai-gradient flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] text-white shadow-soft">
              <Sparkles className="h-5 w-5" strokeWidth={1.6} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  AI tavsiyasi
                </span>
                <Badge variant="primary">Bugun</Badge>
              </div>
              <p className="mt-1 text-sm font-medium text-foreground">
                {lowStockItem
                  ? `"${lowStockItem.name}" mahsulotidan omborda atigi ${lowStockItem.stock} dona qoldi. Zaxirani toʻldiring yoki oʻxshash mahsulotga aksiya bering.`
                  : `${cityStats[0]?.city ?? 'Toshkent'} shahridan buyurtmalar yuqori. Ushbu hudud uchun tezkor yetkazib berish aksiyasini yoqib, savdoni 20% gacha oshiring.`}
              </p>
            </div>
          </div>
          <Link to={lowStockItem ? '/dashboard/mahsulotlar' : '/dashboard/dokonim'}>
            <Button size="sm" variant="soft" className="shrink-0">
              Bajarish
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Charts + City Breakdown */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <Card className="lg:col-span-8">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Savdo dinamikasi</CardTitle>
              <p className="mt-0.5 text-xs text-muted">
                Tanlangan {range} kunlik tushum grafigi (soʻm)
              </p>
            </div>
            <Badge variant="accent">UZS</Badge>
          </CardHeader>
          <CardContent className="h-72 pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#5B3DF5" stopOpacity={0.22} />
                    <stop offset="95%" stopColor="#5B3DF5" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E8E6E1" vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fill: '#6B6B7B', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#6B6B7B', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => (v >= 1_000_000 ? `${(v / 1_000_000).toFixed(1)}M` : `${v / 1000}k`)}
                  width={48}
                />
                <RechartsTooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #E8E6E1',
                    backgroundColor: '#FFFFFF',
                    fontSize: '12px',
                    boxShadow: '0 8px 24px rgba(11,11,18,0.08)',
                  }}
                  formatter={(value: number) => [formatUZS(value), 'Savdo']}
                />
                <Area
                  type="monotone"
                  dataKey="savdo"
                  stroke="#5B3DF5"
                  strokeWidth={2.2}
                  fillOpacity={1}
                  fill="url(#salesGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Sales by City */}
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Shaharlar boʻyicha savdo</CardTitle>
            <p className="mt-0.5 text-xs text-muted">Eng faol hududlar</p>
          </CardHeader>
          <CardContent className="space-y-4">
            {cityStats.length === 0 ? (
              <p className="py-8 text-center text-xs text-muted">
                Tanlangan davrda buyurtmalar mavjud emas
              </p>
            ) : (
              cityStats.map((item) => (
                <div key={item.city} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                      <MapPin className="h-3.5 w-3.5 text-primary" />
                      {item.city}
                    </span>
                    <span className="tabular-nums text-muted">{formatUZS(item.amount)}</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#EFECE5]">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-300"
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      {/* Top Products & Recent Orders */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Top Products */}
        <Card className="lg:col-span-5">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Eng koʻp sotilganlar</CardTitle>
            <Link
              to="/dashboard/mahsulotlar"
              className="text-xs font-medium text-primary hover:underline"
            >
              Barchasi
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {topProducts.length === 0 ? (
              <p className="py-6 text-center text-xs text-muted">Hozircha maʼlumot yoʻq</p>
            ) : (
              topProducts.map((p) => (
                <div
                  key={p.name}
                  className="flex items-center gap-3 rounded-[12px] border border-border bg-background p-2.5"
                >
                  <div className="h-11 w-11 shrink-0 overflow-hidden rounded-[9px] border border-border bg-surface">
                    <ProductVisual src={p.image} alt={p.name} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-foreground">{p.name}</p>
                    <p className="text-[11px] tabular-nums text-muted">{p.qty} dona sotilgan</p>
                  </div>
                  <p className="text-xs font-semibold tabular-nums text-foreground">
                    {formatUZS(p.rev)}
                  </p>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Recent Orders */}
        <Card className="lg:col-span-7">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Soʻnggi buyurtmalar</CardTitle>
            <Link
              to="/dashboard/buyurtmalar"
              className="text-xs font-medium text-primary hover:underline"
            >
              Barcha buyurtmalar
            </Link>
          </CardHeader>
          <CardContent className="px-0 pb-2">
            <div className="divide-y divide-border">
              {currentOrders.slice(0, 5).map((order) => {
                const meta = ORDER_STATUS_META[order.status];
                return (
                  <button
                    key={order.id}
                    type="button"
                    onClick={() => setSelectedOrder(order)}
                    className="flex w-full items-center justify-between gap-3 px-5 py-3 text-left transition-colors hover:bg-[#FAFAF7]"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold tabular-nums text-foreground">
                          {order.orderNumber}
                        </span>
                        <span className="truncate text-xs text-muted">
                          {order.customerName}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-muted">
                        {order.city} · {formatDate(order.createdAt)} · {order.paymentMethod}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <span className="text-xs font-semibold tabular-nums text-foreground">
                        {formatUZS(order.total)}
                      </span>
                      <Badge variant={meta.variant}>{meta.label}</Badge>
                    </div>
                  </button>
                );
              })}
              {currentOrders.length === 0 && (
                <p className="px-5 py-8 text-center text-xs text-muted">
                  Tanlangan davrda buyurtmalar topilmadi
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <OrderDetailSheet
        order={selectedOrder}
        open={!!selectedOrder}
        onOpenChange={(open) => !open && setSelectedOrder(null)}
        onStatusChange={handleStatusChange}
      />
    </div>
  );
}
