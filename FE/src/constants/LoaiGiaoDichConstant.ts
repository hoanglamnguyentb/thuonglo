import { createConstant } from './Constant';

const LoaiGiaoDichConstant = createConstant(
  {
    MUA_TAI_KHOAN: 'MUA_TAI_KHOAN',
    NAP_TIEN: 'NAP_TIEN',
  } as const,
  {
    MUA_TAI_KHOAN: { displayName: 'Mua tài khoản' },
    NAP_TIEN: { displayName: 'Nạp tiền' },
  }
);

export default LoaiGiaoDichConstant;
