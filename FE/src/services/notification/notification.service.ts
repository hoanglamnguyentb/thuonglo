import {
  ApiResponse,
  PagedList,
  DropdownOption,
  DropdownOptionTree,
  Dictionary,
  DataImport,
} from '@/types/general';

export interface INotificationDto {
  id?: string;
  message?: string;
  link?: string;
  isRead?: boolean;
  type?: string;
  itemName?: string;
  itemType?: string;
  fromUser?: string;
  fromUserName?: string;
  createdDate?: Date;
  createdBy?: string;
  toUser?: string;
  noiDung?: string;
}

export interface IUpsertNotificationRequest {
  message?: string;
  link?: string;
  isRead?: string;
  type?: string;
  itemName?: string;
  itemType?: string;
  createdDate?: Date;
  toUser?: string;
  email?: string;
}

export interface INotificationSearchRequest {
  toUser?: string;
  fromUserName?: string;
  message?: string;
  fromDate?: Date;
  toDate?: Date;
  pageIndex: number;
  pageSize: number;
  searchText?: string;
}

import { apiService } from '../index';
class NotificationService {
  private static _instance: NotificationService;

  public static get instance(): NotificationService {
    if (!NotificationService._instance) {
      NotificationService._instance = new NotificationService();
    }
    return NotificationService._instance;
  }
  public async create(model: IUpsertNotificationRequest): Promise<ApiResponse<INotificationDto>> {
    try {
      const response = await apiService.post<INotificationDto>(`/Notification/Create`, model);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async update(model: IUpsertNotificationRequest): Promise<ApiResponse<INotificationDto>> {
    try {
      const response = await apiService.put<INotificationDto>(`/Notification/Update`, model);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async get(id: string): Promise<ApiResponse<INotificationDto>> {
    try {
      const response = await apiService.get<INotificationDto>(`/Notification/Get/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async getNotification(
    search: INotificationSearchRequest
  ): Promise<ApiResponse<PagedList<INotificationDto>>> {
    try {
      const response = await apiService.post<PagedList<INotificationDto>>(
        `/Notification/GetNotification`,
        search
      );
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async delete(id: string): Promise<ApiResponse> {
    try {
      const response = await apiService.delete(`/Notification/Delete/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async toggleLock(id: string): Promise<ApiResponse> {
    try {
      const response = await apiService.get(`/Notification/ToggleLock/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  }

  //Lấy hết notification
  public async getUnreadCount(
    search: INotificationSearchRequest
  ): Promise<ApiResponse<PagedList<INotificationDto>>> {
    try {
      const response = await apiService.post<PagedList<INotificationDto>>(
        `/Notification/GetUnreadCount`,
        search
      );
      return response;
    } catch (error) {
      throw error;
    }
  }

  //Đánh dấu là đã đọc
  public async markAsRead(id: string): Promise<ApiResponse> {
    try {
      const response = await apiService.get(`/Notification/MarkAsRead/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  }
}

const notificationService = NotificationService.instance;
export default notificationService;
