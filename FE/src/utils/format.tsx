export const formatMoney = (value: number) => value.toLocaleString('vi-VN') + 'đ';

export function formatCurrencyVND(value?: number | null): string {
  if (value === null || value === undefined) return '0 ₫';

  return value.toLocaleString('vi-VN', {
    style: 'currency',
    currency: 'VND',
  });
}
