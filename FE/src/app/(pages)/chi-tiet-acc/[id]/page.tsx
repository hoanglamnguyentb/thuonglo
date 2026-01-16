'use client';
import { useCart } from '@/contexts/CartContext';
import taiKhoanService, { ITaiKhoanDto } from '@/services/taiKhoan/taiKhoan.service';
import { PlusCircleOutlined, ShoppingCartOutlined, UpCircleOutlined } from '@ant-design/icons';
import { Col, message, Row, Skeleton } from 'antd';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import PolygonButton from '../../components/buttons/PolygonButton';
import Container from '../../components/container/Container';
import ContainerFluid from '../../components/container/ContainerFluid';
import PaymentModal from '../../components/modals/PaymentModal';
import SlideWrapper from '../../components/slide/SlideWrapper';
import { buildFileUrl } from '@/utils/file';
import donHangService from '@/services/donHang/donHang.service';
import AccountCard from '../../components/cards/AccountCard';
import AccountCardSkeleton from '../../components/cards/AccountCardSkeleton';
import { useCompare } from '@/contexts/CompareContext';
import { ThongTinTaiKhoan } from '../../components/items/ThongTinTaiKhoan';
import { formatCurrencyVND } from '@/utils/format';
import TrangThaiTaiKhoanConstant from '@/constants/TrangThaiTaiKhoanConstant';
import { DEFAULT_IMAGES } from '@/constants/ImagesConstant';
import AccountDetailSkeleton from '../../components/account/AccountDetailSkeleton';
import ThongTinTaiKhoanSkeleton from '../../components/account/ThongTinTaiKhoanSkeleton';

