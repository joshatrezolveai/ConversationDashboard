import React from 'react';
import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: LucideIcon;
  iconBgColor: string;
  iconColor: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  change,
  icon: Icon,
  iconBgColor,
  iconColor,
}) => {
  const isPositive = change !== undefined && change >= 0;

  return (
    <div className="metric-card">
      <div className="metric-card-header">
        <div className="metric-card-icon" style={{ backgroundColor: iconBgColor }}>
          <Icon size={24} style={{ color: iconColor }} strokeWidth={2} />
        </div>
        {change !== undefined && (
          <span className={`metric-card-change ${isPositive ? 'positive' : 'negative'}`}>
            {isPositive ? '+' : ''}{change}%
          </span>
        )}
      </div>
      <div className="metric-card-content">
        <h3 className="metric-card-title">{title}</h3>
        <p className="metric-card-value">{value}</p>
      </div>
    </div>
  );
};
