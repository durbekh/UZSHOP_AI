import React, { useState } from 'react';
import { Crown, RotateCcw, Save } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input, Label } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Switch } from '@/components/ui/Switch';
import { Dialog } from '@/components/ui/Dialog';
import { useApp } from '@/context/AppContext';
import { useToast } from '@/components/ui/Toast';

export function SettingsPage() {
  const { user, activeStore, updateProfile, updateStore, resetDemoData } = useApp();
  const { toast } = useToast();

  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [resetOpen, setResetOpen] = useState(false);
  const [upgradeOpen, setUpgradeOpen] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    updateProfile({ name: name.trim(), email: email.trim() });
    toast({ title: 'Profil saqlandi' });
  };

  const handleReset = () => {
    resetDemoData();
    setResetOpen(false);
    toast({
      title: 'Demo maʼlumotlar tiklandi',
      description: 'Boshlangʻich mahsulotlar va buyurtmalar qayta yuklandi.',
      variant: 'info',
    });
  };

  const handleSwitchPlan = (plan: 'bepul' | 'biznes' | 'pro') => {
    updateProfile({ plan });
    setUpgradeOpen(false);
    toast({
      title: 'Tarif yangilandi',
      description: `Sizning joriy tarifingiz: ${
        plan === 'pro' ? 'Pro' : plan === 'biznes' ? 'Biznes' : 'Boshlangʻich'
      }`,
    });
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-[-0.02em] text-foreground">Sozlamalar</h1>
        <p className="mt-1 text-sm text-muted">
          Shaxsiy profil, doʻkon parametrlari, bildirishnomalar va tarif boshqaruvi.
        </p>
      </div>

      {/* Profile */}
      <Card className="p-6">
        <h2 className="text-base font-semibold text-foreground">Profil maʼlumotlari</h2>
        <form onSubmit={handleSaveProfile} className="mt-4 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="st-name">Ism va familiya</Label>
              <Input
                id="st-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="st-email">Email</Label>
              <Input
                id="st-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>
          <div className="flex justify-end">
            <Button type="submit" size="sm">
              <Save className="h-3.5 w-3.5" />
              Saqlash
            </Button>
          </div>
        </form>
      </Card>

      {/* Store Settings */}
      {activeStore && (
        <Card className="p-6">
          <h2 className="text-base font-semibold text-foreground">Doʻkon parametrlari</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-[12px] border border-border bg-background p-3.5">
              <p className="text-xs text-muted">Valyuta</p>
              <p className="mt-1 text-sm font-semibold text-foreground">
                Oʻzbek soʻmi (UZS)
              </p>
            </div>
            <div className="rounded-[12px] border border-border bg-background p-3.5">
              <p className="text-xs text-muted">Interfeys tili</p>
              <p className="mt-1 text-sm font-semibold text-foreground">Oʻzbekcha (Lotin)</p>
            </div>
          </div>
        </Card>
      )}

      {/* Notifications */}
      {activeStore && (
        <Card className="p-6">
          <h2 className="text-base font-semibold text-foreground">Bildirishnomalar</h2>
          <div className="mt-4 divide-y divide-border">
            {[
              {
                key: 'newOrder' as const,
                title: 'Yangi buyurtma kelganda',
                desc: 'Mijoz buyurtma berganda darhol xabar olish',
              },
              {
                key: 'lowStock' as const,
                title: 'Ombor kam qolganda',
                desc: 'Mahsulot soni 5 donadan kamaysa ogohlantirish',
              },
              {
                key: 'aiTips' as const,
                title: 'Haftalik AI tavsiyalari',
                desc: 'Savdoni oshirish boʻyicha sunʼiy intellekt maslahatlari',
              },
            ].map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
              >
                <div>
                  <p className="text-sm font-medium text-foreground">{item.title}</p>
                  <p className="text-xs text-muted">{item.desc}</p>
                </div>
                <Switch
                  checked={activeStore.notifications[item.key]}
                  aria-label={item.title}
                  onCheckedChange={(checked) =>
                    updateStore(activeStore.id, {
                      notifications: {
                        ...activeStore.notifications,
                        [item.key]: checked,
                      },
                    })
                  }
                />
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Plan Card */}
      <Card className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <Crown className="h-4 w-4 text-primary" />
            <h2 className="text-base font-semibold text-foreground">Joriy tarif</h2>
            <Badge variant="primary">
              {user?.plan === 'pro'
                ? 'Pro · 399 000 soʻm/oy'
                : user?.plan === 'biznes'
                ? 'Biznes · 149 000 soʻm/oy'
                : 'Boshlangʻich · Bepul'}
            </Badge>
          </div>
          <p className="mt-1 text-xs text-muted">
            Click, Payme, Uzum integratsiyasi va cheksiz mahsulotlar qoʻshish imkoniyati.
          </p>
        </div>
        <Button variant="primary" onClick={() => setUpgradeOpen(true)}>
          Tarifni oshirish
        </Button>
      </Card>

      {/* Reset Demo */}
      <Card className="flex flex-col justify-between gap-4 border-dashed p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-base font-semibold text-foreground">Demo maʼlumotlarni tiklash</h2>
          <p className="mt-1 text-xs text-muted">
            Barcha mahsulotlar, buyurtmalar va sozlamalarni boshlangʻich demo holatiga qaytaradi.
          </p>
        </div>
        <Button variant="outline" onClick={() => setResetOpen(true)}>
          <RotateCcw className="h-4 w-4" />
          Demo maʼlumotlarni tiklash
        </Button>
      </Card>

      <Dialog
        open={resetOpen}
        onOpenChange={setResetOpen}
        title="Demo maʼlumotlarni tiklash"
        description="Hozirgi oʻzgarishlaringiz oʻchirilib, boshlangʻich Atlas & Silk demo maʼlumotlari qayta tiklanadi."
      >
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={() => setResetOpen(false)}>
            Bekor qilish
          </Button>
          <Button variant="danger" onClick={handleReset}>
            Ha, tiklash
          </Button>
        </div>
      </Dialog>

      <Dialog
        open={upgradeOpen}
        onOpenChange={setUpgradeOpen}
        title="Tarifni tanlang (Demo)"
        description="Demo rejimda istalgan tarifni bir klikda sinab koʻrishingiz mumkin."
      >
        <div className="space-y-2.5">
          {[
            { id: 'bepul' as const, name: 'Boshlangʻich', price: 'Bepul' },
            { id: 'biznes' as const, name: 'Biznes', price: '149 000 soʻm/oy' },
            { id: 'pro' as const, name: 'Pro', price: '399 000 soʻm/oy' },
          ].map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => handleSwitchPlan(p.id)}
              className="flex w-full items-center justify-between rounded-[12px] border border-border bg-background px-4 py-3 text-left hover:border-primary transition-colors"
            >
              <span className="text-sm font-semibold text-foreground">{p.name}</span>
              <span className="text-xs font-medium text-primary">{p.price}</span>
            </button>
          ))}
        </div>
      </Dialog>
    </div>
  );
}
