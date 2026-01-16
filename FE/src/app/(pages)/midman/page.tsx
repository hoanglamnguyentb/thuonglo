/* eslint-disable @next/next/no-img-element */
'use client';
import { midmanList } from '@/configs/midman.config';
import { paymentInfo, paymentInfoMidman } from '@/configs/payment.config';
import giaoDichTrungGianService, {
  IGiaoDichTrungGianDto,
  IGiaoDichTrungGianSearchRequest,
} from '@/services/giaoDichTrungGian/giaoDichTrungGian.service';
import { formatCurrencyVND } from '@/utils/format';
import { generateQrContent } from '@/utils/generateQrContent';
import {
  DatabaseFilled,
  DollarOutlined,
  FilterOutlined,
  InfoCircleFilled,
  SearchOutlined,
  ShoppingCartOutlined,
  SoundOutlined,
  WarningFilled,
} from '@ant-design/icons';
import { Button, Col, Form, Input, Row, Select, Spin } from 'antd';
import { useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import CopyButton from '../components/buttons/CopyButton';
import UserCard from '../components/cards/UserCard';
import Container from '../components/container/Container';
import ContainerFluid from '../components/container/ContainerFluid';
import CustomCard from '../components/CustomCard';
import QrInfoImage from '../components/QrInfoImage';
import H2 from '../components/typography/H2';
import NotFoundGDTG from './components/NotFoundGDTG';
import TrangThaiGDTGTag from './components/TrangThaiGDTGTag ';
import { VIDEO_CONFIG } from '@/configs/video.config';
import QrImage from '../components/QrImage';
import { facebookFanpage, facebookSupport } from '@/configs/facebook.config';

const MidManPage = () => {
  const searchParams = useSearchParams();
  const initialCode = searchParams.get('initialCode');
  const [loading, setLoading] = useState(false);
  const [gDTG, setGDTG] = useState<IGiaoDichTrungGianDto | null>(null);
  const [listGDTG, setListGDTG] = useState<IGiaoDichTrungGianDto[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [search, setSearch] = useState<IGiaoDichTrungGianSearchRequest>({
    pageIndex: 1,
    pageSize: 5,
    loaiTimKiem: 'MA_GIAO_DICH',
    maGiaoDich: initialCode ?? undefined,
  });

  const fetchData = useCallback(async () => {
    try {
      const res = await giaoDichTrungGianService.getList(search);
      if (res.status) {
        const items = res.data.items || [];

        if (items.length === 1) {
          setGDTG(items[0]);
          setListGDTG([]);
        } else if (items.length > 1) {
          setListGDTG(items);
          setGDTG(null);
        } else {
          setGDTG(null);
          setListGDTG([]);
        }
      }
    } catch (error) {
      setGDTG(null);
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleFinish = async (values: IGiaoDichTrungGianSearchRequest) => {
    setHasSearched(true);
    setLoading(true);
    setSearch((prev) => ({
      ...prev,
      ...values,
    }));
  };

  const activeMidmanUid = gDTG?.midmanUid;

  return (
    <>
      <ContainerFluid img="/img/BG7.png">
        <Container className="py-4">
          <CustomCard title="Tìm kiếm giao dịch" icon={<FilterOutlined />}>
            <Form
              layout="vertical"
              onFinish={handleFinish}
              initialValues={{
                loaiTimKiem: 'MA_GIAO_DICH',
              }}
            >
              <Row gutter={[16, 16]} className="items-end">
                <Col xs={24} md={12} lg={8}>
                  <Form.Item label={<div className="text-white">Code</div>} name="loaiTimKiem">
                    <Select size="large">
                      <Select.Option value="MA_GIAO_DICH">Mã giao dịch</Select.Option>
                      <Select.Option value="MESSAGE_ID">MessageId</Select.Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col xs={24} md={12} lg={8}>
                  <Form.Item
                    name="maGiaoDich"
                    label={<div className="text-white">Code Check / Message ID</div>}
                    initialValue={search.maGiaoDich}
                    rules={[
                      { required: true, message: 'Vui lòng nhập mã giao dịch hoặc Facebook UID' },
                    ]}
                  >
                    <Input
                      placeholder="Nhập mã giao dịch có trên QR code"
                      allowClear
                      size="large"
                    />
                  </Form.Item>
                </Col>
                <Col xs={24} lg={8}>
                  <Form.Item>
                    <Button
                      type="primary"
                      className="w-full"
                      icon={<SearchOutlined />}
                      htmlType="submit"
                      loading={loading}
                      size="large"
                    >
                      {loading ? 'Đang kiểm tra...' : 'Check thông tin'}
                    </Button>
                  </Form.Item>
                </Col>
              </Row>
            </Form>
          </CustomCard>
          <img src="/img/sercurity.png" className="w-64 m-auto" alt="Thông tin giao dịch" />
          {gDTG && (
            <div className="text-2xl sm:text-4xl uppercase text-center text-white mt-2 font-semibold">
              Thông tin giao dịch
            </div>
          )}
        </Container>
      </ContainerFluid>
      {loading && (
        <ContainerFluid img="/img/BG5.png">
          <Container>
            <div className="flex flex-col justify-center items-center py-20">
              <Spin size="large" tip="Đang tải thông tin giao dịch..." />
              <div className="mt-3">Đang tải thông tin giao dịch</div>
            </div>
          </Container>
        </ContainerFluid>
      )}
      {!loading && gDTG && (
        <ContainerFluid img="/img/BG5.png">
          <Container className="relative py-4">
            <div className="flex flex-col lg:flex-row justify-between items-center gap-8 lg:gap-0 relative">
              {/* Bên mua */}
              <div className="flex flex-col items-center relative gap-4">
                <div
                  className="border border-primary rounded-lg p-2 bottom-full"
                  style={{ width: 'max-content' }}
                >
                  <DatabaseFilled /> Bên mua
                </div>
                <UserCard
                  name={gDTG.tenBenMua ?? ''}
                  uid={gDTG.uidBenMua ?? ''}
                  link={gDTG.facebookBenMua ?? ''}
                  img={gDTG.avatarBenMua}
                />
              </div>

              {/* Trung gian */}
              <div className="w-[460px]  sm:w-[510px] aspect-square relative max-h-[460px] sm:max-h-[510px]">
                <div className="bg-primary h-0.5 w-1/2 absolute top-1/2 -right-[238px]"></div>
                <div className="bg-primary h-0.5 w-1/2 absolute top-1/2 -left-[238px]"></div>
                <img src="/img/vong-tron.png" className="absolute inset-0" alt="Trung gian xử lý" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 ">
                  <div className="border border-primary rounded-lg p-2">
                    <DollarOutlined /> Trung gian xử lý
                  </div>
                  {midmanList
                    .filter((midman) => midman.uid === activeMidmanUid)
                    .map((midman) => (
                      <div key={midman.id} className="transition-all duration-300 scale-105">
                        <UserCard
                          name={midman.name}
                          uid={midman.uid}
                          link={midman.facebook}
                          img={midman.avatar}
                          className="
          ring-1 ring-red-500
          border-none
          shadow-[0_0_40px_rgba(255,0,0,0.8)]
          bg-linear-to-b from-[#2B0000] to-[#840000]
        "
                        />
                      </div>
                    ))}
                  <div className={`transition-all duration-300 opacity-60`}>
                    <UserCard
                      name={facebookSupport[0].name}
                      uid={facebookSupport[0].uid}
                      link={facebookSupport[0].link}
                      img={facebookSupport[0].avatar}
                    />
                  </div>
                </div>
              </div>

              {/* Bên bán */}
              <div className="flex flex-col-reverse sm:flex-col items-center relative gap-4">
                <div
                  className="border border-primary rounded-lg p-2  bottom-full"
                  style={{ width: 'max-content' }}
                >
                  <ShoppingCartOutlined /> Bên bán
                </div>
                <UserCard
                  name={gDTG.tenBenBan ?? ''}
                  uid={gDTG.uidBenBan ?? ''}
                  link={gDTG.facebookBenBan ?? ''}
                  img={gDTG.avatarBenBan}
                />
              </div>
            </div>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-stretch mt-12 justify-center items-center">
              <div className="border border-primary rounded-lg p-2">
                <QrImage
                  account={paymentInfoMidman}
                  typeVietQr={'compact'}
                  amount={gDTG.tongTien}
                  addInfo={gDTG.noiDungChuyenKhoan}
                  avatarSrc={facebookFanpage[0].avatar}
                  size={320}
                  preview={false}
                ></QrImage>
              </div>
              {/* <QrInfoImage value={generateQrContent(gDTG)} size={'auto'}></QrInfoImage> */}
              <div className="w-[450px]">
                <CustomCard
                  title="Chi tiết giao dịch "
                  icon={<InfoCircleFilled />}
                  className="h-full bg-black mb-0 w-full"
                >
                  <div className=" text-red-400 font-semibold py-3 flex items-center gap-2">
                    <WarningFilled /> Chi tiết giao dịch
                  </div>

                  {/* Content */}
                  <div className="border-t border-white/10 pt-4 text-sm text-white space-y-1">
                    {/* Mã giao dịch */}
                    <div className="flex items-center gap-3">
                      <span className="font-semibold">Mã giao dịch:</span>
                      <span className="text-white/80">{gDTG?.maGiaoDich}</span>
                    </div>

                    {/* Ngân hàng */}
                    <div className="flex items-center gap-3">
                      <span className="font-semibold">Ngân hàng:</span>
                      <span className="text-white/80">{paymentInfoMidman.bankName}</span>
                    </div>

                    {/* Tên chủ TK */}
                    <div className="flex items-center gap-3">
                      <span className="font-semibold">Tên chủ TK:</span>
                      <span className="text-white/80">{paymentInfoMidman.accountName}</span>
                    </div>

                    {/* Số TK */}
                    <div className="flex items-center gap-3">
                      <span className="font-semibold">Số TK:</span>
                      <span className="text-white/80">{paymentInfoMidman.accountNumber}</span>
                      <CopyButton text={paymentInfoMidman.accountNumber}></CopyButton>
                    </div>

                    {/* Số tiền + Phí */}
                    <div className="flex items-center gap-3">
                      <span className="font-semibold">Số tiền:</span>
                      <span className="text-white/80">{formatCurrencyVND(gDTG?.soTien)}</span>+{' '}
                      <span className="font-semibold">Phí:</span>
                      <span className="text-white/80">{formatCurrencyVND(gDTG?.phiTrungGian)}</span>
                    </div>

                    {/* Tổng tiền */}
                    <div className="flex items-center gap-3">
                      <span className="font-semibold">Tổng tiền:</span>
                      <span className="text-white font-semibold">
                        {formatCurrencyVND(gDTG?.tongTien)}
                      </span>
                      <CopyButton text={formatCurrencyVND(gDTG?.tongTien)}></CopyButton>
                    </div>

                    {/* Nội dung */}
                    <div className="flex items-center gap-3">
                      <span className="font-semibold">Nội dung chuyển khoản:</span>
                      <span className="text-white/80">{gDTG?.noiDungChuyenKhoan}</span>
                      <CopyButton text={gDTG?.noiDungChuyenKhoan ?? ''}></CopyButton>
                    </div>

                    {/* Nội dung giao dịch */}
                    {gDTG.ghiChu && (
                      <div className="flex items-center gap-3">
                        <span className="font-semibold">Nội dung giao dịch:</span>
                        <span className="text-white/80">{gDTG?.ghiChu}</span>
                        <CopyButton text={gDTG?.ghiChu ?? ''}></CopyButton>
                      </div>
                    )}

                    {/* Trạng thái */}
                    <div className="flex items-center gap-3">
                      <span className="font-semibold">Trạng thái:</span>
                      <TrangThaiGDTGTag trangThai={gDTG?.trangThaiGiaoDich} />
                    </div>
                  </div>
                </CustomCard>
              </div>
            </div>
          </Container>
        </ContainerFluid>
      )}

      {!loading && listGDTG.length > 0 && (
        <ContainerFluid img="/img/BG5.png">
          <Container className="py-6">
            <CustomCard title={`Tìm thấy ${listGDTG.length} giao dịch`} icon={<DatabaseFilled />}>
              <div className="space-y-3">
                {listGDTG.map((item) => (
                  <div
                    key={item.id}
                    className={`p-4 rounded-lg border cursor-pointer hover:bg-white/5 transition hover:shadow-[0_0_30px_rgba(255,0,0,0.5)]
                    ${gDTG?.id === item.id ? 'border border-primary bg-linear-to-b from-[#2B0000] to-[#840000] shadow-[0_0_30px_rgba(255,0,0,0.5)]' : 'border-primary'}`}
                    onClick={() => {
                      setGDTG(item);
                    }}
                  >
                    <div className="flex justify-between items-center">
                      <div className="space-y-1">
                        <div className="font-semibold text-white flex">
                          Mã GD: #{item.maGiaoDich}{' '}
                        </div>
                        <div className="text-sm text-white/70">
                          Số tiền:{' '}
                          <span className="text-[#F7FF1D] font-semibold">
                            {formatCurrencyVND(item.soTien)}
                          </span>
                        </div>
                        <div className="text-sm text-white/70">
                          Nội dung chuyển khoản: {item.noiDungChuyenKhoan}
                        </div>
                        <div className="text-sm text-white/70">
                          Nội dung giao dịch: {item.ghiChu}
                        </div>
                      </div>
                      <TrangThaiGDTGTag trangThai={item.trangThaiGiaoDich} />
                    </div>
                  </div>
                ))}
              </div>
            </CustomCard>
          </Container>
        </ContainerFluid>
      )}

      {!loading && hasSearched && !gDTG && listGDTG.length === 0 && (
        <ContainerFluid img="/img/BG5.png">
          <NotFoundGDTG />
        </ContainerFluid>
      )}

      <ContainerFluid img="/img/BG5.png">
        <Container className="py-4">
          <H2 className="mb-10 sm:mb-20">HƯỚNG DẪN SỬ DỤNG HỆ THỐNG MIDMAN</H2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {VIDEO_CONFIG.guides.map((video) => (
              <div key={video.key}>
                <div className="text-center text-xl md:text-2xl text-white mb-3">{video.title}</div>
                <div className="aspect-video rounded-xl border border-primary overflow-hidden">
                  <iframe
                    src={video.embedUrl}
                    className="w-full h-full"
                    frameBorder={0}
                    allow="accelerometer; autoplay; encrypted-media"
                    allowFullScreen
                  />
                </div>
              </div>
            ))}
          </div>
          <CustomCard title="Lưu ý khi giao dịch" icon={<SoundOutlined />} className="mt-7">
            <div className="text-white">
              <div className="mb-2">
                🔹 <b>Chỉ hỗ trợ giao dịch bằng tài khoản ngân hàng cá nhân.</b>
                <br />
                Không nhận giao dịch từ tài khoản công ty, hộ kinh doanh hay các nền tảng trung gian
                tài chính.
              </div>

              <div className="mb-2">
                🔹 <b>Midman chỉ giữ tiền – không giữ tài khoản.</b>
                <br />
                Bên trung gian có trách nhiệm đảm bảo số tiền giao dịch, không liên quan đến quyền
                sở hữu, chất lượng hay tình trạng tài khoản. Midman không chịu trách nhiệm nếu hai
                bên tự ý thay đổi nội dung giao dịch hoặc giao dịch trái quy định.
                <br />⛔ <b>Trong suốt quá trình giao dịch không được tự ý thoát box.</b>
              </div>

              <div className="mb-2">
                🔹 <b>Thông tin tài khoản phải công khai – rõ ràng ngay từ đầu.</b>
                <br />
                Bao gồm: Rank, skin, level, server, mail gốc / mail đổi, lịch sử ban (nếu có), tình
                trạng bảo mật.
                <br />❗ Không mô tả mập mờ, không che thông tin quan trọng. Mọi thay đổi so với mô
                tả ban đầu bắt buộc báo box và có xác nhận của hai bên.
              </div>

              <div className="mb-2">
                🔹 <b>Tranh chấp sẽ xử lý theo bằng chứng.</b>
                <br />
                Midman căn cứ vào: nội dung thỏa thuận ban đầu, lịch sử chat trong box, video, hình
                ảnh trong quá trình giao dịch để xử lý.
                <br />❌ Không có bằng chứng → không hỗ trợ.
              </div>

              <div className="mb-2">
                🔹 <b>Giao dịch qua CTV / người trung gian phụ.</b>
                <br />
                Người đứng ra giao dịch phải thông báo rõ vai trò với admin khi vào box để xác định
                chính xác bên mua – bên bán. Hai bên phải xác nhận lại thông tin acc trước khi tiến
                hành.
              </div>

              <div className="mb-2">
                🔹 <b>Đối với thông tin acc có mail gốc / mail đổi / mail dead / mail bảo hành…</b>
                <br />
                Phải thống nhất rõ hình thức bàn giao: full mail, đổi mail, mail gốc,…
                <br />
                Sau khi giao dịch hoàn tất, bên mua có trách nhiệm đổi toàn bộ thông tin bảo mật.
                Midman không chịu trách nhiệm nếu bên mua chậm đổi dẫn đến mất acc.
              </div>

              <div className="mb-2">
                🔹 <b>Nghiêm cấm tuyệt đối</b>
                <br />
                Acc hack, acc lừa đảo, acc liên quan scam, tool gian lận, tài sản vi phạm điều khoản
                nhà phát hành.
                <br />
                ⚠️ <b>Phát hiện vi phạm → giam tiền vĩnh viễn, không hoàn lại.</b>
              </div>

              <div className="mb-2">
                🔹 <b>Tham gia giao dịch đồng nghĩa với việc chấp nhận toàn bộ quy định trên.</b>
                <br />
                Midman có quyền từ chối hỗ trợ nếu một trong hai bên không tuân thủ rule.
              </div>
            </div>
          </CustomCard>
        </Container>
      </ContainerFluid>
    </>
  );
};

export default MidManPage;
