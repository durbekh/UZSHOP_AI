import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  DEMO_ORDERS,
  DEMO_PRODUCTS,
  DEMO_STORE,
  DEMO_USER,
} from '@/data/seed';
import { generateId, generateOrderNumber } from '@/lib/utils';
import type {
  CartItem,
  DeliveryMethod,
  Order,
  OrderStatus,
  PaymentMethod,
  Product,
  Store,
  User,
} from '@/types';

const STORAGE_KEY = 'uzshop_ai_demo_state_v1';

export interface NotificationItem {
  id: string;
  title: string;
  time: string;
  read: boolean;
}

interface PersistedState {
  user: User | null;
  stores: Store[];
  activeStoreId: string | null;
  products: Product[];
  orders: Order[];
  carts: Record<string, CartItem[]>;
  notifications: NotificationItem[];
}

function getInitialSeedState(): PersistedState {
  return {
    user: null,
    stores: [DEMO_STORE],
    activeStoreId: DEMO_STORE.id,
    products: DEMO_PRODUCTS,
    orders: DEMO_ORDERS,
    carts: {},
    notifications: [
      {
        id: 'ntf_1',
        title: 'Yangi buyurtma #UZ-1042 qabul qilindi',
        time: '12 daqiqa oldin',
        read: false,
      },
      {
        id: 'ntf_2',
        title: 'Qoʻlda boʻyalgan shoyi roʻmol omborda kam qoldi (4 dona)',
        time: '2 soat oldin',
        read: false,
      },
      {
        id: 'ntf_3',
        title: 'AI tavsiyasi: Samarqand mijozlari uchun aksiya yarating',
        time: 'Kecha',
        read: true,
      },
    ],
  };
}

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getInitialSeedState();
    const parsed = JSON.parse(raw) as PersistedState;
    return {
      ...getInitialSeedState(),
      ...parsed,
    };
  } catch {
    return getInitialSeedState();
  }
}

