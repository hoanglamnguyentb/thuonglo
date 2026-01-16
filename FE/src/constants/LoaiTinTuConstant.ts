import { createConstant } from './Constant';

const LoaiTinTuConstant = createConstant(
  {
    NEWS: 'NEWS',
    FAQ: 'FAQ',
  } as const,
  {
    NEWS: { displayName: 'Tin tức' },
    FAQ: { displayName: 'Câu hỏi thường gặp' },
  }
);

export default LoaiTinTuConstant;
