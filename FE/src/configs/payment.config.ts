export interface PaymentInfo {
  bankName?: string;
  bankCode?: string;
  bankBin?: string;
  bankShortName?: string;
  accountName: string;
  accountNumber: string;
}

// 1TK
export const paymentInfo: PaymentInfo = {
  bankName: 'Ngân hàng TMCP Công thương Việt Nam',
  bankCode: 'ICB',
  bankBin: '970415',
  bankShortName: 'VietinBank',
  accountName: 'TRAN NHAT KHIEM',
  accountNumber: '104885980214',
};

export const paymentInfoMidman: PaymentInfo = {
  bankName: 'Ngân hàng TMCP Việt Nam Thịnh Vượng',
  bankCode: 'VPB',
  bankBin: '970432',
  bankShortName: 'VPBank',
  accountNumber: '0325211001',
  accountName: 'TRẦN NHẬT KHIÊM',
};

// Nhiều TK
export const paymentAccounts: PaymentInfo[] = [
  {
    bankName: 'Ngân hàng TMCP Công thương Việt Nam',
    bankCode: 'ICB',
    bankBin: '970415',
    bankShortName: 'VietinBank',
    accountName: 'TRAN NHAT KHIEM',
    accountNumber: '104885980214',
  },
];
//https://api.vietqr.io/v2/banks
