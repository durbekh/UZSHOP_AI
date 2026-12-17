import React, { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bell,
  ChevronDown,
  Crown,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Plus,
  Search,
  Settings,
  ShoppingBag,
  Sparkles,
  Store as StoreIcon,
  X,
} from 'lucide-react';
import { Logo } from '@/components/shared/Logo';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Dropdown, DropdownItem } from '@/components/ui/Dropdown';
import { AIAssistant } from '@/components/dashboard/AIAssistant';
import { useApp } from '@/context/AppContext';
import { cn } from '@/lib/utils';

export function DashboardLayout() {
  const {
    user,
    stores,
    activeStore,
    activeStoreProducts,
    activeStoreOrders,
    setActiveStore,
    logout,
    notifications,
    markNotificationsRead,
  } = useApp();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const newOrdersCount = activeStoreOrders.filter((o) => o.status === 'yangi').length;
  const unreadNotifications = notifications.filter((n) => !n.read).length;

  const navItems = [
    { to: '/dashboard', label: 'Umumiy koʻrinish', icon: LayoutDashboard, end: true },
    { to: '/dashboard/mahsulotlar', label: 'Mahsulotlar', icon: Package },
    {
      to: '/dashboard/buyurtmalar',
      label: 'Buyurtmalar',
      icon: ShoppingBag,
      count: newOrdersCount > 0 ? newOrdersCount : undefined,
    },
    { to: '/dashboard/dokonim', label: 'Mening doʻkonim', icon: StoreIcon },
    { to: '/dashboard/ai-builder', label: 'AI Store Builder', icon: Sparkles, isAi: true },
    { to: '/dashboard/sozlamalar', label: 'Sozlamalar', icon: Settings },
  ];

  const filteredSearchProducts = searchQuery.trim()
    ? activeStoreProducts
        .filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
        .slice(0, 3)
    : [];
  const filteredSearchOrders = searchQuery.trim()
    ? activeStoreOrders
        .filter(
          (o) =>
            o.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
            o.customerName.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 3)
    : [];

  const handleLogout = () => {
    logout();
    navigate('/kirish');
  };

  const sidebarContent = (onClose?: () => void) => (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between border-b border-border px-5">
        <Link to="/" onClick={onClose}>
          <Logo />
        </Link>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Menyuni yopish"
            className="rounded-lg p-1.5 text-muted hover:bg-[#F4F3EE] lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Store Switcher */}
      <div className="px-4 pt-4">
        <Dropdown
          align="left"
          className="w-60"
          trigger={
            <button
              type="button"
              className="flex w-full items-center justify-between rounded-[12px] border border-border bg-background px-3 py-2.5 text-left transition-colors hover:border-[#D5D2CA]"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] text-xs font-semibold text-white"
                  style={{ backgroundColor: activeStore?.colors.primary ?? '#5B3DF5' }}
                >
                  {(activeStore?.name ?? 'U').charAt(0).toUpperCase()}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-foreground">
                    {activeStore?.name ?? 'Doʻkon tanlang'}
                  </p>
                  <p className="truncate text-[11px] text-muted">
                    {activeStore?.category ?? 'Kiyim'}
                  </p>
                </div>
              </div>
              <ChevronDown className="h-4 w-4 shrink-0 text-muted" />
            </button>
          }
        >
          {(close) => (
            <div className="space-y-1">
              <p className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted">
                Doʻkonlaringiz ({stores.length})
              </p>
              {stores.map((s) => (
                <DropdownItem
                  key={s.id}
                  onClick={() => {
                    setActiveStore(s.id);
                    close();
                  }}
                  className={cn(s.id === activeStore?.id && 'bg-primary-soft text-primary')}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: s.colors.primary }}
                  />
                  <span className="truncate">{s.name}</span>
                </DropdownItem>
              ))}
              <div className="my-1 border-t border-border" />
              <DropdownItem
                onClick={() => {
                  close();
                  onClose?.();
                  navigate('/dashboard/ai-builder');
                }}
                className="text-primary"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>AI bilan yangi doʻkon</span>
              </DropdownItem>
            </div>
          )}
        </Dropdown>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4" aria-label="Boshqaruv menyusi">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  'group flex items-center justify-between rounded-[11px] px-3 py-2.5 text-[13px] font-medium transition-all duration-150',
                  isActive
                    ? 'bg-primary-soft text-primary'
                    : 'text-muted hover:bg-[#F3F1EB] hover:text-foreground'
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span className="flex items-center gap-2.5">
                    <Icon
                      className={cn(
                        'h-4 w-4 transition-colors',
                        isActive ? 'text-primary' : 'text-muted group-hover:text-foreground'
                      )}
                      strokeWidth={1.6}
                    />
                    <span>{item.label}</span>
                  </span>
                  {item.isAi && (
                    <span className="ai-gradient rounded-full px-2 py-0.5 text-[10px] font-semibold text-white">
                      AI
                    </span>
                  )}
                  {typeof item.count === 'number' && (
                    <span className="rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-white">
                      {item.count}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Upgrade Card */}
      <div className="px-4 pb-3">
        <div className="relative overflow-hidden rounded-[14px] border border-border bg-background p-3.5">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-soft text-primary">
              <Crown className="h-3.5 w-3.5" />
            </span>
            <div>
              <p className="text-xs font-semibold text-foreground">
                Tarif: {user?.plan === 'pro' ? 'Pro' : user?.plan === 'biznes' ? 'Biznes' : 'Bepul'}
              </p>
              <p className="text-[11px] text-muted">Shaxsiy .uz domen ulang</p>
            </div>
          </div>
          <Link to="/dashboard/sozlamalar" onClick={onClose} className="mt-3 block">
            <Button size="sm" variant="outline" className="w-full text-xs">
              Tarifni boshqarish
            </Button>
          </Link>
        </div>
      </div>

      {/* User Menu */}
      <div className="border-t border-border p-3">
        <div className="flex items-center justify-between gap-2 rounded-[12px] px-2 py-1.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground text-xs font-semibold text-white">
              {(user?.name ?? 'D').slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-foreground">
                {user?.name ?? 'Tadbirkor'}
              </p>
              <p className="truncate text-[11px] text-muted">{user?.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            title="Chiqish"
            aria-label="Hisobdan chiqish"
            className="rounded-lg p-1.5 text-muted hover:bg-[#FEECEC] hover:text-danger transition-colors"
          >
            <LogOut className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-border bg-surface lg:block">
        {sidebarContent()}
      </aside>

      {/* Mobile Sidebar Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#0B0B12]/40 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-y-0 left-0 z-10 w-72 border-r border-border bg-surface shadow-elevated"
            >
              {sidebarContent(() => setMobileOpen(false))}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Shell */}
      <div className="flex min-h-screen flex-col pb-16 lg:pl-64 lg:pb-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-3 border-b border-border bg-background/85 px-4 backdrop-blur-md sm:px-6">
          <div className="flex flex-1 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Menyuni ochish"
              className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-border bg-surface lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>

            {/* Quick Global Search */}
            <div className="relative w-full max-w-sm">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                strokeWidth={1.6}
              />
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Mahsulot yoki #UZ-buyurtma qidirish..."
                className="h-9 w-full rounded-[10px] border border-border bg-surface pl-9 pr-3 text-xs text-foreground placeholder:text-muted/70 focus:border-primary focus:outline-none"
              />
              {searchFocused &&
                searchQuery.trim() &&
                (filteredSearchProducts.length > 0 || filteredSearchOrders.length > 0) && (
                  <div className="absolute left-0 right-0 top-11 z-40 rounded-[14px] border border-border bg-surface p-2 shadow-elevated">
                    {filteredSearchProducts.length > 0 && (
                      <div className="mb-1">
                        <p className="px-2 py-1 text-[10px] font-semibold uppercase text-muted">
                          Mahsulotlar
                        </p>
                        {filteredSearchProducts.map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onMouseDown={() => {
                              setSearchQuery('');
                              navigate('/dashboard/mahsulotlar');
                            }}
                            className="flex w-full items-center justify-between rounded-[8px] px-2.5 py-1.5 text-left text-xs hover:bg-[#F5F4EF]"
                          >
                            <span className="truncate font-medium">{p.name}</span>
                            <span className="text-muted">{p.category}</span>
                          </button>
                        ))}
                      </div>
                    )}
                    {filteredSearchOrders.length > 0 && (
                      <div>
                        <p className="px-2 py-1 text-[10px] font-semibold uppercase text-muted">
                          Buyurtmalar
                        </p>
                        {filteredSearchOrders.map((o) => (
                          <button
                            key={o.id}
                            type="button"
                            onMouseDown={() => {
                              setSearchQuery('');
                              navigate('/dashboard/buyurtmalar');
                            }}
                            className="flex w-full items-center justify-between rounded-[8px] px-2.5 py-1.5 text-left text-xs hover:bg-[#F5F4EF]"
                          >
                            <span className="font-medium tabular-nums">{o.orderNumber}</span>
                            <span className="truncate text-muted">{o.customerName}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Notifications */}
            <Dropdown
              align="right"
              className="w-80"
              trigger={
                <button
                  type="button"
                  aria-label="Bildirishnomalar"
                  className="relative flex h-9 w-9 items-center justify-center rounded-[10px] border border-border bg-surface text-foreground hover:bg-[#F5F4EF] transition-colors"
                >
                  <Bell className="h-4 w-4" strokeWidth={1.6} />
                  {unreadNotifications > 0 && (
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-danger" />
                  )}
                </button>
              }
            >
              {(close) => (
                <div className="p-2">
                  <div className="mb-2 flex items-center justify-between px-1">
                    <span className="text-xs font-semibold text-foreground">
                      Bildirishnomalar
                    </span>
                    {unreadNotifications > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          markNotificationsRead();
                          close();
                        }}
                        className="text-[11px] font-medium text-primary hover:underline"
                      >
                        Oʻqildi deb belgilash
                      </button>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    {notifications.slice(0, 4).map((n) => (
                      <div
                        key={n.id}
                        className={cn(
                          'rounded-[10px] p-2.5 text-xs',
                          n.read ? 'bg-background text-muted' : 'bg-primary-soft/60 text-foreground'
                        )}
                      >
                        <p className="font-medium leading-snug">{n.title}</p>
                        <p className="mt-1 text-[10px] text-muted">{n.time}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Dropdown>

            {activeStore && (
              <Link to={`/store/${activeStore.slug}`}>
                <Button size="sm" variant="outline" className="gap-1.5">
                  <span className="hidden sm:inline">Doʻkonni koʻrish</span>
                  <span className="sm:hidden">Doʻkon</span>
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.6} />
                </Button>
              </Link>
            )}
          </div>
        </header>

        {/* New User Onboarding Banner */}
        {user?.isNewUser && (
          <div className="border-b border-[#DED8FF] bg-primary-soft/60 px-4 py-3 sm:px-6">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Badge variant="ai">Yangi boshlovchi</Badge>
                <p className="text-xs font-medium text-foreground sm:text-sm">
                  Birinchi doʻkoningizni AI bilan yarating — atigi 4 ta qadam va bir necha soniya!
                </p>
              </div>
              <Link to="/dashboard/ai-builder">
                <Button size="sm" variant="ai">
                  <Sparkles className="h-3.5 w-3.5" />
                  AI Builderʼni ochish
                </Button>
              </Link>
            </div>
          </div>
        )}

        {/* Main View */}
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
          <Outlet />
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <nav
        aria-label="Mobil navigatsiya"
        className="fixed bottom-0 left-0 right-0 z-30 flex items-center justify-around border-t border-border bg-surface/95 px-2 py-1.5 backdrop-blur-md lg:hidden"
      >
        {[
          { to: '/dashboard', label: 'Asosiy', icon: LayoutDashboard, end: true },
          { to: '/dashboard/mahsulotlar', label: 'Mahsulot', icon: Package },
          { to: '/dashboard/ai-builder', label: 'AI Builder', icon: Sparkles },
          { to: '/dashboard/buyurtmalar', label: 'Buyurtma', icon: ShoppingBag },
          { to: '/dashboard/dokonim', label: 'Doʻkonim', icon: StoreIcon },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'flex flex-col items-center gap-0.5 rounded-lg px-2.5 py-1 text-[10px] font-medium transition-colors',
                  isActive ? 'text-primary' : 'text-muted'
                )
              }
            >
              <Icon className="h-4 w-4" strokeWidth={1.7} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <AIAssistant />
    </div>
  );
}
