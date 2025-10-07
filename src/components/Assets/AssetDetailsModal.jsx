import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../../common/SafeIcon';
import AssetLinker from './AssetLinker';
import CredentialManager from './CredentialManager';
import NotesManager from './NotesManager';
import CustomMetadataManager from './CustomMetadataManager';
import HostingManager from './HostingManager';
import DNSManager from './DNSManager';
import SubdomainManager from './SubdomainManager';
import AssetMonitoringPanel from '../Monitoring/AssetMonitoringPanel';

const { FiX, FiExternalLink, FiActivity, FiClock, FiServer, FiShield, FiLink2, FiKey, FiFileText, FiDatabase, FiGlobe, FiSettings, FiSmartphone } = FiIcons;

const AssetDetailsModal = ({ asset, isOpen, onClose, onUpdate }) => {
  const [activeTab, setActiveTab] = useState('overview');

  if (!asset) return null;

  const tabs = [
    { id: 'overview', label: 'Overview', icon: FiServer },
    { id: 'monitoring', label: 'Monitoring', icon: FiActivity },
    { id: 'metadata', label: 'Custom Fields', icon: FiDatabase },
    ...(asset.type === 'website' ? [{ id: 'hosting', label: 'Hosting', icon: FiServer }] : []),
    ...(asset.type === 'domain' ? [{ id: 'dns', label: 'DNS', icon: FiGlobe }] : []),
    ...(asset.type === 'domain' ? [{ id: 'subdomains', label: 'Subdomains', icon: FiLink2 }] : []),
    { id: 'links', label: 'Linked Assets', icon: FiLink2 },
    { id: 'credentials', label: 'Credentials', icon: FiKey },
    { id: 'notes', label: 'Notes', icon: FiFileText }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100';
      case 'warning': return 'text-yellow-600 bg-yellow-100';
      case 'error': return 'text-red-600 bg-red-100';
      default: return 'text-secondary-600 bg-secondary-100';
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString();
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const getTypeLabel = (type) => {
    const labels = {
      'custom_app': 'Custom App',
      'email_service': 'Email Service'
    };
    return labels[type] || type.charAt(0).toUpperCase() + type.slice(1);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            {/* Basic Information */}
            <div className="bg-secondary-50 rounded-lg p-4">
              <h4 className="text-sm font-medium text-secondary-900 mb-3">Basic Information</h4>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-secondary-500 uppercase tracking-wide">URL</label>
                  <p className="text-sm text-secondary-900 font-mono break-all">{asset.url}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-secondary-500 uppercase tracking-wide">Type</label>
                    <p className="text-sm text-secondary-900">{getTypeLabel(asset.type)}</p>
                  </div>
                  <div>
                    <label className="text-xs text-secondary-500 uppercase tracking-wide">Status</label>
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(asset.status)}`}>
                      {asset.status}
                    </span>
                  </div>
                </div>
                <div>
                  <label className="text-xs text-secondary-500 uppercase tracking-wide">Description</label>
                  <p className="text-sm text-secondary-900">{asset.description || 'No description provided'}</p>
                </div>
                <div>
                  <label className="text-xs text-secondary-500 uppercase tracking-wide">Last Checked</label>
                  <p className="text-sm text-secondary-900">{formatDate(asset.lastChecked)}</p>
                </div>
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="bg-white border border-secondary-200 rounded-lg p-4">
              <h4 className="text-sm font-medium text-secondary-900 mb-4 flex items-center">
                <SafeIcon icon={FiActivity} className="w-4 h-4 mr-2" />
                Performance Metrics
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{asset.uptime || 0}%</div>
                  <div className="text-xs text-green-600">Uptime</div>
                </div>
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">{asset.responseTime || 0}ms</div>
                  <div className="text-xs text-blue-600">Response Time</div>
                </div>
              </div>
            </div>

            {/* Custom App Details */}
            {asset.type === 'custom_app' && asset.metadata && (
              <div className="bg-white border border-secondary-200 rounded-lg p-4">
                <h4 className="text-sm font-medium text-secondary-900 mb-4 flex items-center">
                  <SafeIcon icon={FiSmartphone} className="w-4 h-4 mr-2" />
                  Application Details
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  {asset.metadata.framework && (
                    <div>
                      <label className="text-xs text-secondary-500 uppercase tracking-wide">Framework</label>
                      <p className="text-sm text-secondary-900">{asset.metadata.framework}</p>
                    </div>
                  )}
                  {asset.metadata.environment && (
                    <div>
                      <label className="text-xs text-secondary-500 uppercase tracking-wide">Environment</label>
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                        asset.metadata.environment === 'production' 
                          ? 'bg-red-100 text-red-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {asset.metadata.environment}
                      </span>
                    </div>
                  )}
                  {asset.metadata.version && (
                    <div>
                      <label className="text-xs text-secondary-500 uppercase tracking-wide">Version</label>
                      <p className="text-sm text-secondary-900">{asset.metadata.version}</p>
                    </div>
                  )}
                  {asset.metadata.repositoryUrl && (
                    <div>
                      <label className="text-xs text-secondary-500 uppercase tracking-wide">Repository</label>
                      <a 
                        href={asset.metadata.repositoryUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-sm text-primary-600 hover:text-primary-700 underline break-all"
                      >
                        {asset.metadata.repositoryUrl}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Metadata */}
            {asset.metadata && Object.keys(asset.metadata).length > 0 && (
              <div className="bg-white border border-secondary-200 rounded-lg p-4">
                <h4 className="text-sm font-medium text-secondary-900 mb-4 flex items-center">
                  <SafeIcon icon={FiServer} className="w-4 h-4 mr-2" />
                  Asset Details
                </h4>
                <div className="space-y-3">
                  {Object.entries(asset.metadata)
                    .filter(([key]) => !['framework', 'environment', 'version', 'repositoryUrl'].includes(key))
                    .map(([key, value]) => (
                      <div key={key}>
                        <label className="text-xs text-secondary-500 uppercase tracking-wide">
                          {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                        </label>
                        <p className="text-sm text-secondary-900">
                          {value instanceof Date ? formatDate(value) : String(value)}
                        </p>
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>
        );

      case 'monitoring':
        return <AssetMonitoringPanel asset={asset} />;
      case 'metadata':
        return <CustomMetadataManager asset={asset} onUpdate={onUpdate} />;
      case 'hosting':
        return <HostingManager asset={asset} onUpdate={onUpdate} />;
      case 'dns':
        return <DNSManager asset={asset} onUpdate={onUpdate} />;
      case 'subdomains':
        return <SubdomainManager asset={asset} onUpdate={onUpdate} />;
      case 'links':
        return <AssetLinker asset={asset} onLinksChanged={onUpdate} />;
      case 'credentials':
        return <CredentialManager assetId={asset.id} onCredentialLinked={onUpdate} />;
      case 'notes':
        return <NotesManager assetId={asset.id} />;
      default:
        return null;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto" style={{ zIndex: 9999 }}>
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-secondary-900 bg-opacity-50 transition-opacity"
              onClick={handleBackdropClick}
            />

            {/* Center content */}
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">
              &#8203;
            </span>

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative inline-block w-full max-w-6xl p-6 my-8 text-left align-middle transition-all transform bg-white shadow-xl rounded-xl z-50"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-secondary-200">
                <div className="flex items-center space-x-3">
                  <h3 className="text-xl font-semibold text-secondary-900">{asset.name}</h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(asset.status)}`}>
                    {asset.status}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => window.open(asset.url, '_blank')}
                    className="p-2 text-secondary-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                  >
                    <SafeIcon icon={FiExternalLink} className="w-5 h-5" />
                  </motion.button>
                  <button
                    onClick={onClose}
                    className="p-2 text-secondary-400 hover:text-secondary-600 hover:bg-secondary-100 rounded-lg transition-colors"
                  >
                    <SafeIcon icon={FiX} className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="flex">
                {/* Sidebar Navigation */}
                <div className="w-48 pr-6">
                  <nav className="space-y-1">
                    {tabs.map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full flex items-center space-x-3 px-3 py-2 text-left rounded-lg transition-colors text-sm ${
                          activeTab === tab.id
                            ? 'bg-primary-50 text-primary-700 font-medium'
                            : 'text-secondary-600 hover:bg-secondary-50 hover:text-secondary-900'
                        }`}
                      >
                        <SafeIcon
                          icon={tab.icon}
                          className={`w-4 h-4 ${
                            activeTab === tab.id ? 'text-primary-600' : 'text-secondary-400'
                          }`}
                        />
                        <span>{tab.label}</span>
                      </button>
                    ))}
                  </nav>
                </div>

                {/* Main Content */}
                <div className="flex-1 pl-6 border-l border-secondary-200">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                    className="min-h-[400px]"
                  >
                    {renderTabContent()}
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AssetDetailsModal;