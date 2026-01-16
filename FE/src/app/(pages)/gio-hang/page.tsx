/* eslint-disable @next/next/no-img-element */
'use client';
import { useCart } from '@/contexts/CartContext';
import donHangService, { IDonHangDto } from '@/services/donHang/donHang.service';
import { buildFileUrl } from '@/utils/file';
import { formatMoney } from '@/utils/format';
import { CloseCircleFilled } from '@ant-design/icons';
import { Button, Input, message } from 'antd';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import PolygonButton from '../components/buttons/PolygonButton';
import Container from '../components/container/Container';
import ContainerFluid from '../components/container/ContainerFluid';
import PaymentModal from '../components/modals/PaymentModal';
import H2 from '../components/typography/H2';
import { DEFAULT_IMAGES } from '@/constants/ImagesConstant';

interface CompareItem {
  id: number;
  image: string;
  name: string;
  price: number;
}

const GioHangPage = () => {
  const { items, removeFromCart } = useCart();

  const router = useRouter();
  const [openModal, setOpenModal] = useState(false);
  const [paymentData, setPaymentData] = useState<IDonHangDto | null>(null);
  const [referralCode, setReferralCode] = useState('');

  useEffect(() => {
      const ref = localStorage.getItem('referralCode');
      if (ref) setReferralCode(ref);
  }, []);

  const totalPrice = useMemo(
    () => items.reduce((sum, item) => sum + (item.giaKhuyenMai ?? item.giaGoc), 0),
    [items]
  );

  const handleCreateQR = async (amount: number) => {
    if (!amount || amount <= 0) return;
    const res = await donHangService.taoGiaoDichMuaTaiKhoan({
      phuongThucThanhToan: 'MUA_TAI_KHOAN',
      soTien: amount,
      taiKhoanIds: items.map((x) => x.id),
      referralCode,
    });
    if (res.status) {
      setPaymentData(res.data);
      setOpenModal(true);
    } else {
      message.error(res.message || 'Lỗi tạo giao dịch');
    }
  };

  const handleClosePaymentModal = () => {
    setOpenModal(false);
    setPaymentData(null);
  };

  return (
    <>
      <ContainerFluid img="/img/BG7.png">
        <Container className="py-4">
          <H2 className="mb-4">GIỎ HÀNG</H2>
          <div className="bg-black border border-primary rounded-lg p-4 overflow-x-auto text-base sm:text-lg">
            <table className="w-full border border-[#8B8B8B]/40 bg-white">
              {/* Header */}
              <thead>
                <tr className="bg-primary text-white text-left">
                  <th className="p-2 text-base sm:text-lg font-normal">Hình ảnh</th>
                  <th className="p-2 text-base sm:text-lg font-normal">Tên account</th>
                  <th className="p-2 text-base sm:text-lg font-normal">Giá</th>
                  <th className="p-2 text-base sm:text-lg font-normal text-center">Xoá</th>
                </tr>
              </thead>

              {/* Body */}
              <tbody>
                {items.map((item) => {
                  const price = item.giaKhuyenMai ?? item.giaGoc;

                  return (
                    <tr key={item.id}>
                      <td className="p-2 border border-[#8B8B8B]/40">
                        <img
                          src={
                            item.thumbnailUrl
                              ? buildFileUrl(item.thumbnailUrl)
                              : DEFAULT_IMAGES.ACCOUNT
                          }
                          alt={item.code}
                          className="w-28 rounded border border-[#8B8B8B]/40"
                          onError={(e) => {
                            e.currentTarget.src = DEFAULT_IMAGES.ACCOUNT;
                          }}
                        />
                      </td>

                      <td className="p-2 border border-[#8B8B8B]/40">
                        <a href="#" className="text-blue-600 font-semibold hover:underline">
                          #{item.code}
                        </a>
                      </td>

                      <td className="p-2 text-base sm:text-lg font-semibold border border-[#8B8B8B]/40 text-black">
                        {formatMoney(price)}
                      </td>

                      <td className="p-2 text-center border border-[#8B8B8B]/40">
                        <Button
                          type="text"
                          onClick={() => {
                            removeFromCart(item.id);
                          }}
                          icon={
                            <CloseCircleFilled className="text-primary! text-base sm:text-2xl" />
                          }
                        />
                      </td>
                    </tr>
                  );
                })}

                {/* Tổng số */}
                <tr className="bg-red-50">
                  <td colSpan={2} className="border border-[#8B8B8B]/40"></td>
                  <td className="p-2 font-semibold text-black border border-[#8B8B8B]/40">
                    Tổng số:
                  </td>
                  <td className="p-2 text-primary font-semibold text-base sm:text-2xl text-center border border-[#8B8B8B]/40">
                    {items.length.toString().padStart(2, '0')}
                  </td>
                </tr>

                {/* Tổng tiền */}
                <tr className="bg-red-50">
                  <td colSpan={2} className="border border-[#8B8B8B]/40"></td>
                  <td className="p-2 font-semibold text-black border border-[#8B8B8B]/40">
                    Tổng tiền:
                  </td>
                  <td className="p-2 text-primary font-semibold text-2xl text-center border border-[#8B8B8B]/40">
                    {formatMoney(totalPrice)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="flex flex-col sm:flex-row justify-end mt-4 gap-4 items-center">
            <div className="w-full sm:w-64">
              <Input 
                placeholder="Mã giới thiệu (nếu có)" 
                value={referralCode}
                onChange={(e) => setReferralCode(e.target.value)}
                className="h-10 border-primary"
              />
            </div>
            <div className="flex gap-2">
                <PolygonButton bg="bg-black" onClick={() => router.push('/account')}>
                Tiếp tục mua
                </PolygonButton>
                <PolygonButton onClick={() => handleCreateQR(totalPrice)} disabled={totalPrice <= 0}>
                Thanh toán
                </PolygonButton>
            </div>
          </div>
        </Container>
      </ContainerFluid>
      <PaymentModal open={openModal} onClose={handleClosePaymentModal} data={paymentData} />
    </>
  );
};

export default GioHangPage;
