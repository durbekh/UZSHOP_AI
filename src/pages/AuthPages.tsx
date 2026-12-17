import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input, Label } from '@/components/ui/Input';
import { Logo } from '@/components/shared/Logo';
import { IkatPattern } from '@/components/shared/IkatPattern';
import { useApp } from '@/context/AppContext';
import { useToast } from '@/components/ui/Toast';

export function LoginPage() {
  const { login, loginDemo } = useApp();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { email?: string; password?: string } = {};
    if (!email.trim() || !email.includes('@')) {
      nextErrors.email = 'Toʻgʻri email manzilini kiriting';
    }
    if (!password || password.length < 6) {
      nextErrors.password = 'Parol kamida 6 ta belgidan iborat boʻlishi kerak';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const res = login(email, password);
    if (res.ok) {
      toast({ title: 'Xush kelibsiz!', description: 'Boshqaruv paneliga yoʻnaltirilmoqdasiz.' });
      navigate('/dashboard');
    }
  };

  const handleDemo = () => {
    loginDemo();
    toast({
      title: 'Demo akkaunt faollashtirildi',
      description: 'Atlas & Silk doʻkoni maʼlumotlari yuklandi.',
    });
    navigate('/dashboard');
  };

  return (
    <AuthShell
      title="Hisobingizga kiring"
      subtitle="Doʻkoningiz, mahsulotlaringiz va buyurtmalaringizni boshqaring."
      footerText="Hali akkauntingiz yoʻqmi?"
      footerLinkLabel="Roʻyxatdan oʻtish"
      footerLinkTo="/royxatdan-otish"
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <Label htmlFor="login-email">Email manzil</Label>
          <Input
            id="login-email"
            type="email"
            placeholder="ism@kompaniya.uz"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
          />
          {errors.email && <p className="mt-1 text-xs text-danger">{errors.email}</p>}
        </div>

        <div>
          <Label htmlFor="login-password">Parol</Label>
          <div className="relative">
            <Input
              id="login-password"
              type={showPass ? 'text' : 'password'}
              placeholder="Kamida 6 ta belgi"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
              className="pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPass((v) => !v)}
              aria-label={showPass ? 'Parolni yashirish' : 'Parolni koʻrsatish'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-foreground"
            >
              {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errors.password && <p className="mt-1 text-xs text-danger">{errors.password}</p>}
        </div>

        <Button type="submit" size="lg" className="w-full">
          Kirish
        </Button>

        <div className="relative py-2">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="bg-background px-2.5 text-muted">yoki tezkor kirish</span>
          </div>
        </div>

        <Button
          type="button"
          variant="soft"
          size="lg"
          onClick={handleDemo}
          className="w-full"
        >
          <Sparkles className="h-4 w-4" />
          Demo akkaunt bilan kirish
        </Button>
      </form>
    </AuthShell>
  );
}

export function RegisterPage() {
  const { register, loginDemo } = useApp();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string; password?: string } = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Ismingizni kiriting';
    }
    if (!email.trim() || !email.includes('@')) {
      nextErrors.email = 'Toʻgʻri email manzilini kiriting';
    }
    if (!password || password.length < 6) {
      nextErrors.password = 'Parol kamida 6 ta belgidan iborat boʻlishi kerak';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    register(name, email, password);
    toast({
      title: 'Akkaunt yaratildi!',
      description: 'Endi AI yordamida birinchi doʻkoningizni yarating.',
    });
    navigate('/dashboard');
  };

  const handleDemo = () => {
    loginDemo();
    navigate('/dashboard');
  };

  return (
    <AuthShell
      title="Bepul akkaunt oching"
      subtitle="1 daqiqada roʻyxatdan oʻting va AI yordamida doʻkoningizni yarating."
      footerText="Allaqachon akkauntingiz bormi?"
      footerLinkLabel="Kirish"
      footerLinkTo="/kirish"
    >
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div>
          <Label htmlFor="reg-name">Ismingiz</Label>
          <Input
            id="reg-name"
            type="text"
            placeholder="Masalan: Dilnoza Karimova"
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={errors.name}
          />
          {errors.name && <p className="mt-1 text-xs text-danger">{errors.name}</p>}
        </div>

        <div>
          <Label htmlFor="reg-email">Email manzil</Label>
          <Input
            id="reg-email"
            type="email"
            placeholder="ism@kompaniya.uz"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
          />
          {errors.email && <p className="mt-1 text-xs text-danger">{errors.email}</p>}
        </div>

        <div>
          <Label htmlFor="reg-password">Parol</Label>
          <div className="relative">
            <Input
              id="reg-password"
              type={showPass ? 'text' : 'password'}
              placeholder="Kamida 6 ta belgi"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
              className="pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPass((v) => !v)}
              aria-label={showPass ? 'Parolni yashirish' : 'Parolni koʻrsatish'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-foreground"
            >
              {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errors.password && <p className="mt-1 text-xs text-danger">{errors.password}</p>}
        </div>

        <Button type="submit" size="lg" className="w-full">
          Roʻyxatdan oʻtish
        </Button>

        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={handleDemo}
          className="w-full"
        >
          <Sparkles className="h-4 w-4 text-primary" />
          Demo akkaunt bilan kirish
        </Button>
      </form>
    </AuthShell>
  );
}

