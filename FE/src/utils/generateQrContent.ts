import { IGiaoDichTrungGianDto } from '@/services/giaoDichTrungGian/giaoDichTrungGian.service';
import { formatCurrencyVND } from './format';

export function generateQrContent(dto: IGiaoDichTrungGianDto): string {
  const maCheck = dto.maGiaoDich ?? dto.id;
  const domain = process.env.NEXT_PUBLIC_DOMAIN ?? '';

  return [
    `Số tiền: ${formatCurrencyVND(dto.soTien)}`,
    `Nội dung: ${dto.noiDungChuyenKhoan ?? `GD trung gian - ${maCheck}`}`,
    `Số TK: ${dto.soTaiKhoan ?? '---'}`,
    `Chủ TK: ${dto.chuTaiKhoan ?? '---'}`,
    `Mã check: ${maCheck}`,
    `Check tại ${domain}/check/${maCheck}`,
  ].join('\n');
}
