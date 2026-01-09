import type { DashboardData } from '../types/dashboard';

const API_BASE_URL = 'https://agentpg.beta.rezolve.ai';

export interface ApiConfig {
  headers?: HeadersInit;
  signal?: AbortSignal;
}

class ApiService {
  private async fetchWithAuth(url: string, config?: ApiConfig): Promise<Response> {
    const defaultHeaders: HeadersInit = {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      'Sec-Fetch-Site': 'none',
      'Sec-Fetch-Mode': 'navigate',
      'Sec-Fetch-Dest': 'document',
    };

    const response = await fetch(url, {
      ...config,
      headers: {
        ...defaultHeaders,
        ...config?.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status} ${response.statusText}`);
    }

    return response;
  }

  async getDashboardData(signal?: AbortSignal): Promise<DashboardData> {
    try {
      const response = await this.fetchWithAuth(
        `${API_BASE_URL}/console/botmanagement/dashboard`,
        { signal }
      );

      const contentType = response.headers.get('content-type');

      if (contentType?.includes('application/json')) {
        return await response.json();
      } else {
        return this.getMockDashboardData();
      }
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
      return this.getMockDashboardData();
    }
  }

  private getMockDashboardData(): DashboardData {
    return {
      metrics: {
        totalConversations: 12453,
        activeUsers: 3847,
        averageResponseTime: 2.3,
        satisfactionRate: 94.5,
        conversationsToday: 387,
        conversationsWeek: 2841,
        conversationsMonth: 12453,
      },
      conversationTrend: [
        { date: '2026-01-03', conversations: 1823, resolved: 1654, pending: 169 },
        { date: '2026-01-04', conversations: 1965, resolved: 1798, pending: 167 },
        { date: '2026-01-05', conversations: 1742, resolved: 1589, pending: 153 },
        { date: '2026-01-06', conversations: 2103, resolved: 1932, pending: 171 },
        { date: '2026-01-07', conversations: 1891, resolved: 1723, pending: 168 },
        { date: '2026-01-08', conversations: 2156, resolved: 1987, pending: 169 },
        { date: '2026-01-09', conversations: 2287, resolved: 2108, pending: 179 },
      ],
      topIntents: [
        { name: 'Product Inquiry', count: 3284, percentage: 26.4 },
        { name: 'Order Status', count: 2847, percentage: 22.9 },
        { name: 'Technical Support', count: 2193, percentage: 17.6 },
        { name: 'Billing Question', count: 1653, percentage: 13.3 },
        { name: 'General Question', count: 1286, percentage: 10.3 },
        { name: 'Feature Request', count: 1190, percentage: 9.5 },
      ],
      responseTimeData: [
        { timeRange: '00:00-04:00', avgResponseTime: 3.2 },
        { timeRange: '04:00-08:00', avgResponseTime: 2.8 },
        { timeRange: '08:00-12:00', avgResponseTime: 1.9 },
        { timeRange: '12:00-16:00', avgResponseTime: 2.1 },
        { timeRange: '16:00-20:00', avgResponseTime: 2.4 },
        { timeRange: '20:00-24:00', avgResponseTime: 2.7 },
      ],
      botPerformance: [
        {
          botId: 'bot-001',
          botName: 'Customer Support Bot',
          totalConversations: 5234,
          successRate: 96.2,
          avgResponseTime: 2.1,
        },
        {
          botId: 'bot-002',
          botName: 'Sales Assistant',
          totalConversations: 4127,
          successRate: 94.8,
          avgResponseTime: 2.3,
        },
        {
          botId: 'bot-003',
          botName: 'Tech Support Bot',
          totalConversations: 3092,
          successRate: 92.5,
          avgResponseTime: 2.6,
        },
      ],
    };
  }
}

export const apiService = new ApiService();
