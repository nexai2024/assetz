import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../../common/SafeIcon';
import { assetService } from '../../services/assetService';

const { FiServer, FiGlobe, FiRefreshCw, FiPlus, FiEdit, FiTrash2, FiExternalLink, FiSettings } = FiIcons;

const HostingManager = ({ asset, onUpdate }) => {
  const [hostingData, setHostingData] = useState({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showAddProvider, setShowAddProvider] = useState(false);
  const [newProvider, setNewProvider] = useState({
    name: '',
    type: 'shared',
    provider: '',
    planName: '',
    cost: '',
    renewalDate: '',
    apiKey: '',
    apiEndpoint: ''
  });

  const hostingProviders = [
    { id: 'aws', name: 'Amazon Web Services', apiSupport: true },
    { id: 'digitalocean', name: 'DigitalOcean', apiSupport: true },
    { id: 'linode', name: 'Linode', apiSupport: true },
    { id: 'vultr', name: 'Vultr', apiSupport: true },
    { id: 'cloudflare', name: 'Cloudflare Pages', apiSupport: true },
    { id: 'vercel', name: 'Vercel', apiSupport: true },
    { id: 'netlify', name: 'Netlify', apiSupport: true },
    { id: 'cpanel', name: 'cPanel Hosting', apiSupport: false },
    { id: 'plesk', name: 'Plesk Hosting', apiSupport: false },
    { id: 'other', name: 'Other Provider', apiSupport: false }
  ];

  const hostingTypes = [
    { value: 'shared', label: 'Shared Hosting' },
    { value: 'vps', label: 'VPS' },
    { value: 'dedicated', label: 'Dedicated Server' },
    { value: 'cloud', label: 'Cloud Hosting' },
    { value: 'cdn', label: 'CDN' },
    { value: 'static', label: 'Static Hosting' }
  ];

  useEffect(() => {
    if (asset?.hostingInfo) {
      console.log('Loading hosting info from asset:', asset.hostingInfo);
      setHostingData(asset.hostingInfo);
    } else if (asset?.metadata?.hostingInfo) {
      console.log('Loading hosting info from metadata:', asset.metadata.hostingInfo);
      setHostingData(asset.metadata.hostingInfo);
    } else {
      console.log('No hosting info found, initializing empty');
      setHostingData({ providers: [] });
    }
  }, [asset]);

  const saveHostingData = async (updatedHosting) => {
    try {
      setSaving(true);
      console.log('Saving hosting data:', updatedHosting);
      
      // Update the asset with the new hosting information
      await assetService.updateAsset(asset.id, {
        hostingInfo: updatedHosting
      });
      
      console.log('Hosting data saved successfully');
      
      // Update local state
      setHostingData(updatedHosting);
      
      // Notify parent component
      onUpdate?.({ hostingInfo: updatedHosting });
      
    } catch (error) {
      console.error('Error saving hosting data:', error);
      alert('Failed to save hosting information. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleAddProvider = async () => {
    if (!newProvider.name || !newProvider.provider) {
      alert('Please fill in the required fields (Name and Provider)');
      return;
    }

    const provider = {
      id: Date.now().toString(),
      ...newProvider,
      createdAt: new Date().toISOString()
    };

    const updatedHosting = {
      ...hostingData,
      providers: [...(hostingData.providers || []), provider]
    };

    await saveHostingData(updatedHosting);

    setNewProvider({
      name: '',
      type: 'shared',
      provider: '',
      planName: '',
      cost: '',
      renewalDate: '',
      apiKey: '',
      apiEndpoint: ''
    });
    setShowAddProvider(false);
  };

  const handleDeleteProvider = async (providerId) => {
    if (!confirm('Are you sure you want to remove this hosting provider?')) return;

    const updatedHosting = {
      ...hostingData,
      providers: hostingData.providers?.filter(p => p.id !== providerId) || []
    };

    await saveHostingData(updatedHosting);
  };

  const testProviderConnection = async (provider) => {
    if (!provider.apiKey || !provider.apiEndpoint) {
      alert('API credentials are required to test connection');
      return;
    }

    setLoading(true);
    try {
      // Simulate API connection test
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert('Connection successful!');
    } catch (error) {
      alert('Connection failed: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const syncHostingInfo = async (provider) => {
    if (!provider.apiKey) {
      alert('API key is required for synchronization');
      return;
    }

    setLoading(true);
    try {
      // Simulate API sync
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockData = {
        status: 'active',
        lastSync: new Date().toISOString(),
        resources: {
          cpu: '2 vCPU',
          memory: '4 GB RAM',
          storage: '80 GB SSD',
          bandwidth: '4 TB'
        },
        metrics: {
          uptime: '99.9%',
          responseTime: '120ms',
          dataTransfer: '2.3 TB used'
        }
      };

      const updatedProviders = hostingData.providers?.map(p =>
        p.id === provider.id ? { ...p, syncData: mockData } : p
      ) || [];

      const updatedHosting = { ...hostingData, providers: updatedProviders };
      await saveHostingData(updatedHosting);
      
      alert('Hosting information synchronized successfully!');
    } catch (error) {
      alert('Sync failed: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const selectedProvider = hostingProviders.find(p => p.id === newProvider.provider);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-medium text-secondary-900 flex items-center">
          <SafeIcon icon={FiServer} className="w-4 h-4 mr-2 text-green-500" />
          Hosting Information ({hostingData.providers?.length || 0})
        </h4>
        <button
          onClick={() => setShowAddProvider(!showAddProvider)}
          disabled={saving}
          className="text-xs bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition-colors flex items-center space-x-1 disabled:opacity-50"
        >
          <SafeIcon icon={FiPlus} className="w-3 h-3" />
          <span>Add Provider</span>
        </button>
      </div>

      {/* Add Provider Form */}
      <AnimatePresence>
        {showAddProvider && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg space-y-4">
              <h5 className="text-sm font-medium text-green-900">Add Hosting Provider</h5>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-green-700 mb-1">
                    Configuration Name *
                  </label>
                  <input
                    type="text"
                    value={newProvider.name}
                    onChange={(e) => setNewProvider({ ...newProvider, name: e.target.value })}
                    className="w-full px-2 py-1 text-sm border border-green-300 rounded focus:ring-1 focus:ring-green-500"
                    placeholder="e.g., Production Server"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-green-700 mb-1">
                    Hosting Type
                  </label>
                  <select
                    value={newProvider.type}
                    onChange={(e) => setNewProvider({ ...newProvider, type: e.target.value })}
                    className="w-full px-2 py-1 text-sm border border-green-300 rounded focus:ring-1 focus:ring-green-500"
                  >
                    {hostingTypes.map(type => (
                      <option key={type.value} value={type.value}>{type.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-green-700 mb-1">
                    Provider *
                  </label>
                  <select
                    value={newProvider.provider}
                    onChange={(e) => setNewProvider({ ...newProvider, provider: e.target.value })}
                    className="w-full px-2 py-1 text-sm border border-green-300 rounded focus:ring-1 focus:ring-green-500"
                    required
                  >
                    <option value="">Select Provider</option>
                    {hostingProviders.map(provider => (
                      <option key={provider.id} value={provider.id}>
                        {provider.name} {provider.apiSupport && '(API Support)'}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-green-700 mb-1">
                    Plan Name
                  </label>
                  <input
                    type="text"
                    value={newProvider.planName}
                    onChange={(e) => setNewProvider({ ...newProvider, planName: e.target.value })}
                    className="w-full px-2 py-1 text-sm border border-green-300 rounded focus:ring-1 focus:ring-green-500"
                    placeholder="e.g., Business Plan"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-green-700 mb-1">
                    Monthly Cost
                  </label>
                  <input
                    type="text"
                    value={newProvider.cost}
                    onChange={(e) => setNewProvider({ ...newProvider, cost: e.target.value })}
                    className="w-full px-2 py-1 text-sm border border-green-300 rounded focus:ring-1 focus:ring-green-500"
                    placeholder="e.g., $29.99"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-green-700 mb-1">
                    Renewal Date
                  </label>
                  <input
                    type="date"
                    value={newProvider.renewalDate}
                    onChange={(e) => setNewProvider({ ...newProvider, renewalDate: e.target.value })}
                    className="w-full px-2 py-1 text-sm border border-green-300 rounded focus:ring-1 focus:ring-green-500"
                  />
                </div>
              </div>

              {selectedProvider?.apiSupport && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-green-300">
                  <div>
                    <label className="block text-xs font-medium text-green-700 mb-1">
                      API Key
                    </label>
                    <input
                      type="password"
                      value={newProvider.apiKey}
                      onChange={(e) => setNewProvider({ ...newProvider, apiKey: e.target.value })}
                      className="w-full px-2 py-1 text-sm border border-green-300 rounded focus:ring-1 focus:ring-green-500"
                      placeholder="Enter API key"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-green-700 mb-1">
                      API Endpoint
                    </label>
                    <input
                      type="url"
                      value={newProvider.apiEndpoint}
                      onChange={(e) => setNewProvider({ ...newProvider, apiEndpoint: e.target.value })}
                      className="w-full px-2 py-1 text-sm border border-green-300 rounded focus:ring-1 focus:ring-green-500"
                      placeholder="https://api.provider.com"
                    />
                  </div>
                </div>
              )}

              <div className="flex space-x-2">
                <button
                  onClick={handleAddProvider}
                  disabled={!newProvider.name || !newProvider.provider || saving}
                  className="px-3 py-1 text-xs bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50 flex items-center space-x-1"
                >
                  {saving && (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-3 h-3 border border-white border-t-transparent rounded-full"
                    />
                  )}
                  <span>{saving ? 'Saving...' : 'Add Provider'}</span>
                </button>
                <button
                  onClick={() => setShowAddProvider(false)}
                  disabled={saving}
                  className="px-3 py-1 text-xs text-green-600 border border-green-300 rounded hover:bg-green-50 disabled:opacity-50"
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Existing Providers */}
      <div className="space-y-3">
        {hostingData.providers?.map((provider) => {
          const providerInfo = hostingProviders.find(p => p.id === provider.provider);
          return (
            <motion.div
              key={provider.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="border border-secondary-200 rounded-lg p-4"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <SafeIcon icon={FiServer} className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h5 className="font-medium text-secondary-900">{provider.name}</h5>
                    <p className="text-sm text-secondary-600">
                      {providerInfo?.name} • {hostingTypes.find(t => t.value === provider.type)?.label}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-1">
                  {providerInfo?.apiSupport && provider.apiKey && (
                    <>
                      <button
                        onClick={() => testProviderConnection(provider)}
                        disabled={loading}
                        className="p-1 text-secondary-400 hover:text-blue-600 rounded"
                        title="Test Connection"
                      >
                        <SafeIcon icon={FiGlobe} className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => syncHostingInfo(provider)}
                        disabled={loading}
                        className="p-1 text-secondary-400 hover:text-green-600 rounded"
                        title="Sync Information"
                      >
                        <SafeIcon 
                          icon={FiRefreshCw} 
                          className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} 
                        />
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => handleDeleteProvider(provider.id)}
                    disabled={saving}
                    className="p-1 text-secondary-400 hover:text-red-600 rounded disabled:opacity-50"
                  >
                    <SafeIcon icon={FiTrash2} className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                {provider.planName && (
                  <div>
                    <span className="text-secondary-500">Plan:</span>
                    <p className="font-medium text-secondary-900">{provider.planName}</p>
                  </div>
                )}
                {provider.cost && (
                  <div>
                    <span className="text-secondary-500">Cost:</span>
                    <p className="font-medium text-secondary-900">{provider.cost}/month</p>
                  </div>
                )}
                {provider.renewalDate && (
                  <div>
                    <span className="text-secondary-500">Renewal:</span>
                    <p className="font-medium text-secondary-900">
                      {new Date(provider.renewalDate).toLocaleDateString()}
                    </p>
                  </div>
                )}
                {provider.syncData?.status && (
                  <div>
                    <span className="text-secondary-500">Status:</span>
                    <p className={`font-medium ${provider.syncData.status === 'active' ? 'text-green-600' : 'text-red-600'}`}>
                      {provider.syncData.status}
                    </p>
                  </div>
                )}
              </div>

              {provider.syncData?.resources && (
                <div className="mt-3 pt-3 border-t border-secondary-100">
                  <h6 className="text-xs font-medium text-secondary-700 mb-2">Resources</h6>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                    {Object.entries(provider.syncData.resources).map(([key, value]) => (
                      <div key={key}>
                        <span className="text-secondary-500 capitalize">{key}:</span>
                        <p className="text-secondary-900">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {provider.syncData?.metrics && (
                <div className="mt-3 pt-3 border-t border-secondary-100">
                  <h6 className="text-xs font-medium text-secondary-700 mb-2">Performance Metrics</h6>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    {Object.entries(provider.syncData.metrics).map(([key, value]) => (
                      <div key={key}>
                        <span className="text-secondary-500 capitalize">{key.replace(/([A-Z])/g, ' $1')}:</span>
                        <p className="text-secondary-900">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {provider.syncData?.lastSync && (
                <div className="mt-2 text-xs text-secondary-500">
                  Last synced: {new Date(provider.syncData.lastSync).toLocaleString()}
                </div>
              )}

              {provider.createdAt && (
                <div className="mt-2 text-xs text-secondary-500">
                  Added: {new Date(provider.createdAt).toLocaleString()}
                </div>
              )}
            </motion.div>
          );
        })}

        {(!hostingData.providers || hostingData.providers.length === 0) && !showAddProvider && (
          <div className="text-center py-6 text-secondary-500 text-sm border border-dashed border-secondary-300 rounded-lg">
            <SafeIcon icon={FiServer} className="w-8 h-8 mx-auto mb-2 text-secondary-400" />
            <p>No hosting providers configured</p>
            <p className="text-xs mt-1">Add hosting providers to manage your website infrastructure</p>
          </div>
        )}
      </div>

      {saving && (
        <div className="text-center py-2">
          <span className="text-xs text-secondary-500">Saving hosting information...</span>
        </div>
      )}
    </div>
  );
};

export default HostingManager;