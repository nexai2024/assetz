import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../../common/SafeIcon';
import { assetService } from '../../services/assetService';

const { FiLink2, FiPlus, FiArrowRight, FiTrash2, FiExternalLink } = FiIcons;

const AssetLinker = ({ asset, onLinksChanged }) => {
  const [linkedAssets, setLinkedAssets] = useState([]);
  const [availableAssets, setAvailableAssets] = useState([]);
  const [showLinkModal, setShowLinkModal] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (asset?.id) {
      loadLinkedAssets();
      loadAvailableAssets();
    }
  }, [asset?.id]);

  const loadLinkedAssets = async () => {
    try {
      const data = await assetService.getLinkedAssets(asset.id);
      setLinkedAssets(data);
    } catch (error) {
      console.error('Error loading linked assets:', error);
    }
  };

  const loadAvailableAssets = async () => {
    try {
      const data = await assetService.getAssets();
      // Filter out current asset and already linked assets
      const available = data.filter(a => 
        a.id !== asset.id && 
        !linkedAssets.find(linked => linked.id === a.id)
      );
      setAvailableAssets(available);
    } catch (error) {
      console.error('Error loading available assets:', error);
    }
  };

  const handleUnlinkAsset = async (linkId) => {
    if (!confirm('Are you sure you want to remove this asset link?')) return;
    
    try {
      await assetService.unlinkAssets(asset.id, linkId);
      await loadLinkedAssets();
      onLinksChanged?.();
    } catch (error) {
      console.error('Error unlinking asset:', error);
    }
  };

  const getAssetIcon = (type) => {
    const icons = {
      domain: FiIcons.FiGlobe,
      website: FiIcons.FiServer,
      subdomain: FiIcons.FiLink,
      api: FiIcons.FiCode,
      webhook: FiIcons.FiZap,
      saas: FiIcons.FiCloud
    };
    return icons[type] || FiIcons.FiServer;
  };

  const getLinkTypeColor = (linkType) => {
    const colors = {
      PARENT_CHILD: 'bg-blue-100 text-blue-800',
      DEPENDENCY: 'bg-purple-100 text-purple-800',
      RELATED: 'bg-green-100 text-green-800',
      BACKUP: 'bg-yellow-100 text-yellow-800'
    };
    return colors[linkType] || 'bg-secondary-100 text-secondary-800';
  };

  const groupedLinks = linkedAssets.reduce((groups, link) => {
    const type = link.linkType || 'RELATED';
    if (!groups[type]) groups[type] = [];
    groups[type].push(link);
    return groups;
  }, {});

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-medium text-secondary-900 flex items-center">
          <SafeIcon icon={FiLink2} className="w-4 h-4 mr-2" />
          Linked Assets ({linkedAssets.length})
        </h4>
        <button
          onClick={() => setShowLinkModal(true)}
          className="text-xs bg-primary-600 text-white px-3 py-1 rounded hover:bg-primary-700 transition-colors flex items-center space-x-1"
        >
          <SafeIcon icon={FiPlus} className="w-3 h-3" />
          <span>Link Asset</span>
        </button>
      </div>

      <div className="space-y-4">
        {Object.entries(groupedLinks).map(([linkType, assets]) => (
          <div key={linkType} className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLinkTypeColor(linkType)}`}>
                {linkType.replace('_', ' ')}
              </span>
              <span className="text-xs text-secondary-500">({assets.length})</span>
            </div>
            
            <div className="space-y-2 ml-4">
              {assets.map((linkedAsset) => (
                <motion.div
                  key={linkedAsset.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center justify-between p-3 bg-secondary-50 border border-secondary-200 rounded-lg hover:bg-secondary-100 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                      <SafeIcon 
                        icon={getAssetIcon(linkedAsset.type)} 
                        className="w-4 h-4 text-primary-600" 
                      />
                    </div>
                    <div>
                      <div className="font-medium text-secondary-900 text-sm">
                        {linkedAsset.name}
                      </div>
                      <div className="text-xs text-secondary-500 capitalize">
                        {linkedAsset.type} • {linkedAsset.status}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-1">
                    <button
                      onClick={() => window.open(linkedAsset.url, '_blank')}
                      className="p-1 text-secondary-400 hover:text-secondary-600 rounded"
                      title="Open asset"
                    >
                      <SafeIcon icon={FiExternalLink} className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => handleUnlinkAsset(linkedAsset.id)}
                      className="p-1 text-secondary-400 hover:text-red-600 rounded"
                      title="Remove link"
                    >
                      <SafeIcon icon={FiTrash2} className="w-3 h-3" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
        
        {linkedAssets.length === 0 && (
          <div className="text-center py-6 text-secondary-500 text-sm border border-dashed border-secondary-300 rounded-lg">
            <SafeIcon icon={FiLink2} className="w-8 h-8 mx-auto mb-2 text-secondary-400" />
            <p>No linked assets</p>
            <p className="text-xs mt-1">Link related assets to see their relationships</p>
          </div>
        )}
      </div>

      {/* Link Asset Modal */}
      <LinkAssetModal
        isOpen={showLinkModal}
        onClose={() => setShowLinkModal(false)}
        currentAsset={asset}
        availableAssets={availableAssets}
        onLinked={() => {
          loadLinkedAssets();
          loadAvailableAssets();
          setShowLinkModal(false);
          onLinksChanged?.();
        }}
      />
    </div>
  );
};

const LinkAssetModal = ({ isOpen, onClose, currentAsset, availableAssets, onLinked }) => {
  const [selectedAssets, setSelectedAssets] = useState([]);
  const [linkType, setLinkType] = useState('RELATED');
  const [loading, setLoading] = useState(false);

  const linkTypes = [
    { value: 'RELATED', label: 'Related', description: 'Assets that are related but not dependent' },
    { value: 'DEPENDENCY', label: 'Dependency', description: 'Assets that this asset depends on' },
    { value: 'PARENT_CHILD', label: 'Parent/Child', description: 'Hierarchical relationship' },
    { value: 'BACKUP', label: 'Backup', description: 'Backup or failover assets' }
  ];

  const handleSubmit = async () => {
    setLoading(true);
    
    try {
      await Promise.all(
        selectedAssets.map(assetId => 
          assetService.linkAssets(currentAsset.id, assetId, linkType)
        )
      );
      onLinked();
      setSelectedAssets([]);
    } catch (error) {
      console.error('Error linking assets:', error);
    } finally {
      setLoading(false);
    }
  };

  const getAssetIcon = (type) => {
    const icons = {
      domain: FiIcons.FiGlobe,
      website: FiIcons.FiServer,
      subdomain: FiIcons.FiLink,
      api: FiIcons.FiCode,
      webhook: FiIcons.FiZap,
      saas: FiIcons.FiCloud
    };
    return icons[type] || FiIcons.FiServer;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4 max-h-[80vh] overflow-hidden flex flex-col"
      >
        <h3 className="text-lg font-semibold mb-4">Link Assets to {currentAsset.name}</h3>
        
        <div className="mb-4">
          <label className="block text-sm font-medium text-secondary-700 mb-2">
            Link Type
          </label>
          <select
            value={linkType}
            onChange={(e) => setLinkType(e.target.value)}
            className="w-full px-3 py-2 border border-secondary-300 rounded focus:ring-2 focus:ring-primary-500"
          >
            {linkTypes.map(type => (
              <option key={type.value} value={type.value}>
                {type.label} - {type.description}
              </option>
            ))}
          </select>
        </div>

        <div className="flex-1 overflow-y-auto space-y-2 mb-4">
          <label className="block text-sm font-medium text-secondary-700 mb-2">
            Select Assets to Link
          </label>
          
          {availableAssets.map(asset => (
            <label
              key={asset.id}
              className="flex items-center space-x-3 p-3 border border-secondary-200 rounded hover:bg-secondary-50 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedAssets.includes(asset.id)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setSelectedAssets([...selectedAssets, asset.id]);
                  } else {
                    setSelectedAssets(selectedAssets.filter(id => id !== asset.id));
                  }
                }}
                className="rounded border-secondary-300 text-primary-600"
              />
              <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                <SafeIcon 
                  icon={getAssetIcon(asset.type)} 
                  className="w-4 h-4 text-primary-600" 
                />
              </div>
              <div className="flex-1">
                <div className="font-medium text-secondary-900">{asset.name}</div>
                <div className="text-xs text-secondary-500 capitalize">
                  {asset.type} • {asset.status}
                </div>
                <div className="text-xs text-secondary-400 truncate">
                  {asset.url}
                </div>
              </div>
              <div className="text-xs text-secondary-500">
                {asset.uptime}% uptime
              </div>
            </label>
          ))}
          
          {availableAssets.length === 0 && (
            <div className="text-center py-8 text-secondary-500">
              <SafeIcon icon={FiLink2} className="w-12 h-12 mx-auto mb-2 text-secondary-400" />
              <p>No available assets to link</p>
              <p className="text-sm mt-1">Create more assets to establish relationships</p>
            </div>
          )}
        </div>

        <div className="flex space-x-3 pt-4 border-t border-secondary-200">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 text-secondary-700 bg-secondary-100 rounded hover:bg-secondary-200"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading || selectedAssets.length === 0}
            className="flex-1 px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-700 disabled:opacity-50"
          >
            {loading ? 'Linking...' : `Link ${selectedAssets.length} Asset${selectedAssets.length !== 1 ? 's' : ''}`}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default AssetLinker;