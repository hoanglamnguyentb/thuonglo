import { ApiResponse, Dictionary, DropdownOption, PagedList } from '@/types/general';
import { apiService } from '../index';
import { MediaItem } from '../upload.service';

export interface ITaiKhoanDto {
  // ===== Core =====
  id: string;
  code: string;

  gameId: number;
  gameCode?: string;

  trangThai?: string;

  giaGoc: number;
  giaKhuyenMai?: number;
  moTa?: string;

  // ===== Thông tin bàn giao (admin only) =====
  loginUserEncrypted?: string;
  loginPasswordEncrypted?: string;
  emailEncrypted?: string;
  emailPasswordEncrypted?: string;

  // Decrypted fields
  loginUser?: string;
  loginPassword?: string;
  email?: string;
  emailPassword?: string;
  thongTinKhac?: string;

  // ===== Quản lý =====
  nguoiMuaId?: string;
  thoiDiemBan?: string;
  daTraThongTin: boolean;
  thoiDiemGiuCho?: string;
  donHangGiuChoId?: string;

  // ===== Thông tin chung =====
  thongTinChiTiet?: string;
  loaiTaiKhoan?: string;
  skinDao?: number;
  skinSung?: number;

  // ===== Valorant =====
  platForm?: string;
  khuVuc?: string;
  rank?: string;
  level?: number;
  vp?: number;
  battlePass?: number;

  // ===== Delta Force =====
  levelChienDich?: number;
  levelChienTruong?: number;

  // ===== Audit =====
  createdAt?: string;
  createdBy?: string;
  updatedAt?: string;
  updatedBy?: string;

  // ===== Media =====
  thumbnailUrl?: string;
  medias: MediaItem[];
}

export interface IUpsertTaiKhoanRequest {
  // ===== Core =====
  code: string;

  gameId: number;
  gameCode?: string;

  trangThai?: string;

  giaGoc: number;
  giaKhuyenMai?: number;
  moTa?: string;

  // ===== Thông tin chung =====
  thongTinChiTiet?: string;
  loaiTaiKhoan?: string;
  skinDao?: number;
  skinSung?: number;

  // ===== Thông tin bàn giao =====
  loginUser?: string;
  loginPassword?: string;
  email?: string;
  emailPassword?: string;
  thongTinKhac?: string;

  // ===== Valorant =====
  platForm?: string;
  khuVuc?: string;
  rank?: string;
  level?: number;
  vp?: number;
  battlePass?: number;

  // ===== Delta Force =====
  levelChienDich?: number;
  levelChienTruong?: number;

  // ===== Media =====
  medias?: MediaItem[];
}

export interface ITaiKhoanSearchRequest {
  pageIndex: number;
  pageSize: number;
  searchText?: string;
  gameId?: number;
  gameCode?: string;
  trangThai?: string;
  daTraThongTin?: boolean;
  giaTu?: number | undefined;
  giaDen?: number | undefined;
}

export interface ITaiKhoanThongTinBanGiaoDto {
  loginUser?: string;
  loginPassword?: string;
  email?: string;
  emailPassword?: string;
  thongTinKhac?: string;
  code?: string;
  thoiDiemBan?: string;
  maDonHang?: string;
}

class TaiKhoanService {
  private static _instance: TaiKhoanService;

  public static get instance(): TaiKhoanService {
    if (!TaiKhoanService._instance) {
      TaiKhoanService._instance = new TaiKhoanService();
    }
    return TaiKhoanService._instance;
  }

  /** Create */
  public async create(model: IUpsertTaiKhoanRequest): Promise<ApiResponse<ITaiKhoanDto>> {
    try {
      return await apiService.post<ITaiKhoanDto>('/TaiKhoan/Create', model);
    } catch (error) {
      throw error;
    }
  }

  /** Update */
  public async update(
    id: string,
    model: IUpsertTaiKhoanRequest
  ): Promise<ApiResponse<ITaiKhoanDto>> {
    try {
      return await apiService.put<ITaiKhoanDto>(`/TaiKhoan/Update/${id}`, model);
    } catch (error) {
      throw error;
    }
  }

  /** Get by id */
  public async get(id: string): Promise<ApiResponse<ITaiKhoanDto>> {
    try {
      return await apiService.get<ITaiKhoanDto>(`/TaiKhoan/Get/${id}`);
    } catch (error) {
      throw error;
    }
  }

  /** Get by code */
  public async getByCode(tkCode: string): Promise<ApiResponse<ITaiKhoanDto>> {
    try {
      return await apiService.get<ITaiKhoanDto>(`/TaiKhoan/GetDetailByCode?code=${tkCode}`);
    } catch (error) {
      throw error;
    }
  }

  /** Get list (paging) */
  public async getList(
    search: ITaiKhoanSearchRequest
  ): Promise<ApiResponse<PagedList<ITaiKhoanDto>>> {
    try {
      return await apiService.post<PagedList<ITaiKhoanDto>>('/TaiKhoan/GetList', search);
    } catch (error) {
      throw error;
    }
  }

  /** Get list (paging) */
  public async getListPublish(
    search: ITaiKhoanSearchRequest
  ): Promise<ApiResponse<PagedList<ITaiKhoanDto>>> {
    try {
      return await apiService.post<PagedList<ITaiKhoanDto>>('/TaiKhoan/getListPublish', search);
    } catch (error) {
      throw error;
    }
  }

  public async getByIds(ids: string[]): Promise<ApiResponse<ITaiKhoanDto[]>> {
    try {
      return await apiService.post<ITaiKhoanDto[]>('/TaiKhoan/GetByIds', ids);
    } catch (error) {
      throw error;
    }
  }

  /** Delete */
  public async delete(id: string): Promise<ApiResponse> {
    try {
      return await apiService.delete(`/TaiKhoan/Delete/${id}`);
    } catch (error) {
      throw error;
    }
  }

  public async getDropdowns(): Promise<ApiResponse<Dictionary<DropdownOption[]>>> {
    try {
      const response = await apiService.get<Dictionary<DropdownOption[]>>(`/TaiKhoan/GetDropdowns`);
      return response;
    } catch (error) {
      throw error;
    }
  }

  /** Get Related */
  public async getRelated(id: string): Promise<ApiResponse<ITaiKhoanDto[]>> {
    try {
      return await apiService.get<ITaiKhoanDto[]>(`/TaiKhoan/GetRelated/${id}`);
    } catch (error) {
      throw error;
    }
  }

  /** Nhận thông tin sau thanh toán*/
  public async getThongTinTaiKhoan(id: string): Promise<ApiResponse<ITaiKhoanThongTinBanGiaoDto>> {
    try {
      return await apiService.post<ITaiKhoanThongTinBanGiaoDto>(
        `/TaiKhoan/GetThongTinTaiKhoan/${id}`
      );
    } catch (error) {
      throw error;
    }
  }

  public async markDaTraThongTin(id: string): Promise<ApiResponse<boolean>> {
    try {
      return await apiService.put<boolean>(`/TaiKhoan/MarkDaTraThongTin/${id}`);
    } catch (error) {
      throw error;
    }
  }
}

const taiKhoanService = TaiKhoanService.instance;
export default taiKhoanService;