interface AppContextValue {
  user: User | null;
  stores: Store[];
  activeStore: Store | null;
  activeStoreProducts: Product[];
  activeStoreOrders: Order[];
  products: Product[];
  orders: Order[];
  notifications: NotificationItem[];
  login: (email: string, password: string) => { ok: boolean; error?: string };
  register: (name: string, email: string, password: string) => { ok: boolean; error?: string };
  loginDemo: () => void;
  logout: () => void;
  setActiveStore: (storeId: string) => void;
  addGeneratedStore: (store: Store, newProducts: Product[]) => void;
  updateStore: (storeId: string, patch: Partial<Store>) => void;
  getStoreBySlug: (slug: string) => Store | undefined;
  getProductsByStoreId: (storeId: string) => Product[];
  addProduct: (product: Omit<Product, 'id' | 'createdAt'>) => Product;
  updateProduct: (productId: string, patch: Partial<Product>) => void;
  deleteProduct: (productId: string) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  placeOrder: (input: {
    storeId: string;
    customerName: string;
    customerPhone: string;
    city: string;
    address: string;
    deliveryMethod: DeliveryMethod;
    paymentMethod: PaymentMethod;
    items: { product: Product; quantity: number }[];
    note?: string;
  }) => Order;
  getCart: (slug: string) => CartItem[];
  addToCart: (slug: string, productId: string, quantity?: number) => void;
  updateCartQty: (slug: string, productId: string, quantity: number) => void;
  removeFromCart: (slug: string, productId: string) => void;
  clearCart: (slug: string) => void;
  markNotificationsRead: () => void;
  updateProfile: (patch: Partial<User>) => void;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(() => loadState());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors in demo
    }
  }, [state]);

  const activeStore =
    state.stores.find((s) => s.id === state.activeStoreId) ?? state.stores[0] ?? null;

  const activeStoreProducts = activeStore
    ? state.products.filter((p) => p.storeId === activeStore.id)
    : [];

  const activeStoreOrders = activeStore
    ? state.orders
        .filter((o) => o.storeId === activeStore.id)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    : [];

  const login = useCallback((email: string, _password: string) => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail) return { ok: false, error: 'Email manzilingizni kiriting' };
    setState((prev) => {
      if (cleanEmail === DEMO_USER.email.toLowerCase()) {
        return {
          ...prev,
          user: DEMO_USER,
          stores: prev.stores.length ? prev.stores : [DEMO_STORE],
          activeStoreId: prev.activeStoreId ?? DEMO_STORE.id,
        };
      }
      const existingName = cleanEmail.split('@')[0].replace(/[._]/g, ' ');
      const capitalized = existingName.charAt(0).toUpperCase() + existingName.slice(1);
      return {
        ...prev,
        user: {
          id: generateId('usr'),
          name: capitalized || 'Tadbirkor',
          email: cleanEmail,
          plan: 'bepul',
          isNewUser: prev.stores.length === 0,
          createdAt: new Date().toISOString(),
        },
      };
    });
    return { ok: true };
  }, []);

  const register = useCallback((name: string, email: string, _password: string) => {
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const newUser: User = {
      id: generateId('usr'),
      name: cleanName,
      email: cleanEmail,
      plan: 'bepul',
      isNewUser: true,
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      user: newUser,
    }));
    return { ok: true };
  }, []);

  const loginDemo = useCallback(() => {
    setState((prev) => {
      const hasDemoStore = prev.stores.some((s) => s.id === DEMO_STORE.id);
      return {
        ...prev,
        user: DEMO_USER,
        stores: hasDemoStore ? prev.stores : [DEMO_STORE, ...prev.stores],
        activeStoreId: DEMO_STORE.id,
        products: prev.products.length ? prev.products : DEMO_PRODUCTS,
        orders: prev.orders.length ? prev.orders : DEMO_ORDERS,
      };
    });
  }, []);

  const logout = useCallback(() => {
    setState((prev) => ({ ...prev, user: null }));
  }, []);

  const setActiveStore = useCallback((storeId: string) => {
    setState((prev) => ({ ...prev, activeStoreId: storeId }));
  }, []);

  const addGeneratedStore = useCallback((store: Store, newProducts: Product[]) => {
    setState((prev) => {
      const uniqueSlug = prev.stores.some((s) => s.slug === store.slug)
        ? `${store.slug}-${Math.floor(10 + Math.random() * 89)}`
        : store.slug;
      const finalStore = { ...store, slug: uniqueSlug };
      return {
        ...prev,
        user: prev.user ? { ...prev.user, isNewUser: false } : prev.user,
        stores: [finalStore, ...prev.stores],
        activeStoreId: finalStore.id,
        products: [...newProducts, ...prev.products],
        notifications: [
          {
            id: generateId('ntf'),
            title: `AI "${finalStore.name}" doʻkonini muvaffaqiyatli yaratdi`,
            time: 'Hozirgina',
            read: false,
          },
          ...prev.notifications,
        ],
      };
    });
  }, []);

  const updateStore = useCallback((storeId: string, patch: Partial<Store>) => {
    setState((prev) => ({
      ...prev,
      stores: prev.stores.map((s) => (s.id === storeId ? { ...s, ...patch } : s)),
    }));
  }, []);

  const getStoreBySlug = useCallback(
    (slug: string) => state.stores.find((s) => s.slug === slug),
    [state.stores]
  );

  const getProductsByStoreId = useCallback(
    (storeId: string) => state.products.filter((p) => p.storeId === storeId),
    [state.products]
  );

  const addProduct = useCallback((product: Omit<Product, 'id' | 'createdAt'>): Product => {
    const created: Product = {
      ...product,
      id: generateId('prd'),
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      products: [created, ...prev.products],
    }));
    return created;
  }, []);

  const updateProduct = useCallback((productId: string, patch: Partial<Product>) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.map((p) => (p.id === productId ? { ...p, ...patch } : p)),
    }));
  }, []);

  const deleteProduct = useCallback((productId: string) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== productId),
    }));
  }, []);

  const updateOrderStatus = useCallback((orderId: string, status: OrderStatus) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
    }));
  }, []);

  const placeOrder = useCallback(
    (input: {
      storeId: string;
      customerName: string;
      customerPhone: string;
      city: string;
      address: string;
      deliveryMethod: DeliveryMethod;
      paymentMethod: PaymentMethod;
      items: { product: Product; quantity: number }[];
      note?: string;
    }): Order => {
      const subtotal = input.items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      );
      const deliveryFee =
        input.deliveryMethod === 'Olib ketish'
          ? 0
          : input.city === 'Toshkent'
          ? 25000
          : 35000;

      const order: Order = {
        id: generateId('ord'),
        orderNumber: generateOrderNumber(),
        storeId: input.storeId,
        customerName: input.customerName,
        customerPhone: input.customerPhone,
        city: input.city,
        address: input.address,
        deliveryMethod: input.deliveryMethod,
        paymentMethod: input.paymentMethod,
        items: input.items.map(({ product, quantity }) => ({
          productId: product.id,
          productName: product.name,
          productImage: product.image,
          price: product.price,
          quantity,
        })),
        subtotal,
        deliveryFee,
        total: subtotal + deliveryFee,
        status: 'yangi',
        createdAt: new Date().toISOString(),
        note: input.note,
      };

      setState((prev) => ({
        ...prev,
        orders: [order, ...prev.orders],
        products: prev.products.map((p) => {
          const ordered = input.items.find((it) => it.product.id === p.id);
          if (!ordered) return p;
          return { ...p, stock: Math.max(0, p.stock - ordered.quantity) };
        }),
        notifications: [
          {
            id: generateId('ntf'),
            title: `Yangi buyurtma ${order.orderNumber} (${order.customerName})`,
            time: 'Hozirgina',
            read: false,
          },
          ...prev.notifications,
        ],
      }));

      return order;
    },
    []
  );

  const getCart = useCallback(
    (slug: string) => state.carts[slug] ?? [],
    [state.carts]
  );

  const addToCart = useCallback((slug: string, productId: string, quantity = 1) => {
    setState((prev) => {
      const current = prev.carts[slug] ?? [];
      const existing = current.find((c) => c.productId === productId);
      const updated = existing
        ? current.map((c) =>
            c.productId === productId ? { ...c, quantity: c.quantity + quantity } : c
          )
        : [...current, { productId, quantity }];
      return {
        ...prev,
        carts: { ...prev.carts, [slug]: updated },
      };
    });
  }, []);

  const updateCartQty = useCallback((slug: string, productId: string, quantity: number) => {
    setState((prev) => {
      const current = prev.carts[slug] ?? [];
      const updated =
        quantity <= 0
          ? current.filter((c) => c.productId !== productId)
          : current.map((c) => (c.productId === productId ? { ...c, quantity } : c));
      return {
        ...prev,
        carts: { ...prev.carts, [slug]: updated },
      };
    });
  }, []);

  const removeFromCart = useCallback((slug: string, productId: string) => {
    setState((prev) => ({
      ...prev,
      carts: {
        ...prev.carts,
        [slug]: (prev.carts[slug] ?? []).filter((c) => c.productId !== productId),
      },
    }));
  }, []);

  const clearCart = useCallback((slug: string) => {
    setState((prev) => ({
      ...prev,
      carts: { ...prev.carts, [slug]: [] },
    }));
  }, []);

  const markNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, []);

  const updateProfile = useCallback((patch: Partial<User>) => {
    setState((prev) => ({
      ...prev,
      user: prev.user ? { ...prev.user, ...patch } : prev.user,
    }));
  }, []);

  const resetDemoData = useCallback(() => {
    const fresh = getInitialSeedState();
    setState({
      ...fresh,
      user: DEMO_USER,
    });
  }, []);

  return (
    <AppContext.Provider
      value={{
        user: state.user,
        stores: state.stores,
        activeStore,
        activeStoreProducts,
        activeStoreOrders,
        products: state.products,
        orders: state.orders,
        notifications: state.notifications,
        login,
        register,
        loginDemo,
        logout,
        setActiveStore,
        addGeneratedStore,
        updateStore,
        getStoreBySlug,
        getProductsByStoreId,
        addProduct,
        updateProduct,
        deleteProduct,
        updateOrderStatus,
        placeOrder,
        getCart,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        markNotificationsRead,
        updateProfile,
        resetDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
