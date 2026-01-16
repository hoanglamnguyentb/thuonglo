import { ApiResponse, PagedList } from '@/types/general';
import { apiService } from '../index';

export interface IDM_NhomDanhMuccDto {
  id?: string;
  groupCode?: string | null;
  groupName?: string | null;
}

export interface IUpsertDM_NhomDanhMucRequest {
  groupCode?: string;
  groupName?: string;
}

export interface IDM_NhomDanhMuccSearchRequest {
  groupCode?: string;
  groupName?: string;
}

class NhomDanhMucService {
  private static _instance: NhomDanhMucService;
  public static get instance(): NhomDanhMucService {
    if (!NhomDanhMucService._instance) {
      NhomDanhMucService._instance = new NhomDanhMucService();
    }
    return NhomDanhMucService._instance;
  }

  public async create(
    model: IUpsertDM_NhomDanhMucRequest
  ): Promise<ApiResponse<IDM_NhomDanhMuccDto>> {
    try {
      const response = await apiService.post<IDM_NhomDanhMuccDto>(`/DM_NhomDanhMuc/Create`, model);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async update(
    id: string,
    model: IUpsertDM_NhomDanhMucRequest
  ): Promise<ApiResponse<IDM_NhomDanhMuccDto>> {
    try {
      const response = await apiService.put<IDM_NhomDanhMuccDto>(
        `/DM_NhomDanhMuc/Update/${id}`,
        model
      );
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async get(id: string): Promise<ApiResponse<IDM_NhomDanhMuccDto>> {
    try {
      const response = await apiService.get<IDM_NhomDanhMuccDto>(`/DM_NhomDanhMuc/Get/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async getData(
    search: IDM_NhomDanhMuccSearchRequest
  ): Promise<ApiResponse<PagedList<IDM_NhomDanhMuccDto>>> {
    try {
      const response = await apiService.post<PagedList<IDM_NhomDanhMuccDto>>(
        `/DM_NhomDanhMuc/GetData`,
        search
      );
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async delete(id: string): Promise<ApiResponse> {
    try {
      const response = await apiService.delete(`/DM_NhomDanhMuc/Delete/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async getDanhSachDanhMuc(): Promise<ApiResponse<IDM_NhomDanhMuccDto[]>> {
    try {
      const response = await apiService.get<IDM_NhomDanhMuccDto[]>(
        `/DM_NhomDanhMuc/GetDanhSachDanhMuc`
      );
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async exportExcel(search: IDM_NhomDanhMuccSearchRequest): Promise<ApiResponse> {
    try {
      const response = await apiService.post(`/DM_NhomDanhMuc/Export`, search);
      return response;
    } catch (error) {
      throw error;
    }
  }
}

const nhomDanhMucService = NhomDanhMucService.instance;
export default nhomDanhMucService;
