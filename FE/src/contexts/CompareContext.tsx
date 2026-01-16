'use client';

import taiKhoanService, { ITaiKhoanDto } from '@/services/taiKhoan/taiKhoan.service';
import { message } from 'antd';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

interface CompareContextType {
  compareIds: string[];
  items: ITaiKhoanDto[];
  addToCompare: (id: string) => void;
  removeFromCompare: (id: string) => void;
  clearCompare: () => void;
  isInCompare: (id: string) => boolean;
  reload: () => Promise<void>;
}

const CompareContext = createContext<CompareContextType | null>(null);

const STORAGE_KEY = 'compare';

export const CompareProvider = ({ children }: { children: React.ReactNode }) => {
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [items, setItems] = useState<ITaiKhoanDto[]>([]);
  const [hydrated, setHydrated] = useState(false);

  /* ======================
     Load ID từ localStorage
     ====================== */
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setCompareIds(JSON.parse(saved));
    }
    setHydrated(true);
  }, []);

  /* ======================
     Lưu ID
     ====================== */
  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(compareIds));
    }
  }, [compareIds, hydrated]);

  /* ======================
    Fetch dữ liệu account
     ====================== */
  const reload = useCallback(async () => {
    if (!compareIds.length) {
      setItems([]);
      return;
    }

    try {
      const res = await taiKhoanService.getByIds(compareIds);
      if (res.status) {
        // 🔥 SẮP XẾP THEO THỨ TỰ compareIds
        const sortedItems = compareIds
          .map((id) => res.data.find((x) => x.id === id))
          .filter(Boolean) as ITaiKhoanDto[];

        setItems(sortedItems);
      }
    } catch {
      message.error('Không thể tải danh sách so sánh');
    }
  }, [compareIds]);

  useEffect(() => {
    if (hydrated) {
      reload();
    }
  }, [hydrated, reload]);

  /* ======================
    Actions
     ====================== */
  const addToCompare = (id: string) => {
    if (compareIds.includes(id)) {
      message.warning('Tài khoản đã có trong danh sách so sánh');
      return;
    }

    // Giới hạn số lượng so sánh
    if (compareIds.length >= 3) {
      message.warning('Chỉ được so sánh tối đa 3 tài khoản');
      return;
    }

    setCompareIds((prev) => [...prev, id]);
    message.success('Đã thêm vào so sánh');
  };

  const removeFromCompare = (id: string) => {
    setCompareIds((prev) => prev.filter((x) => x !== id));
    setItems((prev) => prev.filter((x) => x.id !== id));
  };

  const clearCompare = () => {
    setCompareIds([]);
    setItems([]);
  };

  const isInCompare = (id: string) => compareIds.includes(id);

  if (!hydrated) return null;

  return (
    <CompareContext.Provider
      value={{
        compareIds,
        items,
        addToCompare,
        removeFromCompare,
        clearCompare,
        isInCompare,
        reload,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
};

export const useCompare = () => {
  const ctx = useContext(CompareContext);
  if (!ctx) throw new Error('useCompare must be used inside CompareProvider');
  return ctx;
};
