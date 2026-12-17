import React, { useEffect, useState } from 'react';
import { Sparkles, Upload } from 'lucide-react';
import { Sheet } from '@/components/ui/Sheet';
import { Button } from '@/components/ui/Button';
import { Input, Label, Textarea } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Switch } from '@/components/ui/Switch';
import { ProductVisual } from '@/components/shared/ProductVisual';
import { SAMPLE_PRODUCT_SPECS } from '@/data/visuals';
import { aiProvider } from '@/services/ai';
import { useApp } from '@/context/AppContext';
import { useToast } from '@/components/ui/Toast';
import { cn } from '@/lib/utils';
import type { Product } from '@/types';

const PRODUCT_CATEGORIES = [
  'Liboslar',
  'Ustki kiyim',
  'Koʻylaklar',
  'Poyabzal',
  'Aksessuarlar',
  'Audio',
  'Gadjetlar',
  'Noutbuklar',
  'Yuz parvarishi',
  'Kremlar',
  'Parfyumeriya',
  'Asal',
  'Quruq mevalar',
  'Choylar',
  'Shirinliklar',
  'Kulolchilik',
  'Toʻqimachilik',
  'Dekor',
  'Yoritish',
  'Tekstil',
  'Oshxona',
  'Boshqa',
];

interface ProductSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editingProduct: Product | null;
}

