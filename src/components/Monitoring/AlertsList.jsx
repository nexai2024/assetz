import React from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../../common/SafeIcon';

const { FiAlertTriangle, FiAlertCircle, FiInfo, FiX } = FiIcons;

const AlertsList = ({ alerts, onDismiss }) => {
  const getAlertIcon = (type) => {
    switch (type) {
      case 'critical': return FiAlertTriangle;
      case 'warning': return FiAlertCircle;
      case 'info': return FiInfo;
      default: return FiInfo;
    }
  };

  const getAlertColor = (type) => {
    switch (type) {
      case 'critical': return 'border-red-200 bg-red-50 text-red-800';
      case 'warning': return 'border-yellow-200 bg-yellow-50 text-yellow-800';
      case 'info': return 'border-blue-200 bg-blue-50 text-blue-800';
      default: return 'border-secondary-200 bg-secondary-50 text-secondary-800';
    }
  };

  const getIconColor = (type) => {
    switch (type) {
      case 'critical': return 'text-red-500';
      case 'warning': return 'text-yellow-500';
      case 'info': return 'text-blue-500';
      default: return 'text-secondary-500';
    }
  };

  return (
    <div className="space-y-3">
      {alerts.map((alert, index) => (
        <motion.div
          key={alert.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
          className={`border rounded-lg p-4 ${getAlertColor(alert.type)}`}
        >
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-3">
              <SafeIcon 
                icon={getAlertIcon(alert.type)} 
                className={`w-5 h-5 mt-0.5 ${getIconColor(alert.type)}`} 
              />
              <div className="flex-1">
                <h4 className="text-sm font-medium">{alert.title}</h4>
                <p className="text-sm mt-1 opacity-90">{alert.message}</p>
                <div className="flex items-center space-x-4 mt-2 text-xs opacity-75">
                  <span>Asset: {alert.asset}</span>
                  <span>{alert.timestamp}</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => onDismiss(alert.id)}
              className="ml-4 p-1 hover:bg-black hover:bg-opacity-10 rounded transition-colors"
            >
              <SafeIcon icon={FiX} className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default AlertsList;