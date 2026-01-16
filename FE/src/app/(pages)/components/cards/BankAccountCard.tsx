import { BankFilled } from '@ant-design/icons';
import QrImage from '../QrImage';
import { PaymentInfo } from '@/configs/payment.config';
import { facebookFanpage } from '@/configs/facebook.config';

interface Props {
  account: PaymentInfo;
}

const BankAccountCard = ({ account }: Props) => {
  return (
    <div className="border border-primary rounded-xl bg-black p-7 text-center hover:shadow-red-600/30 hover:shadow-lg transition max-w-[396px]">
      {/* QR */}
      <div className="mb-4">
        <QrImage
          account={account}
          typeVietQr={'compact'}
          className="w-full"
          avatarSrc={facebookFanpage[0].avatar}
          preview={false}
        ></QrImage>
      </div>

      {/* Info */}
      <div className="text-white text-lg space-y-1">
        <div>
          <BankFilled className="text-primary!" /> {account.bankShortName}
        </div>
        <div>
          <span className="text-primary">Số TK:</span> {account.accountNumber}
        </div>
        <div>
          <span className="text-primary">Tên TK:</span> {account.accountName}
        </div>
      </div>
    </div>
  );
};

export default BankAccountCard;
