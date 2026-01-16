import { ApiResponse, PagedList } from '@/types/general';
import { apiService } from '../index';

export interface IRoleOperationDto {
  id?: string;
  roleId: string;
  operationId: string;
  isAccess: number;
  roleName?: string;
  operationName?: string[];
}

export interface IUpsertRoleOperationRequest {
  id?: string;
  roleId: string;
  listOperationCreateVM: OperationIdCreateData[];
}

export interface OperationIdCreateData {
  isAccess: number;
  operationId: string;
}

export interface IRoleOperationSearchRequest {}

class RoleOperationService {
  private static _instance: RoleOperationService;

  public static get instance(): RoleOperationService {
    if (!RoleOperationService._instance) {
      RoleOperationService._instance = new RoleOperationService();
    }
    return RoleOperationService._instance;
  }
  public async create(
    model: IUpsertRoleOperationRequest
  ): Promise<ApiResponse<IRoleOperationDto[]>> {
    try {
      const response = await apiService.post<IRoleOperationDto[]>(`/RoleOperation/Create`, model);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async update(model: IUpsertRoleOperationRequest): Promise<ApiResponse<IRoleOperationDto>> {
    try {
      const response = await apiService.post<IRoleOperationDto>(`/RoleOperation/Update`, model);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async get(id: string): Promise<ApiResponse<IRoleOperationDto>> {
    try {
      const response = await apiService.get<IRoleOperationDto>(`/RoleOperation/Get/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async getData(
    search: IRoleOperationSearchRequest
  ): Promise<ApiResponse<PagedList<IRoleOperationDto>>> {
    try {
      const response = await apiService.post<PagedList<IRoleOperationDto>>(
        `/RoleOperation/GetData`,
        search
      );
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async delete(id: string): Promise<ApiResponse> {
    try {
      const response = await apiService.delete(`/RoleOperation/Delete/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  }

  // public async getOperationByRoleId(
  //   id?: string
  // ): Promise<ApiResponse<RoleOperationViewModelType[]>> {
  //   try {
  //     const response = await apiService.get<RoleOperationViewModelType[]>(
  //       `/RoleOperation/GetOperationByRoleId/${id}`
  //     );
  //     return response;
  //   } catch (error) {
  //     throw error;
  //   }
  // }
}

const roleOperationService = RoleOperationService.instance;
export default roleOperationService;
