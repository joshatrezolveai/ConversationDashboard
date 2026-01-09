import React from 'react';
import { TrendingUp, Clock, CheckCircle } from 'lucide-react';
import type { BotPerformance } from '../types/dashboard';

interface BotPerformanceTableProps {
  data: BotPerformance[];
}

export const BotPerformanceTable: React.FC<BotPerformanceTableProps> = ({ data }) => {
  return (
    <div className="chart-container">
      <div className="chart-header">
        <h2 className="chart-title">Bot Performance</h2>
        <p className="chart-subtitle">Performance metrics by bot</p>
      </div>
      <div className="table-container">
        <table className="performance-table">
          <thead>
            <tr>
              <th>Bot Name</th>
              <th>
                <div className="table-header-with-icon">
                  <TrendingUp size={16} />
                  <span>Total Conversations</span>
                </div>
              </th>
              <th>
                <div className="table-header-with-icon">
                  <CheckCircle size={16} />
                  <span>Success Rate</span>
                </div>
              </th>
              <th>
                <div className="table-header-with-icon">
                  <Clock size={16} />
                  <span>Avg Response Time</span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((bot) => (
              <tr key={bot.botId}>
                <td className="bot-name">{bot.botName}</td>
                <td>{bot.totalConversations.toLocaleString()}</td>
                <td>
                  <div className="success-rate-cell">
                    <div
                      className="success-rate-bar"
                      style={{ width: `${bot.successRate}%` }}
                    />
                    <span className="success-rate-text">{bot.successRate}%</span>
                  </div>
                </td>
                <td>{bot.avgResponseTime}s</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
