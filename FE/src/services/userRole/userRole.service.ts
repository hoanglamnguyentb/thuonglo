import { ApiResponse, PagedList } from '@/types/general';
import { apiService } from '../index';

export interface IUserRoleDto {
  id?: string;
  userId: string;
  // departments: Department[];
}

export interface IUpsertUserRoleRequest {
  userId: string;
  roleCode?: string[];
  idGroupRoles?: string[];
}

export interface IUserRoleSearchRequest {
  name?: string;
  code?: string;
  isShow?: boolean;
}

class UserRoleService {
  private static _instance: UserRoleService;

  public static get instance(): UserRoleService {
    if (!UserRoleService._instance) {
      UserRoleService._instance = new UserRoleService();
    }
    return UserRoleService._instance;
  }
  public async create(model: IUpsertUserRoleRequest): Promise<ApiResponse<IUserRoleDto>> {
    try {
      const response = await apiService.post<IUserRoleDto>(`/UserRole/Create`, model);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async update(model: IUpsertUserRoleRequest): Promise<ApiResponse<IUserRoleDto>> {
    try {
      const response = await apiService.post<IUserRoleDto>(`/UserRole/Update`, model);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async get(id: string): Promise<ApiResponse<IUserRoleDto>> {
    try {
      const response = await apiService.get<IUserRoleDto>(`/UserRole/Get/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async getData(
    search: IUserRoleSearchRequest
  ): Promise<ApiResponse<PagedList<IUserRoleDto>>> {
    try {
      const response = await apiService.post<PagedList<IUserRoleDto>>(`/UserRole/GetData`, search);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async delete(id: string): Promise<ApiResponse> {
    try {
      const response = await apiService.delete(`/UserRole/Delete/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  }
}

const userRoleService = UserRoleService.instance;
export default userRoleService;
