import React, { createContext, useContext, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { CATEGORY_PRESETS, DEMO_PRODUCTS, DEMO_STORE } from '@/data/seed';
import { useApp } from '@/context/AppContext';
import type { Product, Store, StoreCategory } from '@/types';

interface StorefrontContextValue {
  store: Store;
  products: Product[];
  slug: string;
  isTemplatePreview: boolean;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
}

const StorefrontContext = createContext<StorefrontContextValue | null>(null);

export function StorefrontProvider({ children }: { children: React.ReactNode }) {
  const { slug = DEMO_STORE.slug } = useParams<{ slug: string }>();
  const { getStoreBySlug, getProductsByStoreId } = useApp();
  const [cartOpen, setCartOpen] = useState(false);

  const resolved = useMemo(() => {
    if (slug.startsWith('preview-')) {
      const rawCat = decodeURIComponent(slug.replace('preview-', '')) as StoreCategory;
      const preset = CATEGORY_PRESETS[rawCat] ?? CATEGORY_PRESETS.Kiyim;
      const store: Store = {
        ...DEMO_STORE,
        id: `preview_${rawCat}`,
        name: preset.sampleName,
        slug,
        category: preset.category,
        style: preset.defaultStyle,
        colors: preset.defaultColors,
        logoText: preset.sampleName.toUpperCase(),
        heroHeadline: preset.heroHeadline,
        heroSubheadline: preset.heroSubheadline,
        aboutTitle: preset.aboutTitle,
        aboutText: preset.aboutText,
      };
      const products: Product[] = preset.products.map((p, idx) => ({
        ...p,
        id: `prev_${rawCat}_${idx}`,
        storeId: store.id,
        createdAt: new Date().toISOString(),
      }));
      return { store, products, isTemplatePreview: true };
    }

    const foundStore = getStoreBySlug(slug);
    if (foundStore) {
      const storeProducts = getProductsByStoreId(foundStore.id).filter((p) => p.active);
      return { store: foundStore, products: storeProducts, isTemplatePreview: false };
    }

    return { store: DEMO_STORE, products: DEMO_PRODUCTS, isTemplatePreview: false };
  }, [slug, getStoreBySlug, getProductsByStoreId]);

  return (
    <StorefrontContext.Provider
      value={{
        store: resolved.store,
        products: resolved.products,
        slug,
        isTemplatePreview: resolved.isTemplatePreview,
        cartOpen,
        setCartOpen,
      }}
    >
      {children}
    </StorefrontContext.Provider>
  );
}

export function useStorefront() {
  const ctx = useContext(StorefrontContext);
  if (!ctx) throw new Error('useStorefront must be used within StorefrontProvider');
  return ctx;
}
