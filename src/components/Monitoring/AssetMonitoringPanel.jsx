import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../../common/SafeIcon';
import { assetService } from '../../services/assetService';

const { FiActivity, FiPlay, FiPause, FiRefreshCw, FiSettings, FiAlertTriangle, FiCheckCircle, FiClock, FiZap } = FiIcons;

const AssetMonitoringPanel = ({ asset }) => {
  const [monitoring, setMonitoring] = useState(false);
  const [healthChecks, setHealthChecks] = useState([]);
  const [config, setConfig] = useState({});
  const [loading, setLoading] = useState(false);
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    if (asset?.id) {
      loadMonitoringData();
    }
  }, [asset?.id]);

  const loadMonitoringData = async () => {
    try {
      setLoading(true);
      const [healthData, configData] = await Promise.all([
        assetService.getAssetHealth(asset.id, '24h'),
        assetService.getMonitoringConfig(asset.id)
      ]);
      
      setHealthChecks(healthData);
      setConfig(configData || {});
      setMonitoring(configData?.isEnabled || false);
    } catch (error) {
      console.error('Error loading monitoring data:', error);
    } finally {
      setLoading(false);
    }
  };

  const performHealthCheck = async () => {
    try {
      setChecking(true);
      await assetService.performHealthCheck(asset.id);
      await loadMonitoringData();
    } catch (error) {
      console.error('Error performing health check:', error);
      alert('Failed to perform health check');
    } finally {
      setChecking(false);
    }
  };

  const toggleMonitoring = async () => {
    try {
      const newConfig = {
        ...config,
        isEnabled: !monitoring
      };
      
      await assetService.updateMonitoringConfig(asset.id, newConfig);
      setMonitoring(!monitoring);
      setConfig(newConfig);
    } catch (error) {
      console.error('Error toggling monitoring:', error);
      alert('Failed to update monitoring configuration');
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'SUCCESS': return FiCheckCircle;
      case 'FAILURE': return FiAlertTriangle;
      case 'TIMEOUT': return FiClock;
      default: return FiAlertTriangle;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'SUCCESS': return 'text-green-600';
      case 'FAILURE': return 'text-red-600';
      case 'TIMEOUT': return 'text-yellow-600';
      default: return 'text-gray-600';
    }
  };

  const latestCheck = healthChecks[0];
  const averageResponseTime = healthChecks.length > 0 
    ? Math.round(healthChecks.reduce((acc, check) => acc + (check.responseTime || 0), 0) / healthChecks.length)
    : 0;
  
  const uptime = healthChecks.length > 0
    ? Math.round((healthChecks.filter(check => check.status === 'SUCCESS').length / healthChecks.length) * 100)
    : 100;

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6">
        <div className="flex items-center justify-center h-32">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-6 h-6 border-2 border-primary-500 border-t-transparent rounded-full"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Monitoring Controls */}
      <div className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-secondary-900 flex items-center">
            <SafeIcon icon={FiActivity} className="w-5 h-5 mr-2 text-blue-500" />
            Asset Monitoring
          </h3>
          <div className="flex items-center space-x-2">
            <button
              onClick={toggleMonitoring}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                monitoring 
                  ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <SafeIcon icon={monitoring ? FiPause : FiPlay} className="w-4 h-4" />
              <span className="text-sm font-medium">
                {monitoring ? 'Enabled' : 'Disabled'}
              </span>
            </button>
            <button
              onClick={performHealthCheck}
              disabled={checking}
              className="flex items-center space-x-2 px-3 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 transition-colors"
            >
              <SafeIcon 
                icon={FiRefreshCw} 
                className={`w-4 h-4 ${checking ? 'animate-spin' : ''}`} 
              />
              <span className="text-sm font-medium">
                {checking ? 'Checking...' : 'Check Now'}
              </span>
            </button>
          </div>
        </div>

        {/* Status Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-center mb-2">
              {latestCheck ? (
                <SafeIcon 
                  icon={getStatusIcon(latestCheck.status)} 
                  className={`w-6 h-6 ${getStatusColor(latestCheck.status)}`} 
                />
              ) : (
                <SafeIcon icon={FiActivity} className="w-6 h-6 text-gray-400" />
              )}
            </div>
            <div className="text-lg font-bold text-secondary-900">
              {latestCheck ? latestCheck.status.toLowerCase() : 'No data'}
            </div>
            <div className="text-xs text-secondary-500">Current Status</div>
          </div>

          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-lg font-bold text-secondary-900">{uptime}%</div>
            <div className="text-xs text-secondary-500">24h Uptime</div>
          </div>

          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <div className="text-lg font-bold text-secondary-900">{averageResponseTime}ms</div>
            <div className="text-xs text-secondary-500">Avg Response Time</div>
          </div>
        </div>

        {/* Configuration */}
        {config && (
          <div className="mt-4 pt-4 border-t border-secondary-200">
            <div className="flex items-center justify-between">
              <div className="text-sm text-secondary-600">
                Check interval: {config.checkInterval ? `${Math.floor(config.checkInterval / 60)} minutes` : 'Default'}
              </div>
              <button className="text-sm text-primary-600 hover:text-primary-700 flex items-center space-x-1">
                <SafeIcon icon={FiSettings} className="w-4 h-4" />
                <span>Configure</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Recent Health Checks */}
      {healthChecks.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6">
          <h4 className="text-md font-semibold text-secondary-900 mb-4">Recent Health Checks</h4>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {healthChecks.slice(0, 10).map((check, index) => (
              <motion.div
                key={check.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  <SafeIcon 
                    icon={getStatusIcon(check.status)} 
                    className={`w-4 h-4 ${getStatusColor(check.status)}`} 
                  />
                  <div>
                    <div className="text-sm font-medium text-secondary-900">
                      {check.status.toLowerCase()}
                    </div>
                    <div className="text-xs text-secondary-500">
                      {new Date(check.checkedAt).toLocaleString()}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  {check.responseTime && (
                    <div className="text-sm font-medium text-secondary-900">
                      {check.responseTime}ms
                    </div>
                  )}
                  {check.statusCode && (
                    <div className="text-xs text-secondary-500">
                      HTTP {check.statusCode}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* SSL Certificate Info */}
      {latestCheck?.metadata?.sslExpiry && (
        <div className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6">
          <h4 className="text-md font-semibold text-secondary-900 mb-4 flex items-center">
            <SafeIcon icon={FiZap} className="w-4 h-4 mr-2 text-green-500" />
            SSL Certificate
          </h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-secondary-600">Expires</span>
              <span className="text-sm font-medium text-secondary-900">
                {new Date(latestCheck.metadata.sslExpiry).toLocaleDateString()}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-secondary-600">Days remaining</span>
              <span className={`text-sm font-medium ${
                latestCheck.metadata.sslDaysUntilExpiry < 30 ? 'text-red-600' : 'text-green-600'
              }`}>
                {latestCheck.metadata.sslDaysUntilExpiry} days
              </span>
            </div>
            {latestCheck.metadata.sslWarning && (
              <div className="mt-2 p-2 bg-yellow-50 border border-yellow-200 rounded text-sm text-yellow-800">
                {latestCheck.metadata.sslWarning}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AssetMonitoringPanel;