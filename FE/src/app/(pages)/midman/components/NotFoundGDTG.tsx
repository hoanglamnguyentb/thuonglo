import React from 'react';
import Container from '../../components/container/Container';

const NotFoundGDTG = () => {
  return (
    <Container>
      <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
        {/* 404 */}
        <div className="relative">
          <div className="text-[120px] font-extrabold text-green-500 leading-none">404</div>
          <div className="mx-auto mt-2 h-2 w-40 rounded-full bg-green-200" />
        </div>

        {/* Title */}
        <h2 className="my-6! text-2xl font-semibold text-white mb-3">Không tìm thấy giao dịch</h2>

        {/* Description */}
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/60">
          Chúng tôi không tìm thấy bất kỳ giao dịch nào khớp với thông tin bạn cung cấp. Giao dịch
          có thể đã bị xóa, hết hạn hoặc ID có thể không chính xác. Nếu bạn nghi ngờ đây là một giao
          dịch lừa đảo hãy gọi ngay hotline để kịp thời xử lý!
        </p>
      </div>
    </Container>
  );
};

export default NotFoundGDTG;