const ChiTietAccPage = () => {
  const params = useParams();
  const taiKhoanCode = Array.isArray(params.id) ? params.id[0] : params.id;
  const [taiKhoan, setTaiKhoan] = useState<ITaiKhoanDto>();
  const router = useRouter();
  const [openModal, setOpenModal] = useState(false);
  const [paymentData, setPaymentData] = useState<any>(null);
  const [related, setRelated] = useState<ITaiKhoanDto[]>([]);
  const { addToCompare, isInCompare } = useCompare();
  const [addedToCart, setAddedToCart] = useState(false);
  const { addToCart, isInCart } = useCart();
  const [loading, setLoading] = useState(true);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [zoomIndex, setZoomIndex] = useState(0);

  const handleOpenZoom = (index: number) => {
    setZoomIndex(index);
    setZoomOpen(true);
  };

  const handleCloseZoom = () => setZoomOpen(false);

  const handlePrev = () => {
    setZoomIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setZoomIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const isDaBan = taiKhoan?.trangThai === TrangThaiTaiKhoanConstant.DA_BAN;
  const isSale =
    taiKhoan?.giaGoc && taiKhoan?.giaKhuyenMai && taiKhoan.giaKhuyenMai < taiKhoan.giaGoc;

  const fetchRelated = async (tkId: string) => {
    const res = await taiKhoanService.getRelated(tkId);
    if (res.status) {
      setRelated(res.data);
    }
  };

  useEffect(() => {
    if (!taiKhoanCode) return;
    const fetchTaiKhoan = async () => {
      try {
        setLoading(true);
        const res = await taiKhoanService.getByCode(taiKhoanCode);

        if (res.status) {
          setTaiKhoan(res.data);
          fetchRelated(res.data.id);
        } else {
          message.error(res.message || 'Không tìm thấy tài khoản');
        }
      } catch (err) {
        message.error('Lỗi lấy chi tiết tài khoản');
      } finally {
        setLoading(false);
      }
    };

    fetchTaiKhoan();
  }, [taiKhoanCode]);

  const handleCreateQR = async (amount: number) => {
    if (!amount || amount <= 0) return;
    const res = await donHangService.taoGiaoDichMuaTaiKhoan({
      phuongThucThanhToan: 'MUA_TAI_KHOAN',
      soTien: amount,
      taiKhoanIds: [taiKhoan?.id || ''],
    });
    if (res.status) {
      setPaymentData(res.data);
      setOpenModal(true);
    } else {
      message.error(res.message || 'Lỗi tạo giao dịch');
    }
  };
  const isValorant = taiKhoan?.gameCode?.toLowerCase().includes('valorant');

  const images = taiKhoan?.medias?.length
    ? taiKhoan.medias.map((m) => buildFileUrl(m.url))
    : [isValorant ? DEFAULT_IMAGES.ACCOUNT : DEFAULT_IMAGES.ACCOUNT_DF];

  const handleAddToCart = () => {
    if (!taiKhoan) return;
    if (isInCart(taiKhoan.id)) {
      message.warning('Tài khoản đã có trong giỏ hàng');
      return;
    }
    addToCart(taiKhoan.id);
    setAddedToCart(true);
  };

  const handleAddToCompare = () => {
    if (!taiKhoan) return;
    if (isInCompare(taiKhoan.id)) {
      message.warning('Tài khoản đã có trong danh sách so sánh');
      router.push('/so-sanh');
      return;
    } else {
      addToCompare(taiKhoan.id);
      router.push('/so-sanh');
    }
  };

  const handleClosePaymentModal = () => {
    setOpenModal(false);
    setPaymentData(null);
  };

  return (
    <>
      <ContainerFluid img="/img/BG8.png" className="bg-contain">
        <Container>
          <div className="flex flex-col md:flex-row gap-5 md:gap-1 items-stretch">
            {/* LEFT */}
            <div className="w-full md:w-[58%]">
              {loading ? (
                <Skeleton.Image active className="!w-full !h-[415px]" />
              ) : (
                <SlideWrapper images={images} />
              )}
            </div>

            {/* RIGHT */}
            <div className="w-full md:w-[42%]">
              {loading ? (
                <AccountDetailSkeleton />
              ) : (
                <div
                  className="relative h-full rounded-lg overflow-hidden
                  bg-no-repeat bg-contain bg-top"
                  style={{
                    backgroundImage: "url('/img/bang-mua.png')",
                  }}
                >
                  {/* Content */}
                  <div
                    className="
                    relative z-20
                    pt-10 pb-6
                    sm:pt-12 sm:pb-8
                    md:pt-14 md:pb-10
                    lg:pt-16 lg:pb-10
                    xl:pt-8 xl:pb-10
                    2xl:pt-20 2xl:pb-10
                    px-4 sm:px-6 md:px-8 lg:px-10 xl:px-10 2xl:px-14 
                    flex flex-col justify-between
                    h-full
                  "
                  >
                    {/* Account Info */}
                    <div className="space-y-3 text-sm text-white">
                      {!isDaBan ? (
                        <>
                          <div className="flex justify-between">
                            <span className="text-sm">Mã account:</span>
                            <span className="font-semibold text-white text-lg">
                              #{taiKhoan?.code}
                            </span>
                          </div>

                          {isSale && (
                            <div className="flex justify-between">
                              <span className="text-sm">Giá cũ:</span>
                              <span className="line-through text-gray-400 text-lg">
                                {formatCurrencyVND(taiKhoan?.giaGoc)}
                              </span>
                            </div>
                          )}

                          <div className="flex justify-between">
                            <span className="text-sm">Giá hiện tại:</span>
                            <span className="font-bold text-[#F7FF1D] text-2xl">
                              {formatCurrencyVND(
                                isSale ? taiKhoan?.giaKhuyenMai : taiKhoan?.giaGoc
                              )}
                            </span>
                          </div>
                        </>
                      ) : (
                        <div className="text-center text-lg text-gray-400 font-semibold">
                          Tài khoản đã bán
                        </div>
                      )}
                    </div>

                    {/* Buttons */}
                    {!isDaBan && (
                      <div className="mt-4 2xl:mt-6 space-y-3">
                        <PolygonButton
                          className="w-full"
                          bg="bg-white"
                          textColor="text-primary uppercase font-semibold"
                          onClick={() =>
                            handleCreateQR(taiKhoan?.giaKhuyenMai ?? taiKhoan?.giaGoc ?? 0)
                          }
                        >
                          <span className="text-lg">MUA NGAY</span>
                        </PolygonButton>

                        <div className="grid grid-cols-2 mt-4 2xl:mt-5 w-full gap-2">
                          <PolygonButton className="text-md">Trả góp 0%</PolygonButton>
                          <PolygonButton
                            disabled={isInCart(taiKhoan?.id ?? '')}
                            onClick={handleAddToCart}
                            className="text-md"
                          >
                            <ShoppingCartOutlined />{' '}
                            {isInCart(taiKhoan?.id ?? '') ? 'Đã thêm vào giỏ hàng' : 'Thêm vào giỏ'}
                          </PolygonButton>
                        </div>
                      </div>
                    )}

                    {/* Bottom actions */}
                    {!isDaBan && (
                      <div className="flex justify-evenly mt-6 text-base text-gray-200 font-semibold">
                        <button
                          className="flex items-center gap-1 hover:text-white transition text-md cursor-pointer"
                          onClick={handleAddToCompare}
                        >
                          <PlusCircleOutlined />
                          {isInCompare(taiKhoan?.id ?? '') ? 'Đã thêm so sánh' : 'Thêm so sánh'}
                        </button>
                        <div>|</div>
                        <button className="flex items-center gap-1 hover:text-white transition text-md">
                          <UpCircleOutlined /> Thu cũ lên đời
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </Container>
      </ContainerFluid>
      <ContainerFluid img="/img/BG5.png">
        <Container className="pt-0 pb-12 sm:pb-36">
          {/* <div className="border border-red-500! rounded-lg h-full overflow-hidden  bg-linear-to-b from-red-950 to-red-950 p-4">
            {loading ? <ThongTinTaiKhoanSkeleton /> : <ThongTinTaiKhoan taiKhoan={taiKhoan} />}
          </div> */}
          <div className="text-center text-2xl sm:text-4xl text-white uppercase font-semibold mb-9 mt-12">
            Có thể bạn quan tâm
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {loading
              ? Array.from({ length: 8 }).map((_, i) => <AccountCardSkeleton key={i} />)
              : related.map((acc, index) => <AccountCard key={index} tk={acc} />)}
          </div>
        </Container>
        <PaymentModal open={openModal} onClose={handleClosePaymentModal} data={paymentData} />
      </ContainerFluid>
    </>
  );
};

export default ChiTietAccPage;
