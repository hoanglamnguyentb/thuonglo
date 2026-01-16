import { IDonHangDto } from '../donHang/donHang.service';
import { apiService } from '../index';
import { ApiResponse, PagedList } from '@/types/general';

export interface ISummaryDataDto {
  revenueToday: number;
  orderCount: number;
  accountsSoldCount: number;
  transactionCount: number;
}

export interface IMonthlyChartDto {
  year: number;
  month: number;
  revenue: number;
  profit: number;
  date: Date;
}

class DashboardService {
  private static _instance: DashboardService;

  public static get instance(): DashboardService {
    if (!DashboardService._instance) {
      DashboardService._instance = new DashboardService();
    }
    return DashboardService._instance;
  }

  /** ================= KPI ================= */
  public async getKpi(): Promise<ApiResponse<ISummaryDataDto>> {
    try {
      return await apiService.get<ISummaryDataDto>('/Dashboard/kpi');
    } catch (error) {
      throw error;
    }
  }

  /** ================= Revenue chart ================= */
  public async getRevenue(
    fromDate?: string,
    toDate?: string
  ): Promise<ApiResponse<IMonthlyChartDto[]>> {
    try {
      const params = new URLSearchParams();

      if (fromDate) params.append('fromDate', fromDate);
      if (toDate) params.append('toDate', toDate);

      return await apiService.get<IMonthlyChartDto[]>(`/Dashboard/revenue?${params.toString()}`);
    } catch (error) {
      throw error;
    }
  }

  /** ================= Pending orders (table) ================= */
  public async getPendingOrders(
    page: number = 1,
    search: string = ''
  ): Promise<ApiResponse<PagedList<IDonHangDto>>> {
    try {
      return await apiService.get<PagedList<IDonHangDto>>(
        `/Dashboard/pending-orders?page=${page}&search=${search}`
      );
    } catch (error) {
      throw error;
    }
  }
}

const dashboardService = DashboardService.instance;
export default dashboardService;
