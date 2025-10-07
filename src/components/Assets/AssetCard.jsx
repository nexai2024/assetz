import React from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../../common/SafeIcon';

const { FiGlobe, FiServer, FiLink, FiCode, FiZap, FiCloud, FiDatabase, FiMail, FiSmartphone, FiMoreVertical, FiEdit, FiTrash2, FiExternalLink, FiActivity } = FiIcons;

const AssetCard = ({ asset, viewMode, onEdit, onDelete, onClick }) => {
  const getAssetIcon = (type) => {
    switch (type) {
      case 'domain': return FiGlobe;
      case 'website': return FiServer;
      case 'subdomain': return FiLink;
      case 'api': return FiCode;
      case 'webhook': return FiZap;
      case 'saas': return FiCloud;
      case 'database': return FiDatabase;
      case 'server': return FiServer;
      case 'cdn': return FiGlobe;
      case 'email_service': return FiMail;
      case 'custom_app': return FiSmartphone;
      default: return FiServer;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'warning': return 'bg-yellow-100 text-yellow-800';
      case 'error': return 'bg-red-100 text-red-800';
      default: return 'bg-secondary-100 text-secondary-800';
    }
  };

  const getUptimeColor = (uptime) => {
    if (uptime >= 99) return 'text-green-600';
    if (uptime >= 95) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getTypeLabel = (type) => {
    const labels = {
      'custom_app': 'Custom App',
      'email_service': 'Email Service'
    };
    return labels[type] || type.charAt(0).toUpperCase() + type.slice(1);
  };

  if (viewMode === 'list') {
    return (
      <motion.div
        whileHover={{ scale: 1.01 }}
        className="bg-white rounded-lg shadow-sm border border-secondary-200 p-4 cursor-pointer hover:shadow-md transition-all"
        onClick={onClick}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 flex-1">
            <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
              <SafeIcon icon={getAssetIcon(asset.type)} className="w-5 h-5 text-primary-600" />
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-3">
                <h3 className="font-medium text-secondary-900">{asset.name}</h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(asset.status)}`}>
                  {asset.status}
                </span>
                <span className="px-2 py-1 bg-secondary-100 text-secondary-700 rounded-full text-xs font-medium">
                  {getTypeLabel(asset.type)}
                </span>
              </div>
              <p className="text-sm text-secondary-600 mt-1">{asset.url}</p>
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <div className="text-right">
              <p className={`text-sm font-medium ${getUptimeColor(asset.uptime)}`}>
                {asset.uptime}% uptime
              </p>
              <p className="text-xs text-secondary-500">{asset.responseTime}ms avg</p>
            </div>
            <div className="flex items-center space-x-2">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => {
                  e.stopPropagation();
                  window.open(asset.url, '_blank');
                }}
                className="p-2 text-secondary-400 hover:text-secondary-600 hover:bg-secondary-50 rounded-lg transition-colors"
              >
                <SafeIcon icon={FiExternalLink} className="w-4 h-4" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit();
                }}
                className="p-2 text-secondary-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
              >
                <SafeIcon icon={FiEdit} className="w-4 h-4" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete();
                }}
                className="p-2 text-secondary-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <SafeIcon icon={FiTrash2} className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6 cursor-pointer hover:shadow-lg transition-all"
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
            <SafeIcon icon={getAssetIcon(asset.type)} className="w-6 h-6 text-primary-600" />
          </div>
          <div>
            <h3 className="font-semibold text-secondary-900">{asset.name}</h3>
            <span className="px-2 py-1 bg-secondary-100 text-secondary-700 rounded-full text-xs font-medium">
              {getTypeLabel(asset.type)}
            </span>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(asset.status)}`}>
          {asset.status}
        </span>
      </div>

      <div className="space-y-3">
        <div>
          <p className="text-sm text-secondary-600 truncate">{asset.url}</p>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <p className={`text-lg font-semibold ${getUptimeColor(asset.uptime)}`}>
              {asset.uptime}%
            </p>
            <p className="text-xs text-secondary-500">Uptime</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-semibold text-secondary-900">{asset.responseTime}ms</p>
            <p className="text-xs text-secondary-500">Avg Response</p>
          </div>
        </div>

        {/* Custom App specific info */}
        {asset.type === 'custom_app' && asset.metadata && (
          <div className="pt-3 border-t border-secondary-100">
            <div className="flex items-center justify-between text-xs">
              {asset.metadata.framework && (
                <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded">
                  {asset.metadata.framework}
                </span>
              )}
              {asset.metadata.environment && (
                <span className={`px-2 py-1 rounded ${
                  asset.metadata.environment === 'production' 
                    ? 'bg-red-100 text-red-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {asset.metadata.environment}
                </span>
              )}
            </div>
          </div>
        )}

        {asset.linkedAssets && asset.linkedAssets.length > 0 && (
          <div className="pt-3 border-t border-secondary-100">
            <p className="text-xs text-secondary-500">
              {asset.linkedAssets.length} linked asset{asset.linkedAssets.length !== 1 ? 's' : ''}
            </p>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between mt-4 pt-4 border-t border-secondary-100">
        <p className="text-xs text-secondary-500">
          Last checked: {new Date(asset.lastChecked).toLocaleTimeString()}
        </p>
        <div className="flex items-center space-x-1">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              window.open(asset.url, '_blank');
            }}
            className="p-1.5 text-secondary-400 hover:text-secondary-600 hover:bg-secondary-50 rounded transition-colors"
          >
            <SafeIcon icon={FiExternalLink} className="w-3.5 h-3.5" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              onEdit();
            }}
            className="p-1.5 text-secondary-400 hover:text-primary-600 hover:bg-primary-50 rounded transition-colors"
          >
            <SafeIcon icon={FiEdit} className="w-3.5 h-3.5" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="p-1.5 text-secondary-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
          >
            <SafeIcon icon={FiTrash2} className="w-3.5 h-3.5" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default AssetCard;