function AuthShell({
  title,
  subtitle,
  footerText,
  footerLinkLabel,
  footerLinkTo,
  children,
}: {
  title: string;
  subtitle: string;
  footerText: string;
  footerLinkLabel: string;
  footerLinkTo: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen grid-cols-1 bg-background lg:grid-cols-2">
      <div className="flex flex-col justify-between px-6 py-8 sm:px-12 lg:px-16">
        <div className="flex items-center justify-between">
          <Link to="/">
            <Logo />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Bosh sahifa
          </Link>
        </div>

        <div className="mx-auto my-12 w-full max-w-sm">
          <h1 className="text-2xl font-semibold tracking-[-0.02em] text-foreground sm:text-3xl">
            {title}
          </h1>
          <p className="mt-2 text-sm text-muted">{subtitle}</p>
          <div className="mt-7">{children}</div>
          <p className="mt-6 text-center text-xs text-muted">
            {footerText}{' '}
            <Link to={footerLinkTo} className="font-medium text-primary hover:underline">
              {footerLinkLabel}
            </Link>
          </p>
        </div>

        <p className="text-xs text-muted">© 2026 UZSHOP AI · Barcha huquqlar himoyalangan</p>
      </div>

      {/* Right brand panel */}
      <div className="relative hidden overflow-hidden border-l border-border bg-foreground p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <IkatPattern className="opacity-25" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full opacity-35 blur-3xl"
          style={{
            background: 'radial-gradient(circle, #5B3DF5 0%, #14B8A6 60%, transparent 80%)',
          }}
        />
        <div className="relative">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium">
            <Sparkles className="h-3.5 w-3.5 text-[#6EE7B7]" />
            Zamonaviy Ipak Yoʻli
          </span>
        </div>

        <div className="relative max-w-md">
          <p className="font-serif text-3xl italic leading-snug text-white/95">
            “UZSHOP AI yordamida bir oqshomda internet-doʻkonimizni ochdik. Ertasi kuni ilk 12 ta
            buyurtmani Payme orqali qabul qildik.”
          </p>
          <div className="mt-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-sm font-semibold">
              DK
            </div>
            <div>
              <p className="text-sm font-semibold">Dilnoza Karimova</p>
              <p className="text-xs text-white/70">Atlas & Silk asoschisi · Toshkent</p>
            </div>
          </div>
        </div>

        <div className="relative flex items-center gap-6 text-xs text-white/65">
          <span>Click · Payme · Uzum</span>
          <span>2 000+ faol doʻkon</span>
        </div>
      </div>
    </div>
  );
}
