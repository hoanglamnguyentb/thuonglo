import React from 'react';
import AppHeader from './components/AppHeader';
import AppFooter from './components/AppFooter';
import CallHotlineButton from './components/buttons/CallHotlineButton';
import { CartProvider } from '@/contexts/CartContext';
import { CompareProvider } from '@/contexts/CompareContext';
import { SignalRListener } from '@/hooks/SignalRListener';
import './layout.css';

const PageLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <AppHeader></AppHeader>
      <div className="pt-20">
        <SignalRListener />
        <CompareProvider>
          <CartProvider>{children}</CartProvider>
        </CompareProvider>
        <CallHotlineButton />
      </div>
      <AppFooter></AppFooter>
    </>
  );
};

export default PageLayout;