export function ProductSheet({ open, onOpenChange, editingProduct }: ProductSheetProps) {
  const { activeStore, addProduct, updateProduct } = useApp();
  const { toast } = useToast();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [oldPrice, setOldPrice] = useState('');
  const [category, setCategory] = useState('Liboslar');
  const [stock, setStock] = useState('10');
  const [image, setImage] = useState('silk-dress');
  const [active, setActive] = useState(true);
  const [generatingDesc, setGeneratingDesc] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; price?: string }>({});

  useEffect(() => {
    if (editingProduct) {
      setName(editingProduct.name);
      setDescription(editingProduct.description);
      setPrice(String(editingProduct.price));
      setOldPrice(editingProduct.oldPrice ? String(editingProduct.oldPrice) : '');
      setCategory(editingProduct.category);
      setStock(String(editingProduct.stock));
      setImage(editingProduct.image);
      setActive(editingProduct.active);
    } else {
      setName('');
      setDescription('');
      setPrice('');
      setOldPrice('');
      setCategory('Liboslar');
      setStock('12');
      setImage('silk-dress');
      setActive(true);
    }
    setErrors({});
  }, [editingProduct, open]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleGenerateDescription = async () => {
    if (!name.trim()) {
      setErrors((prev) => ({ ...prev, name: 'Avval mahsulot nomini kiriting' }));
      return;
    }
    setGeneratingDesc(true);
    try {
      const text = await aiProvider.generateProductDescription({
        name,
        category,
        storeName: activeStore?.name,
      });
      setDescription(text);
      toast({ title: 'AI taʼrif tayyor!', variant: 'info' });
    } finally {
      setGeneratingDesc(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Number(price.replace(/\D/g, ''));
    const nextErrors: { name?: string; price?: string } = {};
    if (!name.trim()) nextErrors.name = 'Mahsulot nomini kiriting';
    if (!numericPrice || numericPrice <= 0) nextErrors.price = 'Toʻgʻri narx kiriting (UZS)';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || !activeStore) return;

    const numericOldPrice = Number(oldPrice.replace(/\D/g, ''));
    const numericStock = Math.max(0, parseInt(stock, 10) || 0);

    const payload = {
      storeId: activeStore.id,
      name: name.trim(),
      description:
        description.trim() ||
        `${name.trim()} — yuqori sifatli mahsulot. Oʻzbekiston boʻylab yetkazib beriladi.`,
      price: numericPrice,
      oldPrice: numericOldPrice > numericPrice ? numericOldPrice : undefined,
      category,
      image,
      gallery: [image],
      stock: numericStock,
      active,
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, payload);
      toast({ title: 'Mahsulot yangilandi', description: payload.name });
    } else {
      addProduct(payload);
      toast({ title: 'Yangi mahsulot qoʻshildi', description: payload.name });
    }
    onOpenChange(false);
  };

  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
      title={editingProduct ? 'Mahsulotni tahrirlash' : 'Yangi mahsulot qoʻshish'}
      description="Oʻzgarishlar doʻkon vitrinasida darhol aks etadi."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Image Upload & Sample Picker */}
        <div>
          <Label>Mahsulot rasmi</Label>
          <div className="flex items-center gap-4">
            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-[12px] border border-border bg-background">
              <ProductVisual src={image} alt={name || 'Mahsulot'} />
            </div>
            <div className="flex-1 space-y-2">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-[10px] border border-border bg-surface px-3 py-2 text-xs font-medium text-foreground hover:bg-[#F5F4EF] transition-colors">
                <Upload className="h-3.5 w-3.5" />
                <span>Rasm yuklash</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="sr-only"
                />
              </label>
              <p className="text-[11px] text-muted">Yoki tayyor namunadan tanlang:</p>
            </div>
          </div>

          <div className="mt-2.5 flex gap-2 overflow-x-auto pb-1">
            {SAMPLE_PRODUCT_SPECS.slice(0, 12).map((spec) => (
              <button
                key={spec.id}
                type="button"
                onClick={() => setImage(spec.id)}
                title={spec.label}
                className={cn(
                  'h-12 w-12 shrink-0 overflow-hidden rounded-[10px] border transition-all',
                  image === spec.id
                    ? 'border-primary ring-2 ring-primary/30'
                    : 'border-border opacity-80 hover:opacity-100'
                )}
              >
                <ProductVisual src={spec.id} alt={spec.label} />
              </button>
            ))}
          </div>
        </div>

        {/* Name */}
        <div>
          <Label htmlFor="prd-name">Mahsulot nomi</Label>
          <Input
            id="prd-name"
            placeholder="Masalan: Margʻilon xon-atlas koʻylak"
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={errors.name}
          />
          {errors.name && <p className="mt-1 text-xs text-danger">{errors.name}</p>}
        </div>

        {/* Description + AI button */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <Label htmlFor="prd-desc" className="mb-0">
              Taʼrif
            </Label>
            <Button
              type="button"
              size="sm"
              variant="ai"
              loading={generatingDesc}
              onClick={handleGenerateDescription}
              className="h-7 px-2.5 text-[11px]"
            >
              <Sparkles className="h-3 w-3" />
              AI bilan yozish
            </Button>
          </div>
          <Textarea
            id="prd-desc"
            placeholder="Mahsulot matosi, oʻlchami va afzalliklari haqida..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {/* Price & Old Price */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="prd-price">Narx (soʻm)</Label>
            <Input
              id="prd-price"
              inputMode="numeric"
              placeholder="450000"
              value={price}
              onChange={(e) => setPrice(e.target.value.replace(/\D/g, ''))}
              error={errors.price}
            />
            {errors.price && <p className="mt-1 text-xs text-danger">{errors.price}</p>}
          </div>
          <div>
            <Label htmlFor="prd-old-price">Eski narx (ixtiyoriy)</Label>
            <Input
              id="prd-old-price"
              inputMode="numeric"
              placeholder="550000"
              value={oldPrice}
              onChange={(e) => setOldPrice(e.target.value.replace(/\D/g, ''))}
            />
          </div>
        </div>

        {/* Category & Stock */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="prd-cat">Kategoriya</Label>
            <Select
              id="prd-cat"
              value={category}
              onValueChange={setCategory}
              options={PRODUCT_CATEGORIES.map((c) => ({ value: c, label: c }))}
            />
          </div>
          <div>
            <Label htmlFor="prd-stock">Ombordagi soni</Label>
            <Input
              id="prd-stock"
              type="number"
              min={0}
              value={stock}
              onChange={(e) => setStock(e.target.value)}
            />
          </div>
        </div>

        {/* Active toggle */}
        <div className="flex items-center justify-between rounded-[12px] border border-border bg-background px-4 py-3">
          <div>
            <p className="text-sm font-medium text-foreground">Doʻkonda koʻrsatish</p>
            <p className="text-xs text-muted">Nofaol mahsulotlar mijozlarga koʻrinmaydi</p>
          </div>
          <Switch checked={active} onCheckedChange={setActive} aria-label="Faol holati" />
        </div>

        <div className="flex justify-end gap-2.5 border-t border-border pt-4">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Bekor qilish
          </Button>
          <Button type="submit">
            {editingProduct ? 'Saqlash' : 'Mahsulotni qoʻshish'}
          </Button>
        </div>
      </form>
    </Sheet>
  );
}
