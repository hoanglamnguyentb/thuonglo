import { createConstant } from './Constant';

export const TrangThaiTinTucConstant = createConstant(
  {
    DRAFT: 'DRAFT',
    PUBLISHED: 'PUBLISHED',
  } as const,
  {
    DRAFT: {
      displayName: 'Nháp',
      color: 'default',
    },
    PUBLISHED: {
      displayName: 'Xuất bản',
      color: 'success',
    },
  }
);
export default TrangThaiTinTucConstant;
