import { ApiResponse } from '@/types/general';
import { apiService } from '../index';

export interface IAgentStats {
  totalSales: number;
  totalCommission: number;
  totalOrders: number;
  referralCode: string;
  history: ICommissionHistory[];
}

export interface ICommissionHistory {
  date: string;
  orderCode: string;
  amount: number;
  status: string;
}

class AgencyService {
  private static _instance: AgencyService;

  public static get instance(): AgencyService {
    if (!AgencyService._instance) {
      AgencyService._instance = new AgencyService();
    }
    return AgencyService._instance;
  }

  public async register(): Promise<ApiResponse<{ referralCode: string }>> {
    try {
      return await apiService.post('/Agency/register', {});
    } catch (error) {
      throw error;
    }
  }

  public async getStats(): Promise<ApiResponse<IAgentStats>> {
    try {
      return await apiService.get<IAgentStats>('/Agency/stats');
    } catch (error) {
      throw error;
    }
  }
}

const agencyService = AgencyService.instance;
export default agencyService;
