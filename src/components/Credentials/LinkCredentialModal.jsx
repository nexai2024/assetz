import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../../common/SafeIcon';
import { assetService } from '../../services/assetService';
import { credentialService } from '../../services/credentialService';

const { FiX, FiLink } = FiIcons;

const LinkCredentialModal = ({ isOpen, onClose, credential, onLinked }) => {
  const [assets, setAssets] = useState([]);
  const [selectedAssets, setSelectedAssets] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && credential) {
      loadAssets();
    }
  }, [isOpen, credential]);

  const loadAssets = async () => {
    try {
      const data = await assetService.getAssets();
      // Filter out assets that are already linked to this credential
      const availableAssets = data.filter(asset => 
        !credential.linkedAssets?.find(linked => linked.id === asset.id)
      );
      setAssets(availableAssets);
    } catch (error) {
      console.error('Error loading assets:', error);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await Promise.all(
        selectedAssets.map(assetId =>
          credentialService.linkCredential(assetId, credential.id)
        )
      );
      onLinked();
      setSelectedAssets([]);
    } catch (error) {
      console.error('Error linking credential:', error);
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

  if (!isOpen || !credential) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4 max-h-[80vh] overflow-hidden flex flex-col"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Link "{credential.name}" to Assets</h3>
          <button
            onClick={onClose}
            className="p-2 text-secondary-400 hover:text-secondary-600 hover:bg-secondary-100 rounded-lg transition-colors"
          >
            <SafeIcon icon={FiX} className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-2 mb-4">
          <label className="block text-sm font-medium text-secondary-700 mb-2">
            Select Assets to Link
          </label>
          {assets.map(asset => (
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
                <SafeIcon icon={getAssetIcon(asset.type)} className="w-4 h-4 text-primary-600" />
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

          {assets.length === 0 && (
            <div className="text-center py-8 text-secondary-500">
              <SafeIcon icon={FiLink} className="w-12 h-12 mx-auto mb-2 text-secondary-400" />
              <p>No available assets to link</p>
              <p className="text-sm mt-1">All assets are already linked or no assets exist</p>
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

export default LinkCredentialModal;