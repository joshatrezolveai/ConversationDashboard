export interface DashboardMetrics {
  totalConversations: number;
  activeUsers: number;
  averageResponseTime: number;
  satisfactionRate: number;
  conversationsToday: number;
  conversationsWeek: number;
  conversationsMonth: number;
}

export interface ConversationData {
  date: string;
  conversations: number;
  resolved: number;
  pending: number;
}

export interface TopIntent {
  name: string;
  count: number;
  percentage: number;
}

export interface ResponseTimeData {
  timeRange: string;
  avgResponseTime: number;
}

export interface BotPerformance {
  botId: string;
  botName: string;
  totalConversations: number;
  successRate: number;
  avgResponseTime: number;
}

export interface DashboardData {
  metrics: DashboardMetrics;
  conversationTrend: ConversationData[];
  topIntents: TopIntent[];
  responseTimeData: ResponseTimeData[];
  botPerformance: BotPerformance[];
}
