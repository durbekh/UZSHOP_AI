import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AppProvider, useApp } from '@/context/AppContext';
import { ToastProvider } from '@/components/ui/Toast';
import { LandingPage } from '@/pages/LandingPage';
import { LoginPage, RegisterPage } from '@/pages/AuthPages';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { OverviewPage } from '@/pages/dashboard/OverviewPage';
import { ProductsPage } from '@/pages/dashboard/ProductsPage';
import { OrdersPage } from '@/pages/dashboard/OrdersPage';
import { AIBuilderPage } from '@/pages/dashboard/AIBuilderPage';
import { MyStorePage } from '@/pages/dashboard/MyStorePage';
import { SettingsPage } from '@/pages/dashboard/SettingsPage';
import { StorefrontLayout } from '@/pages/storefront/StorefrontLayout';
import { StoreHomePage } from '@/pages/storefront/StoreHomePage';
import { StoreProductPage } from '@/pages/storefront/StoreProductPage';
import { StoreCartPage } from '@/pages/storefront/StoreCartPage';
import { StoreCheckoutPage } from '@/pages/storefront/StoreCheckoutPage';

function ProtectedDashboard() {
  const { user } = useApp();
  if (!user) {
    return <Navigate to="/kirish" replace />;
  }
  return <DashboardLayout />;
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <AppProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/kirish" element={<LoginPage />} />
              <Route path="/royxatdan-otish" element={<RegisterPage />} />

              <Route path="/dashboard" element={<ProtectedDashboard />}>
                <Route index element={<OverviewPage />} />
                <Route path="mahsulotlar" element={<ProductsPage />} />
                <Route path="buyurtmalar" element={<OrdersPage />} />
                <Route path="dokonim" element={<MyStorePage />} />
                <Route path="ai-builder" element={<AIBuilderPage />} />
                <Route path="sozlamalar" element={<SettingsPage />} />
              </Route>

              <Route path="/store/:slug" element={<StorefrontLayout />}>
                <Route index element={<StoreHomePage />} />
                <Route path="mahsulot/:id" element={<StoreProductPage />} />
                <Route path="savat" element={<StoreCartPage />} />
                <Route path="checkout" element={<StoreCheckoutPage />} />
              </Route>

              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </BrowserRouter>
        </AppProvider>
      </ToastProvider>
    </MotionConfig>
  );
}

export default App;
