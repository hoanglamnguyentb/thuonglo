import { PaymentInfo } from '@/configs/payment.config';

export const generateVietQrUrl = ({
  account,
  amount,
  addInfo,
  typeVietQr,
}: {
  account: PaymentInfo;
  amount?: number;
  addInfo?: string;
  typeVietQr: 'compact' | 'compact2' | 'qr_only';
}) => {
  const params = new URLSearchParams();

  if (amount !== undefined) {
    params.append('amount', amount.toString());
  }

  if (addInfo?.trim()) {
    params.append('addInfo', addInfo);
  }

  if (account.accountName?.trim()) {
    params.append('accountName', account.accountName);
  }

  const query = params.toString();

  return `https://img.vietqr.io/image/${account.bankCode}-${account.accountNumber}-${typeVietQr}.png${
    query ? `?${query}` : ''
  }`;
};
