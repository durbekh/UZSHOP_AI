import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { IkatPattern } from '@/components/shared/IkatPattern';
import { Logo } from '@/components/shared/Logo';

export function NotFoundPage() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
      <IkatPattern className="opacity-70" />
      <div className="relative max-w-md">
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-surface text-primary shadow-soft">
          <Compass className="h-7 w-7" strokeWidth={1.5} />
        </div>
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">404 Xatolik</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-[-0.02em] text-foreground">
          Sahifa topilmadi
        </h1>
        <p className="mt-2 text-sm text-muted">
          Siz qidirayotgan sahifa koʻchirilgan yoki mavjud emas. Bosh sahifaga qaytib davom
          etishingiz mumkin.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link to="/">
            <Button>
              <ArrowLeft className="h-4 w-4" />
              Bosh sahifaga qaytish
            </Button>
          </Link>
          <Link to="/dashboard">
            <Button variant="outline">Boshqaruv paneli</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
