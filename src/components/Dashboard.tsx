import React, { useEffect, useState } from 'react';
import { MessageSquare, Users, Clock, TrendingUp, RefreshCw } from 'lucide-react';
import { MetricCard } from './MetricCard';
import { ConversationTrendChart } from './ConversationTrendChart';
import { TopIntentsChart } from './TopIntentsChart';
import { ResponseTimeChart } from './ResponseTimeChart';
import { BotPerformanceTable } from './BotPerformanceTable';
import { apiService } from '../services/api';
import type { DashboardData } from '../types/dashboard';
import './Dashboard.css';

export const Dashboard: React.FC = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());

  const fetchData = async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      const dashboardData = await apiService.getDashboardData();
      setData(dashboardData);
      setLastUpdated(new Date());
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();

    const interval = setInterval(() => {
      fetchData(true);
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    fetchData(true);
  };

  if (loading || !data) {
    return (
      <div className="loading-container">
        <div className="loading-spinner" />
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <div>
            <h1 className="dashboard-title">Conversation Dashboard</h1>
            <p className="dashboard-subtitle">
              Last updated: {lastUpdated.toLocaleTimeString()}
            </p>
          </div>
          <button
            className="refresh-button"
            onClick={handleRefresh}
            disabled={refreshing}
          >
            <RefreshCw size={18} className={refreshing ? 'spinning' : ''} />
            <span>Refresh</span>
          </button>
        </div>
      </header>

      <div className="dashboard-content">
        <section className="metrics-grid">
          <MetricCard
            title="Total Conversations"
            value={data.metrics.totalConversations.toLocaleString()}
            change={12.5}
            icon={MessageSquare}
            iconBgColor="#ede9fe"
            iconColor="#6366f1"
          />
          <MetricCard
            title="Active Users"
            value={data.metrics.activeUsers.toLocaleString()}
            change={8.2}
            icon={Users}
            iconBgColor="#dbeafe"
            iconColor="#3b82f6"
          />
          <MetricCard
            title="Avg Response Time"
            value={`${data.metrics.averageResponseTime}s`}
            change={-5.3}
            icon={Clock}
            iconBgColor="#fef3c7"
            iconColor="#f59e0b"
          />
          <MetricCard
            title="Satisfaction Rate"
            value={`${data.metrics.satisfactionRate}%`}
            change={2.1}
            icon={TrendingUp}
            iconBgColor="#d1fae5"
            iconColor="#10b981"
          />
        </section>

        <section className="charts-grid">
          <div className="chart-full-width">
            <ConversationTrendChart data={data.conversationTrend} />
          </div>

          <div className="chart-half-width">
            <TopIntentsChart data={data.topIntents} />
          </div>

          <div className="chart-half-width">
            <ResponseTimeChart data={data.responseTimeData} />
          </div>

          <div className="chart-full-width">
            <BotPerformanceTable data={data.botPerformance} />
          </div>
        </section>
      </div>
    </div>
  );
};
