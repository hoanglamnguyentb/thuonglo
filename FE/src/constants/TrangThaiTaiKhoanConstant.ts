import { createConstant } from './Constant';

const TrangThaiTaiKhoanConstant = createConstant(
  {
    NHAP: 'NHAP',
    DANG_BAN: 'DANG_BAN',
    DANG_GIU_CHO: 'DANG_GIU_CHO',
    DA_BAN: 'DA_BAN',
    AN: 'AN',
  } as const,
  {
    NHAP: {
      displayName: 'Bản nháp',
      color: 'default',
    },
    DANG_BAN: {
      displayName: 'Đang bán',
      color: 'success',
    },
    DANG_GIU_CHO: {
      displayName: 'Đang giữ chỗ',
      color: 'processing',
    },
    DA_BAN: {
      displayName: 'Đã bán',
      color: 'error',
    },
    AN: {
      displayName: 'Ẩn',
      color: 'warning',
    },
  }
);

export default TrangThaiTaiKhoanConstant;
