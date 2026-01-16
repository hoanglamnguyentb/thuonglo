import { ApiResponse, PagedList } from '@/types/general';
import { apiService } from '../index';
import { MediaItem } from '../upload.service';
export interface IGameDto {
  id: string;
  ten: string; // Valorant
  code: string; // valorant
  moTa?: string;
  thuTuHienThi: number;
  choPhepBan: boolean;
  isHot: boolean;
  tongSoTaiKhoan: number;
  soTaiKhoanDaBan: number;
  createdDate?: string;
  createdBy?: string;
  medias: MediaItem[];
}

export interface IUpsertGameRequest {
  ten: string;
  code: string;
  moTa?: string;
  logoUrl?: string;
  bannerUrl?: string;
  thuTuHienThi: number;
  choPhepBan: boolean;
  isHot: boolean;
}

export interface IGameSearchRequest {
  pageIndex: number;
  pageSize: number;
  searchText?: string;
  choPhepBan?: boolean;
  isHot?: boolean;
}

class GameService {
  private static _instance: GameService;

  public static get instance(): GameService {
    if (!GameService._instance) {
      GameService._instance = new GameService();
    }
    return GameService._instance;
  }

  /** Create */
  public async create(model: IUpsertGameRequest): Promise<ApiResponse<IGameDto>> {
    try {
      return await apiService.post<IGameDto>('/Game/Create', model);
    } catch (error) {
      throw error;
    }
  }

  /** Update */
  public async update(id: string, model: IUpsertGameRequest): Promise<ApiResponse<IGameDto>> {
    try {
      return await apiService.put<IGameDto>(`/Game/Update/${id}`, model);
    } catch (error) {
      throw error;
    }
  }

  /** Get by id */
  public async get(id: string): Promise<ApiResponse<IGameDto>> {
    try {
      return await apiService.get<IGameDto>(`/Game/Get/${id}`);
    } catch (error) {
      throw error;
    }
  }

  /** Get by code */
  public async getByCode(gameCode: string): Promise<ApiResponse<IGameDto>> {
    try {
      return await apiService.get<IGameDto>(`/Game/GetDetailByCode?code=${gameCode}`);
    } catch (error) {
      throw error;
    }
  }

  /** Get list (paging) */
  public async getList(search: IGameSearchRequest): Promise<ApiResponse<PagedList<IGameDto>>> {
    try {
      return await apiService.post<PagedList<IGameDto>>('/Game/GetList', search);
    } catch (error) {
      throw error;
    }
  }

  /** Delete */
  public async delete(id: string): Promise<ApiResponse> {
    try {
      return await apiService.delete(`/Game/Delete/${id}`);
    } catch (error) {
      throw error;
    }
  }
}

const gameService = GameService.instance;
export default gameService;
