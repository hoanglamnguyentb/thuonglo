import { ApiResponse, PagedList } from '@/types/general';
import { apiService } from '../index';
import axios from 'axios';

/** ================= DTO ================= */
export interface IGiaoDichTrungGianDto {
  id: string;

  maGiaoDich: string;

  tenBenMua?: string;
  uidBenMua?: string;
  facebookBenMua?: string;
  associatedPageIdBenMua?: string;
  avatarBenMua?: string;

  tenBenBan?: string;
  uidBenBan?: string;
  facebookBenBan?: string;
  associatedPageIdBenBan?: string;
  avatarBenBan?: string;

  tenNganHang?: string;
  soTaiKhoan?: string;
  chuTaiKhoan?: string;

  soTien?: number;
  phiTrungGian?: number;
  tongTien?: number;

  noiDungChuyenKhoan?: string;
  ghiChu?: string;
  trangThaiGiaoDich?: string;

  createdDate?: string;
  createdBy?: string;
  lastModifiedDate?: string;
  lastModifiedBy?: string;
  midmanUid?: string;
}

/** ================= CREATE / UPDATE ================= */
export interface IUpsertGiaoDichTrungGianRequest {
  maGiaoDich: string;

  tenBenMua?: string;
  uidBenMua?: string;
  facebookBenMua?: string;

  tenBenBan?: string;
  uidBenBan?: string;
  facebookBenBan?: string;

  tenNganHang?: string;
  soTaiKhoan?: string;
  chuTaiKhoan?: string;

  soTien?: number;
  phiTrungGian?: number;
  tongTien?: number;

  noiDungChuyenKhoan?: string;
  ghiChu?: string;
  trangThaiGiaoDich?: string;
  midmanUid?: string;
}

export interface IUpdateTrangThaiGiaoDichRequest {
  ghiChu?: string;
  trangThaiGiaoDich?: string;
}

/** ================= SEARCH ================= */
export interface IGiaoDichTrungGianSearchRequest {
  pageIndex: number;
  pageSize: number;
  searchText?: string;
  maGiaoDich?: string;
  trangThaiGiaoDich?: string;
  loaiTimKiem?: 'MA_GIAO_DICH' | 'MESSAGE_ID';
}

/** ================= SERVICE ================= */
class GiaoDichTrungGianService {
  private static _instance: GiaoDichTrungGianService;

  public static get instance(): GiaoDichTrungGianService {
    if (!GiaoDichTrungGianService._instance) {
      GiaoDichTrungGianService._instance = new GiaoDichTrungGianService();
    }
    return GiaoDichTrungGianService._instance;
  }

  /** Create */
  public async create(
    model: IUpsertGiaoDichTrungGianRequest
  ): Promise<ApiResponse<IGiaoDichTrungGianDto>> {
    try {
      return await apiService.post<IGiaoDichTrungGianDto>('/GiaoDichTrungGian/Create', model);
    } catch (error) {
      throw error;
    }
  }

  /** Update */
  public async update(
    id: string,
    model: IUpsertGiaoDichTrungGianRequest
  ): Promise<ApiResponse<IGiaoDichTrungGianDto>> {
    try {
      return await apiService.put<IGiaoDichTrungGianDto>(`/GiaoDichTrungGian/Update/${id}`, model);
    } catch (error) {
      throw error;
    }
  }

  /** Get by id */
  public async get(id: string): Promise<ApiResponse<IGiaoDichTrungGianDto>> {
    try {
      return await apiService.get<IGiaoDichTrungGianDto>(`/GiaoDichTrungGian/Get/${id}`);
    } catch (error) {
      throw error;
    }
  }

  /** Get by mã giao dịch */
  public async getByMaGiaoDich(maGiaoDich: string): Promise<ApiResponse<IGiaoDichTrungGianDto>> {
    try {
      return await apiService.get<IGiaoDichTrungGianDto>(
        `/GiaoDichTrungGian/GetByMaGiaoDich?maGiaoDich=${maGiaoDich}`
      );
    } catch (error) {
      throw error;
    }
  }

  /** Get list (paging) */
  public async getList(
    search: IGiaoDichTrungGianSearchRequest
  ): Promise<ApiResponse<PagedList<IGiaoDichTrungGianDto>>> {
    try {
      return await apiService.post<PagedList<IGiaoDichTrungGianDto>>(
        '/GiaoDichTrungGian/GetList',
        search
      );
    } catch (error) {
      throw error;
    }
  }

  /** Delete */
  public async delete(id: string): Promise<ApiResponse> {
    try {
      return await apiService.delete(`/GiaoDichTrungGian/Delete/${id}`);
    } catch (error) {
      throw error;
    }
  }

  /** Update trạng thái*/
  public async updateTrangThai(
    id: string,
    model: IUpdateTrangThaiGiaoDichRequest
  ): Promise<ApiResponse<IGiaoDichTrungGianDto>> {
    try {
      return await apiService.put<IGiaoDichTrungGianDto>(
        `/GiaoDichTrungGian/UpdateTrangThai/${id}`,
        model
      );
    } catch (error) {
      throw error;
    }
  }

  /** Download QR image */
  public async downloadQR(id: string): Promise<Blob> {
    return apiService.postBlob(`/GiaoDichTrungGian/DownloadQR/${id}`, {});
  }
}

/** Export singleton */
const giaoDichTrungGianService = GiaoDichTrungGianService.instance;
export default giaoDichTrungGianService;
