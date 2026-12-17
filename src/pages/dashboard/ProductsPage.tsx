import React, { useMemo, useState } from 'react';
import { Edit2, Package, Plus, Search, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Dialog } from '@/components/ui/Dialog';
import { EmptyState } from '@/components/ui/EmptyState';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table';
import { ProductVisual } from '@/components/shared/ProductVisual';
import { ProductSheet } from '@/components/dashboard/ProductSheet';
import { useApp } from '@/context/AppContext';
import { useToast } from '@/components/ui/Toast';
import { formatUZS } from '@/lib/utils';
import type { Product } from '@/types';

export function ProductsPage() {
  const { activeStoreProducts, deleteProduct, updateProduct } = useApp();
  const { toast } = useToast();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState<'newest' | 'price_asc' | 'price_desc' | 'stock'>('newest');
  const [sheetOpen, setSheetOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);

  const categories = useMemo(() => {
    const set = new Set(activeStoreProducts.map((p) => p.category));
    return ['all', ...Array.from(set)];
  }, [activeStoreProducts]);

  const filtered = useMemo(() => {
    let list = activeStoreProducts.filter((p) => {
      const matchSearch =
        !search.trim() ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase());
      const matchCat = categoryFilter === 'all' || p.category === categoryFilter;
      return matchSearch && matchCat;
    });

    list = [...list].sort((a, b) => {
      if (sortBy === 'price_asc') return a.price - b.price;
      if (sortBy === 'price_desc') return b.price - a.price;
      if (sortBy === 'stock') return a.stock - b.stock;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

    return list;
  }, [activeStoreProducts, search, categoryFilter, sortBy]);

  const stockBadge = (stock: number) => {
    if (stock <= 0) return <Badge variant="danger">Tugagan</Badge>;
    if (stock <= 5) return <Badge variant="warning">Kam qoldi ({stock})</Badge>;
    return <Badge variant="accent">Mavjud ({stock})</Badge>;
  };

  const openAdd = () => {
    setEditingProduct(null);
    setSheetOpen(true);
  };

  const openEdit = (product: Product) => {
    setEditingProduct(product);
    setSheetOpen(true);
  };

  const confirmDelete = () => {
    if (!deletingProduct) return;
    deleteProduct(deletingProduct.id);
    toast({
      title: 'Mahsulot oʻchirildi',
      description: deletingProduct.name,
    });
    setDeletingProduct(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-[-0.02em] text-foreground">
            Mahsulotlar
          </h1>
          <p className="mt-1 text-sm text-muted">
            Jami {activeStoreProducts.length} ta mahsulot — barcha oʻzgarishlar vitrinada darhol
            koʻrinadi.
          </p>
        </div>
        <Button onClick={openAdd}>
          <Plus className="h-4 w-4" />
          Mahsulot qoʻshish
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Mahsulot nomi boʻyicha qidirish..."
            className="pl-10"
          />
        </div>
        <div className="w-full sm:w-48">
          <Select
            aria-label="Kategoriya boʻyicha filtr"
            value={categoryFilter}
            onValueChange={setCategoryFilter}
            options={categories.map((c) => ({
              value: c,
              label: c === 'all' ? 'Barcha kategoriyalar' : c,
            }))}
          />
        </div>
        <div className="w-full sm:w-48">
          <Select
            aria-label="Saralash"
            value={sortBy}
            onValueChange={(v) => setSortBy(v as typeof sortBy)}
            options={[
              { value: 'newest', label: 'Eng yangilari' },
              { value: 'price_asc', label: 'Arzondan qimmatga' },
              { value: 'price_desc', label: 'Qimmatdan arzonga' },
              { value: 'stock', label: 'Ombordagi soni' },
            ]}
          />
        </div>
      </div>

      {/* Empty State */}
      {activeStoreProducts.length === 0 ? (
        <EmptyState
          icon={<Package className="h-6 w-6" strokeWidth={1.5} />}
          title="Hozircha mahsulotlar yoʻq"
          description="Birinchi mahsulotingizni qoʻshing va AI yordamida jozibali taʼrif yozing."
          action={
            <Button onClick={openAdd}>
              <Plus className="h-4 w-4" />
              Birinchi mahsulotni qoʻshing
            </Button>
          }
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Search className="h-6 w-6" strokeWidth={1.5} />}
          title="Mos mahsulot topilmadi"
          description="Qidiruv soʻzini yoki tanlangan kategoriyani oʻzgartirib koʻring."
          action={
            <Button
              variant="outline"
              onClick={() => {
                setSearch('');
                setCategoryFilter('all');
              }}
            >
              Filtrlarni tozalash
            </Button>
          }
        />
      ) : (
        <>
          {/* Desktop Table */}
          <Card className="hidden overflow-hidden md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Mahsulot</TableHead>
                  <TableHead>Kategoriya</TableHead>
                  <TableHead>Narx</TableHead>
                  <TableHead>Ombor</TableHead>
                  <TableHead>Holat</TableHead>
                  <TableHead className="text-right">Amallar</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="h-11 w-11 shrink-0 overflow-hidden rounded-[10px] border border-border bg-background">
                          <ProductVisual src={p.image} alt={p.name} />
                        </div>
                        <div className="min-w-0 max-w-xs">
                          <p className="truncate font-medium text-foreground">{p.name}</p>
                          <p className="truncate text-xs text-muted">{p.description}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="neutral">{p.category}</Badge>
                    </TableCell>
                    <TableCell className="tabular-nums">
                      <span className="font-semibold text-foreground">{formatUZS(p.price)}</span>
                      {p.oldPrice && (
                        <span className="ml-2 text-xs text-muted line-through">
                          {formatUZS(p.oldPrice)}
                        </span>
                      )}
                    </TableCell>
                    <TableCell>{stockBadge(p.stock)}</TableCell>
                    <TableCell>
                      <button
                        type="button"
                        onClick={() => {
                          updateProduct(p.id, { active: !p.active });
                          toast({
                            title: p.active ? 'Mahsulot yashirildi' : 'Mahsulot faollashtirildi',
                            variant: 'info',
                          });
                        }}
                        className="text-xs font-medium"
                      >
                        {p.active ? (
                          <Badge variant="primary">Faol</Badge>
                        ) : (
                          <Badge variant="default">Nofaol</Badge>
                        )}
                      </button>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="inline-flex items-center gap-1">
                        <Button
                          size="icon"
                          variant="ghost"
                          aria-label="Tahrirlash"
                          onClick={() => openEdit(p)}
                        >
                          <Edit2 className="h-4 w-4 text-muted" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          aria-label="Oʻchirish"
                          onClick={() => setDeletingProduct(p)}
                        >
                          <Trash2 className="h-4 w-4 text-danger" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>

          {/* Mobile Card List */}
          <div className="space-y-3 md:hidden">
            {filtered.map((p) => (
              <Card key={p.id} className="p-4">
                <div className="flex gap-3">
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-[10px] border border-border bg-background">
                    <ProductVisual src={p.image} alt={p.name} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="truncate text-sm font-semibold text-foreground">{p.name}</h3>
                      {stockBadge(p.stock)}
                    </div>
                    <p className="mt-0.5 text-xs text-muted">{p.category}</p>
                    <p className="mt-1.5 text-sm font-semibold tabular-nums text-foreground">
                      {formatUZS(p.price)}
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-end gap-2 border-t border-border pt-3">
                  <Button size="sm" variant="outline" onClick={() => openEdit(p)}>
                    <Edit2 className="h-3.5 w-3.5" />
                    Tahrirlash
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setDeletingProduct(p)}
                    className="text-danger hover:bg-[#FEECEC]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Oʻchirish
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </>
      )}

      <ProductSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        editingProduct={editingProduct}
      />

      <Dialog
        open={!!deletingProduct}
        onOpenChange={(open) => !open && setDeletingProduct(null)}
        title="Mahsulotni oʻchirish"
        description={`"${deletingProduct?.name}" mahsulotini oʻchirishni tasdiqlaysizmi? Bu amalni ortga qaytarib boʻlmaydi.`}
      >
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={() => setDeletingProduct(null)}>
            Bekor qilish
          </Button>
          <Button variant="danger" onClick={confirmDelete}>
            Ha, oʻchirish
          </Button>
        </div>
      </Dialog>
    </div>
  );
}
