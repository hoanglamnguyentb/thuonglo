import { createConstant } from './Constant';

const TrangThaiDonHangConstant = createConstant(
  {
    CHO_THANH_TOAN: 'CHO_THANH_TOAN',
    DA_THANH_TOAN: 'DA_THANH_TOAN',
    DANG_XU_LY: 'DANG_XU_LY',
    HOAN_THANH: 'HOAN_THANH',
    DA_HUY: 'DA_HUY',
    HET_HAN: 'HET_HAN',
    THAT_BAI: 'THAT_BAI',
  } as const,
  {
    CHO_THANH_TOAN: {
      displayName: 'Chờ thanh toán',
      color: 'warning',
    },
    DA_THANH_TOAN: {
      displayName: 'Đã thanh toán',
      color: 'success',
    },
    DANG_XU_LY: {
      displayName: 'Đang xử lý',
      color: 'processing',
    },
    HOAN_THANH: {
      displayName: 'Hoàn thành',
      color: 'success',
    },
    DA_HUY: {
      displayName: 'Đã huỷ',
      color: 'error',
    },
    HET_HAN: {
      displayName: 'Hết hạn',
      color: 'default',
    },
    THAT_BAI: {
      displayName: 'Thất bại',
      color: 'error',
    },
  }
);

export default TrangThaiDonHangConstant;
