import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../../common/SafeIcon';
import { assetService } from '../../services/assetService';

const { FiLink, FiPlus, FiEdit, FiTrash2, FiExternalLink, FiActivity, FiSettings } = FiIcons;

const SubdomainManager = ({ asset, onUpdate }) => {
  const [subdomains, setSubdomains] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAddSubdomain, setShowAddSubdomain] = useState(false);
  const [newSubdomain, setNewSubdomain] = useState({
    name: '',
    purpose: '',
    targetUrl: '',
    status: 'active',
    sslEnabled: true,
    redirectType: 'none'
  });

  const purposes = [
    { value: 'api', label: 'API Endpoint' },
    { value: 'app', label: 'Web Application' },
    { value: 'blog', label: 'Blog' },
    { value: 'cdn', label: 'CDN' },
    { value: 'dev', label: 'Development' },
    { value: 'staging', label: 'Staging' },
    { value: 'docs', label: 'Documentation' },
    { value: 'mail', label: 'Mail Server' },
    { value: 'shop', label: 'E-commerce' },
    { value: 'support', label: 'Support Portal' },
    { value: 'other', label: 'Other' }
  ];

  const redirectTypes = [
    { value: 'none', label: 'No Redirect' },
    { value: '301', label: '301 Permanent' },
    { value: '302', label: '302 Temporary' },
    { value: 'proxy', label: 'Proxy/Reverse Proxy' }
  ];

  useEffect(() => {
    if (asset?.subdomains) {
      setSubdomains(asset.subdomains);
    }
  }, [asset]);

  const handleAddSubdomain = async () => {
    if (!newSubdomain.name) return;

    const subdomain = {
      id: Date.now().toString(),
      ...newSubdomain,
      fullDomain: `${newSubdomain.name}.${asset.url.replace(/^https?:\/\//, '').replace(/\/.*$/, '')}`,
      createdAt: new Date().toISOString(),
      lastChecked: new Date().toISOString(),
      uptime: Math.random() * 10 + 90, // Mock uptime
      responseTime: Math.floor(Math.random() * 200) + 50 // Mock response time
    };

    const updatedSubdomains = [...subdomains, subdomain];
    setSubdomains(updatedSubdomains);
    onUpdate?.({ subdomains: updatedSubdomains });

    // Create as separate asset if it's not just a redirect
    if (newSubdomain.redirectType === 'none' || newSubdomain.redirectType === 'proxy') {
      try {
        await assetService.createAsset({
          name: `${newSubdomain.name} (${asset.name})`,
          type: 'subdomain',
          url: `https://${subdomain.fullDomain}`,
          description: `${purposes.find(p => p.value === newSubdomain.purpose)?.label} subdomain`,
          parentAssetId: asset.id
        });
      } catch (error) {
        console.error('Failed to create subdomain asset:', error);
      }
    }

    setNewSubdomain({
      name: '',
      purpose: '',
      targetUrl: '',
      status: 'active',
      sslEnabled: true,
      redirectType: 'none'
    });
    setShowAddSubdomain(false);
  };

  const handleDeleteSubdomain = (subdomainId) => {
    if (!confirm('Are you sure you want to delete this subdomain?')) return;

    const updatedSubdomains = subdomains.filter(sub => sub.id !== subdomainId);
    setSubdomains(updatedSubdomains);
    onUpdate?.({ subdomains: updatedSubdomains });
  };

  const handleUpdateSubdomain = (subdomainId, updates) => {
    const updatedSubdomains = subdomains.map(sub =>
      sub.id === subdomainId ? { ...sub, ...updates, updatedAt: new Date().toISOString() } : sub
    );
    setSubdomains(updatedSubdomains);
    onUpdate?.({ subdomains: updatedSubdomains });
  };

  const checkSubdomainStatus = async (subdomain) => {
    setLoading(true);
    try {
      // Simulate health check
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const mockStatus = Math.random() > 0.1 ? 'active' : 'error';
      const mockResponseTime = Math.floor(Math.random() * 300) + 50;
      
      handleUpdateSubdomain(subdomain.id, {
        status: mockStatus,
        responseTime: mockResponseTime,
        lastChecked: new Date().toISOString()
      });
      
    } catch (error) {
      handleUpdateSubdomain(subdomain.id, {
        status: 'error',
        lastChecked: new Date().toISOString()
      });
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100';
      case 'inactive': return 'text-gray-600 bg-gray-100';
      case 'error': return 'text-red-600 bg-red-100';
      case 'maintenance': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-medium text-secondary-900 flex items-center">
          <SafeIcon icon={FiLink} className="w-4 h-4 mr-2 text-purple-500" />
          Subdomains ({subdomains.length})
        </h4>
        <button
          onClick={() => setShowAddSubdomain(!showAddSubdomain)}
          className="text-xs bg-purple-600 text-white px-3 py-1 rounded hover:bg-purple-700 transition-colors flex items-center space-x-1"
        >
          <SafeIcon icon={FiPlus} className="w-3 h-3" />
          <span>Add Subdomain</span>
        </button>
      </div>

      {/* Add Subdomain Form */}
      <AnimatePresence>
        {showAddSubdomain && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg space-y-4">
              <h5 className="text-sm font-medium text-purple-900">Add New Subdomain</h5>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-purple-700 mb-1">
                    Subdomain Name
                  </label>
                  <div className="flex items-center">
                    <input
                      type="text"
                      value={newSubdomain.name}
                      onChange={(e) => setNewSubdomain({ ...newSubdomain, name: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '') })}
                      className="flex-1 px-2 py-1 text-sm border border-purple-300 rounded-l focus:ring-1 focus:ring-purple-500"
                      placeholder="api"
                    />
                    <span className="px-2 py-1 text-sm bg-purple-100 border border-l-0 border-purple-300 rounded-r text-purple-700">
                      .{asset.url?.replace(/^https?:\/\//, '').replace(/\/.*$/, '')}
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-purple-700 mb-1">
                    Purpose
                  </label>
                  <select
                    value={newSubdomain.purpose}
                    onChange={(e) => setNewSubdomain({ ...newSubdomain, purpose: e.target.value })}
                    className="w-full px-2 py-1 text-sm border border-purple-300 rounded focus:ring-1 focus:ring-purple-500"
                  >
                    <option value="">Select Purpose</option>
                    {purposes.map(purpose => (
                      <option key={purpose.value} value={purpose.value}>{purpose.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-purple-700 mb-1">
                    Redirect Type
                  </label>
                  <select
                    value={newSubdomain.redirectType}
                    onChange={(e) => setNewSubdomain({ ...newSubdomain, redirectType: e.target.value })}
                    className="w-full px-2 py-1 text-sm border border-purple-300 rounded focus:ring-1 focus:ring-purple-500"
                  >
                    {redirectTypes.map(type => (
                      <option key={type.value} value={type.value}>{type.label}</option>
                    ))}
                  </select>
                </div>

                {newSubdomain.redirectType !== 'none' && (
                  <div>
                    <label className="block text-xs font-medium text-purple-700 mb-1">
                      Target URL
                    </label>
                    <input
                      type="url"
                      value={newSubdomain.targetUrl}
                      onChange={(e) => setNewSubdomain({ ...newSubdomain, targetUrl: e.target.value })}
                      className="w-full px-2 py-1 text-sm border border-purple-300 rounded focus:ring-1 focus:ring-purple-500"
                      placeholder="https://example.com"
                    />
                  </div>
                )}
              </div>

              <div className="flex items-center space-x-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={newSubdomain.sslEnabled}
                    onChange={(e) => setNewSubdomain({ ...newSubdomain, sslEnabled: e.target.checked })}
                    className="rounded border-purple-300 text-purple-600 focus:ring-purple-500"
                  />
                  <span className="ml-2 text-xs text-purple-700">Enable SSL</span>
                </label>
              </div>

              <div className="flex space-x-2">
                <button
                  onClick={handleAddSubdomain}
                  disabled={!newSubdomain.name}
                  className="px-3 py-1 text-xs bg-purple-600 text-white rounded hover:bg-purple-700 disabled:opacity-50"
                >
                  Add Subdomain
                </button>
                <button
                  onClick={() => setShowAddSubdomain(false)}
                  className="px-3 py-1 text-xs text-purple-600 border border-purple-300 rounded hover:bg-purple-50"
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subdomains List */}
      <div className="space-y-3">
        {subdomains.map((subdomain) => (
          <motion.div
            key={subdomain.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="border border-secondary-200 rounded-lg p-4"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <SafeIcon icon={FiLink} className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <h5 className="font-medium text-secondary-900">{subdomain.fullDomain}</h5>
                  <p className="text-sm text-secondary-600">
                    {purposes.find(p => p.value === subdomain.purpose)?.label || 'Other'}
                    {subdomain.redirectType !== 'none' && (
                      <span className="ml-2 text-xs text-purple-600">
                        ({redirectTypes.find(r => r.value === subdomain.redirectType)?.label})
                      </span>
                    )}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-1">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(subdomain.status)}`}>
                  {subdomain.status}
                </span>
                <button
                  onClick={() => checkSubdomainStatus(subdomain)}
                  disabled={loading}
                  className="p-1 text-secondary-400 hover:text-purple-600 rounded"
                  title="Check Status"
                >
                  <SafeIcon icon={FiActivity} className="w-4 h-4" />
                </button>
                <button
                  onClick={() => window.open(`https://${subdomain.fullDomain}`, '_blank')}
                  className="p-1 text-secondary-400 hover:text-secondary-600 rounded"
                  title="Open Subdomain"
                >
                  <SafeIcon icon={FiExternalLink} className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDeleteSubdomain(subdomain.id)}
                  className="p-1 text-secondary-400 hover:text-red-600 rounded"
                >
                  <SafeIcon icon={FiTrash2} className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-secondary-500">Response Time:</span>
                <p className={`font-medium ${subdomain.responseTime < 200 ? 'text-green-600' : subdomain.responseTime < 500 ? 'text-yellow-600' : 'text-red-600'}`}>
                  {subdomain.responseTime}ms
                </p>
              </div>
              <div>
                <span className="text-secondary-500">Uptime:</span>
                <p className={`font-medium ${subdomain.uptime >= 99 ? 'text-green-600' : subdomain.uptime >= 95 ? 'text-yellow-600' : 'text-red-600'}`}>
                  {subdomain.uptime?.toFixed(1)}%
                </p>
              </div>
              <div>
                <span className="text-secondary-500">SSL:</span>
                <p className={`font-medium ${subdomain.sslEnabled ? 'text-green-600' : 'text-red-600'}`}>
                  {subdomain.sslEnabled ? 'Enabled' : 'Disabled'}
                </p>
              </div>
              <div>
                <span className="text-secondary-500">Last Check:</span>
                <p className="font-medium text-secondary-900">
                  {new Date(subdomain.lastChecked).toLocaleTimeString()}
                </p>
              </div>
            </div>

            {subdomain.targetUrl && (
              <div className="mt-3 pt-3 border-t border-secondary-100">
                <span className="text-secondary-500 text-sm">Redirects to:</span>
                <p className="text-sm text-secondary-900 break-all">{subdomain.targetUrl}</p>
              </div>
            )}

            {subdomain.createdAt && (
              <div className="text-xs text-secondary-500 mt-2">
                Created: {new Date(subdomain.createdAt).toLocaleDateString()}
                {subdomain.updatedAt && subdomain.updatedAt !== subdomain.createdAt && (
                  <span> • Updated: {new Date(subdomain.updatedAt).toLocaleDateString()}</span>
                )}
              </div>
            )}
          </motion.div>
        ))}

        {subdomains.length === 0 && !showAddSubdomain && (
          <div className="text-center py-6 text-secondary-500 text-sm border border-dashed border-secondary-300 rounded-lg">
            <SafeIcon icon={FiLink} className="w-8 h-8 mx-auto mb-2 text-secondary-400" />
            <p>No subdomains configured</p>
            <p className="text-xs mt-1">Add subdomains to manage different services under your domain</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SubdomainManager;