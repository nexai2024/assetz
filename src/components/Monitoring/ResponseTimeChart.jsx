import React from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../../common/SafeIcon';

const { FiClock } = FiIcons;

const ResponseTimeChart = ({ assets, timeRange }) => {
  // Mock data for demonstration
  const generateMockData = () => {
    const points = timeRange === '1h' ? 12 : timeRange === '24h' ? 24 : timeRange === '7d' ? 7 : 30;
    return Array.from({ length: points }, (_, i) => ({
      time: i,
      responseTime: 100 + Math.random() * 200
    }));
  };

  const data = generateMockData();
  const maxResponseTime = Math.max(...data.map(d => d.responseTime));
  const minResponseTime = Math.min(...data.map(d => d.responseTime));
  const range = maxResponseTime - minResponseTime;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-secondary-900 flex items-center">
          <SafeIcon icon={FiClock} className="w-5 h-5 mr-2 text-blue-500" />
          Response Time
        </h3>
        <div className="text-sm text-secondary-600">
          Avg: {Math.round(data.reduce((acc, d) => acc + d.responseTime, 0) / data.length)}ms
        </div>
      </div>

      <div className="relative h-64">
        <svg width="100%" height="100%" className="overflow-visible">
          {/* Grid lines */}
          {[0, 25, 50, 75, 100].map((percentage) => (
            <g key={percentage}>
              <line
                x1="0"
                y1={`${percentage}%`}
                x2="100%"
                y2={`${percentage}%`}
                stroke="#e2e8f0"
                strokeWidth="1"
              />
              <text
                x="-10"
                y={`${percentage}%`}
                dy="0.35em"
                textAnchor="end"
                className="fill-secondary-400 text-xs"
              >
                {Math.round(maxResponseTime - (percentage / 100) * range)}ms
              </text>
            </g>
          ))}

          {/* Response time area */}
          <motion.path
            initial={{ pathLength: 0, fillOpacity: 0 }}
            animate={{ pathLength: 1, fillOpacity: 0.1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            fill="url(#responseTimeGradient)"
            stroke="none"
            d={`M 0,100 ${data.map((point, index) => {
              const x = (index / (data.length - 1)) * 100;
              const y = ((maxResponseTime - point.responseTime) / range) * 100;
              return `L ${x},${y}`;
            }).join(' ')} L 100,100 Z`}
          />

          {/* Response time line */}
          <motion.polyline
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            fill="none"
            stroke="#3b82f6"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={data.map((point, index) => {
              const x = (index / (data.length - 1)) * 100;
              const y = ((maxResponseTime - point.responseTime) / range) * 100;
              return `${x},${y}`;
            }).join(' ')}
          />

          {/* Data points */}
          {data.map((point, index) => {
            const x = (index / (data.length - 1)) * 100;
            const y = ((maxResponseTime - point.responseTime) / range) * 100;
            return (
              <motion.circle
                key={index}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                cx={`${x}%`}
                cy={`${y}%`}
                r="4"
                fill="#3b82f6"
                className="hover:fill-blue-700 cursor-pointer"
              />
            );
          })}

          {/* Gradient definition */}
          <defs>
            <linearGradient id="responseTimeGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#3b82f6', stopOpacity: 0.3 }} />
              <stop offset="100%" style={{ stopColor: '#3b82f6', stopOpacity: 0 }} />
            </linearGradient>
          </defs>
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

export default ResponseTimeChart;