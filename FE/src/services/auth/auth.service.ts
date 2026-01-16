import { ApiResponse } from '@/types/general';
import { apiService } from '..';
export interface LoginRequest {
  userName: string;
  password: string;
  rememberMe?: boolean;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken?: string;
  expiresIn: number;
  tokenType: 'Bearer';
  user: User;
}

export interface RegisterRequest {
  userName: string;
  email: string;
  phoneNumber?: string;
  password: string;
  confirmPassword: string;
  referralCode?: string;
}

export interface ChangePasswordRequest {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface User {
  id: string;
  userName: string;
  email?: string;
  fullName?: string;
  avatarUrl?: string;
  roles: string[];
  isActive: boolean;
  soDu?: number;
  phoneNumber?: string;
}

class AuthService {
  private static _instance: AuthService;
  public static get instance(): AuthService {
    if (!AuthService._instance) {
      AuthService._instance = new AuthService();
    }
    return AuthService._instance;
  }

  public async login(model: LoginRequest): Promise<ApiResponse<LoginResponse>> {
    try {
      const response = await apiService.post<LoginResponse>(`/Account/Login`, model);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async register(model: RegisterRequest): Promise<ApiResponse<LoginResponse>> {
    try {
      const response = await apiService.post<LoginResponse>(`/Account/Register`, model);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async logout(): Promise<ApiResponse> {
    try {
      const response = await apiService.post(`/Account/Logout`, null);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async changePassword(model: ChangePasswordRequest): Promise<ApiResponse<LoginResponse>> {
    try {
      const response = await apiService.post<LoginResponse>(`/Account/ChangePassword`, model);
      return response;
    } catch (error) {
      throw error;
    }
  }

  public async getInfo(): Promise<ApiResponse<User>> {
    try {
      const response = await apiService.get<User>(`/Account/GetInfo`);
      return response;
    } catch (error) {
      throw error;
    }
  }
}

const authService = AuthService.instance;
export default authService;
