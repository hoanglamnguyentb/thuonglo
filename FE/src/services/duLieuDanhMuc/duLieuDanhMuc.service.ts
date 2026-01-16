import { ApiResponse, PagedList } from '@/types/general';
import { apiService } from '../index';

export interface IDM_DuLieuDanhMucDto {
  id?: string;
  groupId?: string | null;
  name?: string | null;
  code?: string | null;
  note?: string | null;
  priority?: number | null;
  donViId?: string | null;
  duongDanFile?: string | null;
  noiDung?: string | null;
  fileDinhKem?: string | null;
  isCheck?: boolean;
}

export interface IUpsertDM_DuLieuDanhMucRequest {
  groupId?: string | null;
  name?: string | null;
  code?: string | null;
  note?: string | null;
  priority?: number | null;
  donViId?: string | null;
  duongDanFile?: string | null;
  noiDung?: string | null;
  fileDinhKem?: string | null;
  isCheck?: boolean;
}

export interface IDM_DuLieuDanhMucSearchRequest {
  pageIndex: number;
  pageSize: number;
  name?: string;
  code?: string;
  groupId?: string;
}

class DuLieuDanhMucService {
  private static _instance: DuLieuDanhMucService;
  public static get instance(): DuLieuDanhMucService {
    if (!DuLieuDanhMucService._instance) {
      DuLieuDanhMucService._instance = new DuLieuDanhMucService();
    }
    return DuLieuDanhMucService._instance;
  }
  public async create(
    model: IUpsertDM_DuLieuDanhMucRequest
  ): Promise<ApiResponse<IDM_DuLieuDanhMucDto>> {
    try {
      const response = await apiService.post<IDM_DuLieuDanhMucDto>(
        `/DM_DuLieuDanhMuc/Create`,
        model
      );
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async update(
    model: IUpsertDM_DuLieuDanhMucRequest
  ): Promise<ApiResponse<IDM_DuLieuDanhMucDto>> {
    try {
      const response = await apiService.put<IDM_DuLieuDanhMucDto>(
        `/DM_DuLieuDanhMuc/Update`,
        model
      );
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async get(id: string): Promise<ApiResponse<IDM_DuLieuDanhMucDto>> {
    try {
      const response = await apiService.get<IDM_DuLieuDanhMucDto>(`/DM_DuLieuDanhMuc/Get/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async getData(
    search: IDM_DuLieuDanhMucSearchRequest
  ): Promise<ApiResponse<PagedList<IDM_DuLieuDanhMucDto>>> {
    try {
      const response = await apiService.post<PagedList<IDM_DuLieuDanhMucDto>>(
        `/DM_DuLieuDanhMuc/GetData`,
        search
      );
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async delete(id: string): Promise<ApiResponse> {
    try {
      const response = await apiService.delete(`/DM_DuLieuDanhMuc/Delete/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async exportExcel(search: IDM_DuLieuDanhMucSearchRequest): Promise<ApiResponse> {
    try {
      const response = await apiService.post(`/DM_DuLieuDanhMuc/Export`, search);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async getDropdown(groupCode: string): Promise<ApiResponse> {
    try {
      const response = await apiService.get(`/DM_DuLieuDanhMuc/GetDropdown/${groupCode}`);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async getDropdownCode(groupCode: string): Promise<ApiResponse> {
    try {
      const response = await apiService.get(`/DM_DuLieuDanhMuc/GetDropdownCode/${groupCode}`);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async getListDataByGroupCode(
    groupCode: string
  ): Promise<ApiResponse<IDM_DuLieuDanhMucDto[]>> {
    try {
      const response = await apiService.get<IDM_DuLieuDanhMucDto[]>(
        `/DM_DuLieuDanhMuc/GetListDataByGroupCode/${groupCode}`
      );
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async getAllByGroupCode(groupCode: string): Promise<ApiResponse<IDM_DuLieuDanhMucDto[]>> {
    try {
      const response = await apiService.get<IDM_DuLieuDanhMucDto[]>(
        `/DM_DuLieuDanhMuc/GetAllByGroupCode/${groupCode}`
      );
      return response;
    } catch (error) {
      throw error;
    }
  }
}

const duLieuDanhMucService = DuLieuDanhMucService.instance;
export default duLieuDanhMucService;
