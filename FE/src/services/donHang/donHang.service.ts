import { ApiResponse, Dictionary, DropdownOption, PagedList } from '@/types/general';
import { apiService } from '../index';
import { ITaiKhoanDto, ITaiKhoanSearchRequest } from '../taiKhoan/taiKhoan.service';

export interface IDonHangDto {
  id: string;
  nguoiMuaId: string;
  nguoiMuaTen: string;
  nguoiMuaTaiKhoan: string;
  tongTien: number;
  trangThai?: string;
  maDonHang?: string;
  thoiDiemThanhToan?: string;
  loaiGiaoDich?: string;
  phuongThucThanhToan?: string;
  maGiaoDich?: string;
  createdDate?: string;
  createdBy?: string;
  lastModifiedDate?: string;
  lastModifiedBy?: string;
  qrUrl?: string;
  chiTiets?: IDonHangChiTietDto[];
  expireAt: string;
}

export interface IDonHangChiTietDto {
  id: string;
  donHangId: string;
  taiKhoanId: string;
  gia: number;
  taiKhoanCode?: string;
}

export interface IUpsertDonHangRequest {
  taiKhoanIds?: string[];
  phuongThucThanhToan: string;
  soTien: number;
  referralCode?: string;
}

export interface IDonHangSearchRequest {
  pageIndex: number;
  pageSize: number;
  searchText?: string;
  maDonHang?: string;
  maGiaoDich?: string;
  loaiGiaoDich?: string;
  trangThai?: string;
  nguoiMuaId?: string;
  nguoiMuaTen?: string;
  nguoiMuaTaiKhoan?: string;
}

class DonHangService {
  private static _instance: DonHangService;

  public static get instance(): DonHangService {
    if (!DonHangService._instance) {
      DonHangService._instance = new DonHangService();
    }
    return DonHangService._instance;
  }

  /** Create */
  public async create(model: IUpsertDonHangRequest): Promise<ApiResponse<IDonHangDto>> {
    try {
      return await apiService.post<IDonHangDto>('/DonHang/Create', model);
    } catch (error) {
      throw error;
    }
  }

  /** Update */
  public async update(id: string, model: IUpsertDonHangRequest): Promise<ApiResponse<IDonHangDto>> {
    try {
      return await apiService.put<IDonHangDto>(`/DonHang/Update/${id}`, model);
    } catch (error) {
      throw error;
    }
  }

  /** Get by id */
  public async get(id: string): Promise<ApiResponse<IDonHangDto>> {
    try {
      return await apiService.get<IDonHangDto>(`/DonHang/Get/${id}`);
    } catch (error) {
      throw error;
    }
  }

  /** Get by code */
  public async getByCode(tkCode: string): Promise<ApiResponse<IDonHangDto>> {
    try {
      return await apiService.get<IDonHangDto>(`/DonHang/GetDetailByCode?code=${tkCode}`);
    } catch (error) {
      throw error;
    }
  }

  /** Get list (paging) */
  public async getList(
    search: IDonHangSearchRequest
  ): Promise<ApiResponse<PagedList<IDonHangDto>>> {
    try {
      return await apiService.post<PagedList<IDonHangDto>>('/DonHang/GetList', search);
    } catch (error) {
      throw error;
    }
  }

  /** Get by user */
  public async getByUser(
    search: IDonHangSearchRequest
  ): Promise<ApiResponse<PagedList<IDonHangDto>>> {
    try {
      return await apiService.post<PagedList<IDonHangDto>>('/DonHang/getByUser', search);
    } catch (error) {
      throw error;
    }
  }

  public async getByIds(ids: string[]): Promise<ApiResponse<IDonHangDto[]>> {
    try {
      return await apiService.post<IDonHangDto[]>('/DonHang/GetByIds', ids);
    } catch (error) {
      throw error;
    }
  }

  /** Delete */
  public async delete(id: string): Promise<ApiResponse> {
    try {
      return await apiService.delete(`/DonHang/Delete/${id}`);
    } catch (error) {
      throw error;
    }
  }

  public async getDropdowns(): Promise<ApiResponse<Dictionary<DropdownOption[]>>> {
    try {
      const response = await apiService.get<Dictionary<DropdownOption[]>>(`/DonHang/GetDropdowns`);
      return response;
    } catch (error) {
      throw error;
    }
  }

  /** Get detail by ma don hang */
  public async getDetailByMaDonHang(maDonHang: string): Promise<ApiResponse<IDonHangDto[]>> {
    try {
      return await apiService.get<IDonHangDto[]>(`/DonHang/GetDetailByMaDonHang/${maDonHang}`);
    } catch (error) {
      throw error;
    }
  }

  /** Create */
  public async taoGiaoDichNapTien(model: IUpsertDonHangRequest): Promise<ApiResponse<IDonHangDto>> {
    try {
      return await apiService.post<IDonHangDto>('/DonHang/TaoGiaoDichNapTien', model);
    } catch (error) {
      throw error;
    }
  }

  /** Create */
  public async taoGiaoDichMuaTaiKhoan(
    model: IUpsertDonHangRequest
  ): Promise<ApiResponse<IDonHangDto>> {
    try {
      return await apiService.post<IDonHangDto>('/DonHang/TaoGiaoDichMuaTaiKhoan', model);
    } catch (error) {
      throw error;
    }
  }

  /** Get list (paging) */
  public async getListTaiKhoanDaMua(
    search: ITaiKhoanSearchRequest
  ): Promise<ApiResponse<PagedList<ITaiKhoanDto>>> {
    try {
      return await apiService.post<PagedList<ITaiKhoanDto>>(
        '/DonHang/GetListTaiKhoanDaMua',
        search
      );
    } catch (error) {
      throw error;
    }
  }

  /** Huỷ thanh toán */
  public async huyThanhToan(id: string): Promise<ApiResponse> {
    try {
      return await apiService.post(`/DonHang/HuyThanhToan/${id}`);
    } catch (error) {
      throw error;
    }
  }

  /** Huỷ thanh toán */
  public async hoanThanh(id: string): Promise<ApiResponse> {
    try {
      return await apiService.post(`/DonHang/hoanThanh/${id}`);
    } catch (error) {
      throw error;
    }
  }

  /** Fake thanh toán */
  public async fakeThanhToanThanhCong(id: string): Promise<ApiResponse> {
    try {
      return await apiService.post(`/DonHang/FakeThanhToanThanhCong/${id}`);
    } catch (error) {
      throw error;
    }
  }
}

const donHangService = DonHangService.instance;
export default donHangService;
