'use client';

import React, { useState } from 'react';
import ContainerFluid from '../components/container/ContainerFluid';
import H2 from '../components/typography/H2';
import { CompareSlot } from '../components/sosanh/CompareSlot';
import H5 from '../components/typography/H5';
import DefaultButton from '../components/buttons/DefaultButton';
import Container from '../components/container/Container';
import { useCompare } from '@/contexts/CompareContext';
import { ThongTinTaiKhoan } from '../components/items/ThongTinTaiKhoan';
import { ThongTinTaiKhoanSoSanh } from '../components/items/ThongTinTaiKhoanSoSanh';

const MAX_COMPARE = 3;

const SoSanhPage = () => {
  const { items } = useCompare();
  const [showCompare, setShowCompare] = useState(false);

  // chuẩn hoá đủ 3 slot
  const slots = Array.from({ length: MAX_COMPARE }, (_, i) => items[i] ?? null);

  return (
    <>
      <ContainerFluid img="/img/BG7.png">
        <Container className="py-4">
          <H2 className="mb-12 sm:mb-24">SO SÁNH ACCOUNT</H2>

          <div className="w-full bg-black border border-primary rounded-2xl p-2">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
              {/* 3 slot so sánh */}
              {slots.map((item, index) => (
                <CompareSlot key={index} index={index + 1} account={item} />
              ))}

              {/* Panel bên phải */}
              <div className="flex flex-col items-center justify-center text-white gap-4">
                <H5>
                  Đã chọn {items.length} / {MAX_COMPARE} sản phẩm
                </H5>

                <DefaultButton
                  disabled={items.length < 2}
                  className="px-8! py-6! sm:px-8! sm:py-6!"
                  onClick={() => setShowCompare(true)}
                >
                  <H5>SO SÁNH</H5>
                </DefaultButton>
              </div>
            </div>
          </div>
        </Container>
      </ContainerFluid>

      {/* ===== BẢNG SO SÁNH ===== */}
      {showCompare && items.length >= 2 && (
        <ContainerFluid img="/img/BG5.png">
          <Container className="py-20">
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
              {items.map((acc) => (
                <div key={acc.id} className="border border-primary rounded-xl p-6 bg-black/70">
                  {/* Nội dung chi tiết */}
                  <ThongTinTaiKhoanSoSanh taiKhoan={acc} />
                </div>
              ))}
            </div>
          </Container>
        </ContainerFluid>
      )}
    </>
  );
};

export default SoSanhPage;
