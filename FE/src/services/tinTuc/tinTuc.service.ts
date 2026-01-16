import { ApiResponse, PagedList } from '@/types/general';
import { apiService } from '../index';
import { MediaItem } from '../upload.service';

/** DTO */
export interface ITinTucDto {
  id: string;
  slug?: string;
  tieuDe?: string;
  noiDung?: string;
  anhBia?: string;
  tacGia?: string;
  trangThai?: string;
  thoiGianXuatBan: string;
  gameId?: string;
  createdBy?: string;
  medias: MediaItem[];
  createdDate?: Date;
  loaiTinTuc?: string;
}

/** Create / Update */
export interface IUpsertTinTucRequest {
  slug?: string;
  tieuDe?: string;
  noiDung?: string;
  anhBia?: string;
  tacGia?: string;
  trangThai?: string;
  thoiGianXuatBan: string;
  gameId?: string;
  loaiTinTuc?: string;
}

/** Search */
export interface ITinTucSearchRequest {
  pageIndex: number;
  pageSize: number;
  searchText?: string;
  trangThai?: string;
  gameId?: string;
  loaiTinTuc?: string;
}

/** Service */
class TinTucService {
  private static _instance: TinTucService;

  public static get instance(): TinTucService {
    if (!TinTucService._instance) {
      TinTucService._instance = new TinTucService();
    }
    return TinTucService._instance;
  }

  /** Create */
  public async create(model: IUpsertTinTucRequest): Promise<ApiResponse<ITinTucDto>> {
    try {
      return await apiService.post<ITinTucDto>('/TinTuc/Create', model);
    } catch (error) {
      throw error;
    }
  }

  /** Update */
  public async update(id: string, model: IUpsertTinTucRequest): Promise<ApiResponse<ITinTucDto>> {
    try {
      return await apiService.put<ITinTucDto>(`/TinTuc/Update/${id}`, model);
    } catch (error) {
      throw error;
    }
  }

  /** Get by id */
  public async get(id: string): Promise<ApiResponse<ITinTucDto>> {
    try {
      return await apiService.get<ITinTucDto>(`/TinTuc/Get/${id}`);
    } catch (error) {
      throw error;
    }
  }

  /** Get by slug */
  public async getBySlug(slug: string): Promise<ApiResponse<ITinTucDto>> {
    try {
      return await apiService.get<ITinTucDto>(`/TinTuc/GetBySlug/${slug}`);
    } catch (error) {
      throw error;
    }
  }

  /** Get list (paging) */
  public async getList(search: ITinTucSearchRequest): Promise<ApiResponse<PagedList<ITinTucDto>>> {
    try {
      return await apiService.post<PagedList<ITinTucDto>>('/TinTuc/GetList', search);
    } catch (error) {
      throw error;
    }
  }

  /** Get list (paging) */
  public async getListPublish(
    search: ITinTucSearchRequest
  ): Promise<ApiResponse<PagedList<ITinTucDto>>> {
    try {
      return await apiService.post<PagedList<ITinTucDto>>('/TinTuc/GetListPublish', search);
    } catch (error) {
      throw error;
    }
  }

  /** Delete */
  public async delete(id: string): Promise<ApiResponse> {
    try {
      return await apiService.delete(`/TinTuc/Delete/${id}`);
    } catch (error) {
      throw error;
    }
  }

  /** Get Related */
  public async getRelated(id: string): Promise<ApiResponse<ITinTucDto[]>> {
    try {
      return await apiService.get<ITinTucDto[]>(`/TinTuc/GetRelated/${id}`);
    } catch (error) {
      throw error;
    }
  }
}

const tinTucService = TinTucService.instance;
export default tinTucService;
