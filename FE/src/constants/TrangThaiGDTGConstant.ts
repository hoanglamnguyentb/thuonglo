// TrangThaiGDTTConstant.ts
import { createConstant } from './Constant';

const TrangThaiGDTGConstant = createConstant(
  {
    MOI_TAO: 'MOI_TAO',
    DA_NHAN_TIEN: 'DA_NHAN_TIEN',
    DANG_XU_LY: 'DANG_XU_LY',
    HOAN_THANH: 'HOAN_THANH',
    HUY: 'HUY',
  } as const,
  {
    MOI_TAO: {
      displayName: 'Đang đợi người mua chuyển tiền',
      color: 'default',
    },
    DA_NHAN_TIEN: {
      displayName: 'Đã nhận tiền từ người mua',
      color: 'success',
    },
    DANG_XU_LY: {
      displayName: 'Đang xử lý',
      color: 'processing',
    },
    HOAN_THANH: {
      displayName: 'Giao dịch hoàn thành',
      color: 'success',
    },
    HUY: {
      displayName: 'Hủy',
      color: 'error',
    },
  }
);

export default TrangThaiGDTGConstant;
