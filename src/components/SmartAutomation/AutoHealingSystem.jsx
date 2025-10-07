import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../../common/SafeIcon';

const { FiShield, FiZap, FiRefreshCw, FiCheck, FiX, FiPlay, FiPause, FiSettings } = FiIcons;

const AutoHealingSystem = ({ assets }) => {
  const [healingRules, setHealingRules] = useState([]);
  const [activeHealing, setActiveHealing] = useState([]);
  const [systemEnabled, setSystemEnabled] = useState(true);
  const [healingHistory, setHealingHistory] = useState([]);

  useEffect(() => {
    initializeHealingRules();
    simulateActiveHealing();
  }, []);

  const initializeHealingRules = () => {
    const rules = [
      {
        id: 1,
        name: 'SSL Certificate Auto-Renewal',
        trigger: 'SSL expiry < 30 days',
        action: 'Auto-renew via Let\'s Encrypt',
        enabled: true,
        successRate: 98,
        avgTime: '2 minutes'
      },
      {
        id: 2,
        name: 'Server Resource Scaling',
        trigger: 'CPU > 80% for 5 minutes',
        action: 'Scale server resources up',
        enabled: true,
        successRate: 95,
        avgTime: '30 seconds'
      },
      {
        id: 3,
        name: 'DNS Failover Switch',
        trigger: 'Primary DNS timeout',
        action: 'Switch to backup DNS',
        enabled: true,
        successRate: 99,
        avgTime: '10 seconds'
      },
      {
        id: 4,
        name: 'Database Connection Recovery',
        trigger: 'DB connection pool exhausted',
        action: 'Restart connection pool',
        enabled: true,
        successRate: 92,
        avgTime: '15 seconds'
      },
      {
        id: 5,
        name: 'CDN Cache Purge',
        trigger: 'Error rate > 5%',
        action: 'Purge and refresh CDN cache',
        enabled: true,
        successRate: 88,
        avgTime: '1 minute'
      }
    ];
    setHealingRules(rules);
  };

  const simulateActiveHealing = () => {
    const activeActions = [
      {
        id: Date.now(),
        assetName: 'API Gateway',
        rule: 'Server Resource Scaling',
        status: 'in-progress',
        startTime: new Date(),
        progress: 65
      }
    ];
    setActiveHealing(activeActions);

    // Simulate healing history
    const history = [
      {
        id: 1,
        timestamp: new Date(Date.now() - 3600000),
        assetName: 'Main Website',
        rule: 'SSL Certificate Auto-Renewal',
        status: 'success',
        duration: '2m 15s'
      },
      {
        id: 2,
        timestamp: new Date(Date.now() - 7200000),
        assetName: 'Database Server',
        rule: 'Database Connection Recovery',
        status: 'success',
        duration: '12s'
      },
      {
        id: 3,
        timestamp: new Date(Date.now() - 10800000),
        assetName: 'CDN Endpoint',
        rule: 'CDN Cache Purge',
        status: 'failed',
        duration: '1m 45s'
      }
    ];
    setHealingHistory(history);
  };

  const toggleRule = (ruleId) => {
    setHealingRules(rules => 
      rules.map(rule => 
        rule.id === ruleId ? { ...rule, enabled: !rule.enabled } : rule
      )
    );
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'success': return 'text-green-600 bg-green-100';
      case 'failed': return 'text-red-600 bg-red-100';
      case 'in-progress': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-xl text-white p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <SafeIcon icon={FiShield} className="w-8 h-8" />
            <div>
              <h2 className="text-xl font-bold">Auto-Healing System</h2>
              <p className="text-green-100">Intelligent issue resolution without human intervention</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="text-2xl font-bold">99.7%</div>
              <div className="text-green-100 text-sm">Success Rate</div>
            </div>
            <button
              onClick={() => setSystemEnabled(!systemEnabled)}
              className={`p-3 rounded-full transition-colors ${
                systemEnabled ? 'bg-white text-green-600' : 'bg-green-700 text-white'
              }`}
            >
              <SafeIcon icon={systemEnabled ? FiPause : FiPlay} className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Active Healing Actions */}
      {activeHealing.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6">
          <h3 className="text-lg font-semibold text-secondary-900 mb-4 flex items-center">
            <SafeIcon icon={FiRefreshCw} className="w-5 h-5 mr-2 text-blue-500 animate-spin" />
            Active Healing Actions
          </h3>
          <div className="space-y-4">
            {activeHealing.map((action) => (
              <motion.div
                key={action.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center justify-between p-4 bg-blue-50 border border-blue-200 rounded-lg"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <SafeIcon icon={FiZap} className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-blue-900">{action.assetName}</h4>
                    <p className="text-sm text-blue-700">{action.rule}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-blue-900">{action.progress}%</div>
                  <div className="w-24 bg-blue-200 rounded-full h-2 mt-1">
                    <motion.div 
                      className="bg-blue-600 h-2 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${action.progress}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Healing Rules */}
      <div className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-secondary-900">Healing Rules</h3>
          <button className="flex items-center space-x-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
            <SafeIcon icon={FiSettings} className="w-4 h-4" />
            <span>Configure Rules</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {healingRules.map((rule) => (
            <motion.div
              key={rule.id}
              whileHover={{ scale: 1.02 }}
              className={`p-4 border-2 rounded-lg transition-all ${
                rule.enabled ? 'border-green-200 bg-green-50' : 'border-gray-200 bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-secondary-900">{rule.name}</h4>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rule.enabled}
                    onChange={() => toggleRule(rule.id)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                </label>
              </div>

              <div className="space-y-2 text-sm">
                <div>
                  <span className="text-secondary-600">Trigger: </span>
                  <span className="text-secondary-900">{rule.trigger}</span>
                </div>
                <div>
                  <span className="text-secondary-600">Action: </span>
                  <span className="text-secondary-900">{rule.action}</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-secondary-200">
                  <div>
                    <span className="text-secondary-600">Success: </span>
                    <span className="font-medium text-green-600">{rule.successRate}%</span>
                  </div>
                  <div>
                    <span className="text-secondary-600">Avg Time: </span>
                    <span className="font-medium text-secondary-900">{rule.avgTime}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Healing History */}
      <div className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6">
        <h3 className="text-lg font-semibold text-secondary-900 mb-6">Recent Healing Actions</h3>
        <div className="space-y-3">
          {healingHistory.map((action) => (
            <div key={action.id} className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
              <div className="flex items-center space-x-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  action.status === 'success' ? 'bg-green-100' : 'bg-red-100'
                }`}>
                  <SafeIcon 
                    icon={action.status === 'success' ? FiCheck : FiX} 
                    className={`w-4 h-4 ${
                      action.status === 'success' ? 'text-green-600' : 'text-red-600'
                    }`} 
                  />
                </div>
                <div>
                  <h4 className="font-medium text-secondary-900">{action.assetName}</h4>
                  <p className="text-sm text-secondary-600">{action.rule}</p>
                </div>
              </div>
              <div className="text-right">
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(action.status)}`}>
                  {action.status}
                </div>
                <div className="text-xs text-secondary-500 mt-1">
                  {action.timestamp.toLocaleTimeString()} • {action.duration}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AutoHealingSystem;