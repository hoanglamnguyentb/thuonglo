import { ApiResponse, DropdownOption, PagedList } from '@/types/general';
import { apiService } from '../index';

export interface IModuleDto {
  id?: string | null;
  code?: string | null;
  link?: string | null;
  name?: string | null;
  order?: number | null;
  isShow?: boolean | null;
  classCss?: string | null;
  styleCss?: string | null;
  url?: string | null;
  allowFilterScope?: boolean | null;
  isMobile?: boolean | null;
  duongDanIcon?: string;
}

export interface IUpsertModuleRequest {
  id?: string | null;
  code?: string | null;
  link?: string | null;
  name?: string | null;
  order?: number | null;
  isShow?: boolean | null;
  classCss?: string | null;
  styleCss?: string | null;
  url?: string | null;
  allowFilterScope?: boolean | null;
  isMobile?: boolean | null;
  fileIcon?: any;
}

export interface IModuleSearchRequest {
  name?: string;
  code?: string;
  isShow?: boolean;
  pageIndex: number;
  pageSize: number;
  searchText?: string;
}

class ModuleService {
  private static _instance: ModuleService;

  public static get instance(): ModuleService {
    if (!ModuleService._instance) {
      ModuleService._instance = new ModuleService();
    }
    return ModuleService._instance;
  }
  public async create(model: IUpsertModuleRequest): Promise<ApiResponse<IModuleDto>> {
    try {
      const response = await apiService.post<IModuleDto>(`/Module/Create`, model);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async update(id: string, model: IUpsertModuleRequest): Promise<ApiResponse<IModuleDto>> {
    try {
      const response = await apiService.put<IModuleDto>(`/Module/Update/${id}`, model);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async get(id: string): Promise<ApiResponse<IModuleDto>> {
    try {
      const response = await apiService.get<IModuleDto>(`/Module/Get/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async getData(search: IModuleSearchRequest): Promise<ApiResponse<PagedList<IModuleDto>>> {
    try {
      const response = await apiService.post<PagedList<IModuleDto>>(`/Module/GetData`, search);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async delete(id: string): Promise<ApiResponse> {
    try {
      const response = await apiService.delete(`/Module/Delete/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async getDropModule(selected?: string): Promise<ApiResponse<DropdownOption[]>> {
    try {
      const response = await apiService.post<DropdownOption[]>(
        `/Module/GetDropModule?selected=${selected}`,
        null
      );
      return response;
    } catch (error) {
      throw error;
    }
  }

  // public async getModuleGroupData(roleId: string): Promise<ApiResponse<ModuleGroupType[]>> {
  //   try {
  //     const response = await apiService.get<ModuleGroupType[]>(
  //       `/Module/GetModuleGroupData?roleId=${roleId}`
  //     );
  //     return response;
  //   } catch (error) {
  //     throw error;
  //   }
  // }
}

const moduleService = ModuleService.instance;
export default moduleService;
