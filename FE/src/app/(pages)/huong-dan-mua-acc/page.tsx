import Container from '../components/container/Container';
import ContainerFluid from '../components/container/ContainerFluid';
import H2 from '../components/typography/H2';

const HuongDanMuaAccPage = () => {
  return (
    <>
      <ContainerFluid img="/img/BG7.png">
        <Container className="py-4">
          <H2 className="mb-4">HƯỚNG DẪN MUA ACC</H2>
          <div className="space-y-15">
            <div>
              <div className="text-primary text-lg sm:text-2xl uppercase font-semibold">Bước 1</div>
              <p className="mt-2 mb-3">
                Tìm kiếm và truy cập sản phẩm bạn muốn mua. Nhấn MUA NGAY hoặc CHI TIẾT để xem thông
                tin acc bạn muốn mua.
              </p>
              <img src="/img/huong-dan.png" className="w-full rounded-lg" alt="" />
            </div>
            <div>
              <div className="text-primary text-lg sm:text-2xl uppercase font-semibold">Bước 2</div>
              <p className="mt-2 mb-3">
                Tìm kiếm và truy cập sản phẩm bạn muốn mua. Nhấn MUA NGAY hoặc CHI TIẾT để xem thông
                tin acc bạn muốn mua.
              </p>
              <img src="/img/huong-dan.png" className="w-full rounded-lg" alt="" />
            </div>
            <div>
              <div className="text-primary text-lg sm:text-2xl uppercase font-semibold">Bước 3</div>
              <p className="mt-2 mb-3">
                Tìm kiếm và truy cập sản phẩm bạn muốn mua. Nhấn MUA NGAY hoặc CHI TIẾT để xem thông
                tin acc bạn muốn mua.
              </p>
              <img src="/img/huong-dan.png" className="w-full rounded-lg" alt="" />
            </div>
            <div>
              <div className="text-primary text-lg sm:text-2xl uppercase font-semibold">Bước 4</div>
              <p className="mt-2 mb-3">
                Tìm kiếm và truy cập sản phẩm bạn muốn mua. Nhấn MUA NGAY hoặc CHI TIẾT để xem thông
                tin acc bạn muốn mua.
              </p>
              <img src="/img/huong-dan.png" className="w-full rounded-lg" alt="" />
            </div>
          </div>
        </Container>
      </ContainerFluid>
    </>
  );
};

export default HuongDanMuaAccPage;
