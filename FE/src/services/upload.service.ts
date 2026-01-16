import { ApiResponse, PagedList } from '@/types/general';
import { apiService } from '.';
const baseUrl = process.env.NEXT_PUBLIC_API_URL;

export interface MediaItem {
  id?: number;
  url: string;
  mediaType: string;
  sortOrder: number;
}

class UploadFileService {
  public async upload(formData: FormData): Promise<ApiResponse<string[]>> {
    return await apiService.post<string[]>('/common/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  }

  public async deleteFile(path: string): Promise<ApiResponse<boolean>> {
    const res = await apiService.delete<ApiResponse<boolean>>(`/common/deletefile`, {
      params: { filePath: path },
    });
    return res.data;
  }
}

export const uploadFileService = new UploadFileService();
