import React, { useMemo, useState } from 'react';
import { Eye, Search, ShoppingBag } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Select } from '@/components/ui/Select';
import { Tabs } from '@/components/ui/Tabs';
import { EmptyState } from '@/components/ui/EmptyState';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table';
import { ORDER_STATUS_META, OrderDetailSheet } from '@/components/dashboard/OrderDetailSheet';
import { useApp } from '@/context/AppContext';
import { useToast } from '@/components/ui/Toast';
import { formatDate, formatUZS } from '@/lib/utils';
import type { Order, OrderStatus } from '@/types';

export function OrdersPage() {
  const { activeStoreOrders, updateOrderStatus } = useApp();
  const { toast } = useToast();

  const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus>('all');
  const [search, setSearch] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const counts = useMemo(() => {
    return {
      all: activeStoreOrders.length,
      yangi: activeStoreOrders.filter((o) => o.status === 'yangi').length,
      tasdiqlangan: activeStoreOrders.filter((o) => o.status === 'tasdiqlangan').length,
      yetkazilmoqda: activeStoreOrders.filter((o) => o.status === 'yetkazilmoqda').length,
      yetkazildi: activeStoreOrders.filter((o) => o.status === 'yetkazildi').length,
      bekor_qilindi: activeStoreOrders.filter((o) => o.status === 'bekor_qilindi').length,
    };
  }, [activeStoreOrders]);

  const filtered = useMemo(() => {
    return activeStoreOrders.filter((o) => {
      const matchStatus = statusFilter === 'all' || o.status === statusFilter;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        o.orderNumber.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.city.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [activeStoreOrders, statusFilter, search]);

  const handleStatusChange = (orderId: string, status: OrderStatus) => {
    updateOrderStatus(orderId, status);
    setSelectedOrder((prev) => (prev && prev.id === orderId ? { ...prev, status } : prev));
    toast({
      title: 'Buyurtma holati yangilandi',
      description: `Holat: ${ORDER_STATUS_META[status].label}`,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-[-0.02em] text-foreground">Buyurtmalar</h1>
        <p className="mt-1 text-sm text-muted">
          Doʻkoningizdan kelib tushgan barcha buyurtmalar va yetkazib berish jarayoni.
        </p>
      </div>

      {/* Status Tabs */}
      <Tabs
        value={statusFilter}
        onValueChange={(v) => setStatusFilter(v as typeof statusFilter)}
        options={[
          { value: 'all', label: 'Barchasi', count: counts.all },
          { value: 'yangi', label: 'Yangi', count: counts.yangi },
          { value: 'tasdiqlangan', label: 'Tasdiqlangan', count: counts.tasdiqlangan },
          { value: 'yetkazilmoqda', label: 'Yetkazilmoqda', count: counts.yetkazilmoqda },
          { value: 'yetkazildi', label: 'Yetkazildi', count: counts.yetkazildi },
          { value: 'bekor_qilindi', label: 'Bekor qilindi', count: counts.bekor_qilindi },
        ]}
      />

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buyurtma raqami (#UZ-1042) yoki mijoz ismi..."
          className="pl-10"
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<ShoppingBag className="h-6 w-6" strokeWidth={1.5} />}
          title="Buyurtmalar topilmadi"
          description="Tanlangan holat yoki qidiruv boʻyicha buyurtmalar mavjud emas."
        />
      ) : (
        <>
          {/* Desktop Table */}
          <Card className="hidden overflow-hidden md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Buyurtma</TableHead>
                  <TableHead>Mijoz</TableHead>
                  <TableHead>Mahsulotlar</TableHead>
                  <TableHead>Jami summa</TableHead>
                  <TableHead>Sana</TableHead>
                  <TableHead>Toʻlov</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Batafsil</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((order) => {
                  const totalQty = order.items.reduce((s, it) => s + it.quantity, 0);
                  return (
                    <TableRow key={order.id}>
                      <TableCell className="font-semibold tabular-nums">
                        {order.orderNumber}
                      </TableCell>
                      <TableCell>
                        <p className="font-medium text-foreground">{order.customerName}</p>
                        <p className="text-xs text-muted">{order.city}</p>
                      </TableCell>
                      <TableCell className="text-xs text-muted">
                        {totalQty} ta mahsulot
                      </TableCell>
                      <TableCell className="font-semibold tabular-nums">
                        {formatUZS(order.total)}
                      </TableCell>
                      <TableCell className="text-xs tabular-nums text-muted">
                        {formatDate(order.createdAt)}
                      </TableCell>
                      <TableCell>
                        <Badge variant="neutral">{order.paymentMethod}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="w-36">
                          <Select
                            aria-label={`${order.orderNumber} holati`}
                            value={order.status}
                            onValueChange={(val) =>
                              handleStatusChange(order.id, val as OrderStatus)
                            }
                            className="h-8 text-xs"
                            options={[
                              { value: 'yangi', label: 'Yangi' },
                              { value: 'tasdiqlangan', label: 'Tasdiqlangan' },
                              { value: 'yetkazilmoqda', label: 'Yetkazilmoqda' },
                              { value: 'yetkazildi', label: 'Yetkazildi' },
                              { value: 'bekor_qilindi', label: 'Bekor qilindi' },
                            ]}
                          />
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedOrder(order)}
                          aria-label="Buyurtma tafsilotlari"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted hover:text-foreground transition-colors"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </Card>

          {/* Mobile Cards */}
          <div className="space-y-3 md:hidden">
            {filtered.map((order) => {
              const meta = ORDER_STATUS_META[order.status];
              return (
                <Card
                  key={order.id}
                  onClick={() => setSelectedOrder(order)}
                  className="cursor-pointer p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold tabular-nums text-foreground">
                      {order.orderNumber}
                    </span>
                    <Badge variant={meta.variant}>{meta.label}</Badge>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-foreground">
                    {order.customerName}
                  </p>
                  <p className="text-xs text-muted">
                    {order.city} · {order.paymentMethod} · {formatDate(order.createdAt)}
                  </p>
                  <div className="mt-3 flex items-center justify-between border-t border-border pt-2.5">
                    <span className="text-xs text-muted">Jami summa</span>
                    <span className="text-sm font-semibold tabular-nums text-foreground">
                      {formatUZS(order.total)}
                    </span>
                  </div>
                </Card>
              );
            })}
          </div>
        </>
      )}

      <OrderDetailSheet
        order={selectedOrder}
        open={!!selectedOrder}
        onOpenChange={(open) => !open && setSelectedOrder(null)}
        onStatusChange={handleStatusChange}
      />
    </div>
  );
}
