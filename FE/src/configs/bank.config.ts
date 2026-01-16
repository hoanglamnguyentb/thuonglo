import { PaymentInfo } from './payment.config';

export const bankAccounts: PaymentInfo[] = [
  {
    bankName: 'Ngân hàng TMCP Công thương Việt Nam',
    bankCode: 'ICB',
    bankBin: '970415',
    bankShortName: 'VietinBank',
    accountNumber: '104885980214',
    accountName: 'TRẦN NHẬT KHIÊM',
  },
  {
    bankName: 'Ngân hàng TMCP Việt Nam Thịnh Vượng',
    bankCode: 'VPB',
    bankBin: '970432',
    bankShortName: 'VPBank',
    accountNumber: '0325211001',
    accountName: 'TRẦN NHẬT KHIÊM',
  },
];
//https://api.vietqr.io/v2/banks
