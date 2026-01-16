'use client';

import taiKhoanService, { ITaiKhoanDto } from '@/services/taiKhoan/taiKhoan.service';
import { message } from 'antd';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

interface CartContextType {
  cartIds: string[];
  items: ITaiKhoanDto[];
  addToCart: (id: string) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  isInCart: (id: string) => boolean;
  reload: () => Promise<void>;
}

const CartContext = createContext<CartContextType | null>(null);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cartIds, setCartIds] = useState<string[]>([]);
  const [items, setItems] = useState<ITaiKhoanDto[]>([]);
  const [hydrated, setHydrated] = useState(false);

  /* ======================
     Load ID từ localStorage
     ====================== */
  useEffect(() => {
    const saved = localStorage.getItem('cart');
    if (saved) {
      setCartIds(JSON.parse(saved));
    }
    setHydrated(true);
  }, []);

  /* ======================
     Lưu ID
     ====================== */
  useEffect(() => {
    if (hydrated) {
      localStorage.setItem('cart', JSON.stringify(cartIds));
    }
  }, [cartIds, hydrated]);

  /* ======================
     Fetch dữ liệu mới nhất
     ====================== */
  const reload = useCallback(async () => {
    if (!cartIds.length) {
      setItems([]);
      return;
    }

    try {
      const res = await taiKhoanService.getByIds(cartIds);

      if (res.status) {
        setItems(res.data);
      }
    } catch {
      message.error('Không thể tải giỏ hàng');
    }
  }, [cartIds]);

  /* Auto reload khi cartIds thay đổi */
  useEffect(() => {
    if (hydrated) {
      reload();
    }
  }, [hydrated, reload]);

  /* ======================
     Actions
     ====================== */
  const addToCart = (id: string) => {
    if (cartIds.includes(id)) {
      message.warning('Tài khoản đã có trong giỏ hàng');
      return;
    }
    setCartIds((prev) => [...prev, id]);
    message.success('Đã thêm vào giỏ hàng');
  };

  const removeFromCart = (id: string) => {
    setCartIds((prev) => prev.filter((x) => x !== id));
    setItems((prev) => prev.filter((x) => x.id !== id));
  };

  const clearCart = () => {
    setCartIds([]);
    setItems([]);
  };

  const isInCart = (id: string) => cartIds.includes(id);

  if (!hydrated) return null;

  return (
    <CartContext.Provider
      value={{
        cartIds,
        items,
        addToCart,
        removeFromCart,
        clearCart,
        isInCart,
        reload,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
};
