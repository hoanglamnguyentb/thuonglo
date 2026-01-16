import { ApiResponse, PagedList } from '@/types/general';
import { apiService } from '../index';

export interface IOperationDto {
  moduleId: string | null;
  id?: string | null;
  code?: string | null;
  name?: string | null;
  url?: string | null;
  order?: number | null;
  isShow?: boolean | null;
  css?: string | null;
  isAccess: boolean;
}

export interface IUpsertOperationRequest {
  moduleId: string | null;
  id?: string | null;
  code?: string | null;
  name?: string | null;
  url?: string | null;
  order?: number | null;
  isShow?: boolean | null;
  css?: string | null;
}

export interface IOperationSearchRequest {
  name?: string;
  code?: string;
  isShow?: boolean;
  moduleId: string | null;
  pageIndex: number;
  pageSize: number;
  searchText?: string;
}

class OperationService {
  private static _instance: OperationService;
  public static get instance(): OperationService {
    if (!OperationService._instance) {
      OperationService._instance = new OperationService();
    }
    return OperationService._instance;
  }
  public async create(model: IUpsertOperationRequest): Promise<ApiResponse<IOperationDto>> {
    try {
      const response = await apiService.post<IOperationDto>(`/Operation/Create`, model);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async update(model: IUpsertOperationRequest): Promise<ApiResponse<IOperationDto>> {
    try {
      const response = await apiService.put<IOperationDto>(`/Operation/Update`, model);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async get(id: string): Promise<ApiResponse<IOperationDto>> {
    try {
      const response = await apiService.get<IOperationDto>(`/Operation/Get/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async getData(
    search: IOperationSearchRequest
  ): Promise<ApiResponse<PagedList<IOperationDto>>> {
    try {
      const response = await apiService.post<PagedList<IOperationDto>>(
        `/Operation/GetData`,
        search
      );
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async delete(id: string): Promise<ApiResponse> {
    try {
      const response = await apiService.delete(`/Operation/Delete/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  }

  // public async getMenu(): Promise<ApiResponse<MenuDataType[]>> {
  //   try {
  //     const response = await apiService.post<MenuDataType[]>(`/Operation/GetMenu`, null);
  //     return response;
  //   } catch (error) {
  //     throw error;
  //   }
  // }

  // public async getConfigOperation(roleId: string): Promise<ApiResponse<ModuleMenuDTOType[]>> {
  //   try {
  //     const response = await apiService.post<ModuleMenuDTOType[]>(
  //       `/Operation/GetConfigOperation?roleId=${roleId}`,
  //       null
  //     );
  //     return response;
  //   } catch (error) {
  //     throw error;
  //   }
  // }

  public async getBreadcrumb(): Promise<ApiResponse<any>> {
    try {
      const response = await apiService.get<any>(`/Operation/GetBreadcrumb`);
      return response;
    } catch (error) {
      throw error;
    }
  }
}

const operationService = OperationService.instance;
export default operationService;
