import React from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../../common/SafeIcon';

const { FiTrendingUp } = FiIcons;

const UptimeChart = ({ assets, timeRange }) => {
  // Mock data for demonstration
  const generateMockData = () => {
    const points = timeRange === '1h' ? 12 : timeRange === '24h' ? 24 : timeRange === '7d' ? 7 : 30;
    return Array.from({ length: points }, (_, i) => ({
      time: i,
      uptime: 95 + Math.random() * 5
    }));
  };

  const data = generateMockData();
  const maxUptime = Math.max(...data.map(d => d.uptime));
  const minUptime = Math.min(...data.map(d => d.uptime));

  return (
    <div className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-secondary-900 flex items-center">
          <SafeIcon icon={FiTrendingUp} className="w-5 h-5 mr-2 text-green-500" />
          Uptime Trends
        </h3>
        <div className="text-sm text-secondary-600">
          Avg: {((data.reduce((acc, d) => acc + d.uptime, 0) / data.length).toFixed(2))}%
        </div>
      </div>

      <div className="relative h-64">
        <svg width="100%" height="100%" className="overflow-visible">
          {/* Grid lines */}
          {[0, 25, 50, 75, 100].map((percentage) => (
            <g key={percentage}>
              <line
                x1="0"
                y1={`${100 - percentage}%`}
                x2="100%"
                y2={`${100 - percentage}%`}
                stroke="#e2e8f0"
                strokeWidth="1"
              />
              <text
                x="-10"
                y={`${100 - percentage}%`}
                dy="0.35em"
                textAnchor="end"
                className="fill-secondary-400 text-xs"
              >
                {95 + (percentage / 100) * 5}%
              </text>
            </g>
          ))}

          {/* Uptime line */}
          <motion.polyline
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            fill="none"
            stroke="#10b981"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={data.map((point, index) => {
              const x = (index / (data.length - 1)) * 100;
              const y = 100 - ((point.uptime - 95) / 5) * 100;
              return `${x},${y}`;
            }).join(' ')}
          />

          {/* Data points */}
          {data.map((point, index) => {
            const x = (index / (data.length - 1)) * 100;
            const y = 100 - ((point.uptime - 95) / 5) * 100;
            return (
              <motion.circle
                key={index}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                cx={`${x}%`}
                cy={`${y}%`}
                r="4"
                fill="#10b981"
                className="hover:fill-green-700 cursor-pointer"
              />
            );
          })}
        </svg>
      </div>

      <div className="flex items-center justify-between mt-4 text-xs text-secondary-500">
        <span>
          {timeRange === '1h' ? '1 hour ago' : 
           timeRange === '24h' ? '24 hours ago' :
           timeRange === '7d' ? '7 days ago' : '30 days ago'}
        </span>
        <span>Now</span>
      </div>
    </div>
  );
};

export default UptimeChart;