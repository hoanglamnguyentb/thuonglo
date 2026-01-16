import { ApiResponse, DropdownOption, PagedList } from '@/types/general';
import { apiService } from '../index';

export interface IRoleDto {
  id: string;
  name: string | null;
  code: string | null;
  type: string | null;
  isActive: boolean;
  departmentId?: string;
  isRoleChinh: boolean;
}

export interface IUpsertRoleRequest {
  id: string | null;
  name: string | null;
  code: string | null;
  type: string | null;
  isActive: boolean;
  departmentId?: string;
  isRoleChinh: boolean;
}

export interface IRoleSearchRequest {
  name?: string;
  code?: string;
  isShow?: boolean;
  departmentId?: string;
  isRoleChinh?: boolean;
  pageIndex?: number;
  pageSize?: number;
  saerchText?: string;
}

class RoleService {
  private static _instance: RoleService;

  public static get instance(): RoleService {
    if (!RoleService._instance) {
      RoleService._instance = new RoleService();
    }
    return RoleService._instance;
  }
  public async create(model: IUpsertRoleRequest): Promise<ApiResponse<IRoleDto>> {
    try {
      const response = await apiService.post<IRoleDto>(`/Role/Create`, model);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async update(model: IUpsertRoleRequest): Promise<ApiResponse<IRoleDto>> {
    try {
      const response = await apiService.put<IRoleDto>(`/Role/Update`, model);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async switchActiveRole(id: string): Promise<ApiResponse<IRoleDto>> {
    try {
      const response = await apiService.put<IRoleDto>(`/Role/SwitchActiveRole/${id}`, null);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async get(id: string): Promise<ApiResponse<IRoleDto>> {
    try {
      const response = await apiService.get<IRoleDto>(`/Role/Get/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async getData(search: IRoleSearchRequest): Promise<ApiResponse<PagedList<IRoleDto>>> {
    try {
      const response = await apiService.post<PagedList<IRoleDto>>(`/Role/GetData`, search);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async delete(id: string): Promise<ApiResponse> {
    try {
      const response = await apiService.delete(`/Role/Delete/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async getRole(id: string): Promise<ApiResponse<IRoleDto[]>> {
    try {
      const response = await apiService.post<IRoleDto[]>(`/Role/GetRole/${id}`, null);
      return response;
    } catch (error) {
      throw error;
    }
  }

  // public async saveConfigureOperation(model: RoleOperationMultiRequestType): Promise<ApiResponse> {
  //   try {
  //     const response = await apiService.post(`/Role/SaveConfigureOperation?model=${model}`, null);
  //     return response;
  //   } catch (error) {
  //     throw error;
  //   }
  // }

  public async getDropVaiTro(selected?: string): Promise<ApiResponse<DropdownOption[]>> {
    try {
      const response = await apiService.post<DropdownOption[]>(
        `/Role/GetDropVaiTro?selected=${selected}`,
        null
      );
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async getDropDownVaiTroIds(selected?: string): Promise<ApiResponse<DropdownOption[]>> {
    try {
      const response = await apiService.post<DropdownOption[]>(
        `/Role/GetDropDownVaiTroIds?selected=${selected}`,
        null
      );
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async getDropdownId(): Promise<ApiResponse<DropdownOption[]>> {
    try {
      const response = await apiService.get<DropdownOption[]>(`/Role/GetDropdownId`);
      return response;
    } catch (error) {
      throw error;
    }
  }
}

const roleService = RoleService.instance;
export default roleService;
