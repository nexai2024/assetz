import React from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../../common/SafeIcon';

const { FiKey, FiEye, FiEyeOff, FiEdit, FiTrash2, FiLink, FiServer, FiDatabase, FiTerminal, FiShield, FiMoreHorizontal } = FiIcons;

const CredentialCard = ({ credential, showPassword, onTogglePassword, onEdit, onDelete, onLink }) => {
  const getCredentialIcon = (type) => {
    switch (type) {
      case 'login': return FiKey;
      case 'api': return FiServer;
      case 'database': return FiDatabase;
      case 'ssh': return FiTerminal;
      case 'certificate': return FiShield;
      default: return FiKey;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'login': return 'bg-blue-100 text-blue-800';
      case 'api': return 'bg-green-100 text-green-800';
      case 'database': return 'bg-purple-100 text-purple-800';
      case 'ssh': return 'bg-orange-100 text-orange-800';
      case 'certificate': return 'bg-red-100 text-red-800';
      default: return 'bg-secondary-100 text-secondary-800';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6 hover:shadow-lg transition-all"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
            <SafeIcon icon={getCredentialIcon(credential.type)} className="w-6 h-6 text-primary-600" />
          </div>
          <div>
            <h3 className="font-semibold text-secondary-900">{credential.name}</h3>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(credential.type)}`}>
              {credential.type}
            </span>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onTogglePassword}
            className="p-1.5 text-secondary-400 hover:text-secondary-600 hover:bg-secondary-50 rounded transition-colors"
          >
            <SafeIcon icon={showPassword ? FiEyeOff : FiEye} className="w-3.5 h-3.5" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onEdit}
            className="p-1.5 text-secondary-400 hover:text-primary-600 hover:bg-primary-50 rounded transition-colors"
          >
            <SafeIcon icon={FiEdit} className="w-3.5 h-3.5" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onDelete}
            className="p-1.5 text-secondary-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
          >
            <SafeIcon icon={FiTrash2} className="w-3.5 h-3.5" />
          </motion.button>
        </div>
      </div>

      <div className="space-y-3">
        {credential.username && (
          <div>
            <label className="text-xs text-secondary-500 uppercase tracking-wide">Username</label>
            <p className="text-sm text-secondary-900 font-mono break-all">{credential.username}</p>
          </div>
        )}

        {credential.password && (
          <div>
            <label className="text-xs text-secondary-500 uppercase tracking-wide">Password</label>
            <p className="text-sm text-secondary-900 font-mono break-all">
              {showPassword ? credential.password : '••••••••••••'}
            </p>
          </div>
        )}

        {credential.apiKey && (
          <div>
            <label className="text-xs text-secondary-500 uppercase tracking-wide">API Key</label>
            <p className="text-sm text-secondary-900 font-mono break-all">
              {showPassword ? credential.apiKey : '••••••••••••'}
            </p>
          </div>
        )}

        {credential.notes && (
          <div>
            <label className="text-xs text-secondary-500 uppercase tracking-wide">Notes</label>
            <p className="text-sm text-secondary-700">{credential.notes}</p>
          </div>
        )}
      </div>

      {credential.linkedAssets && credential.linkedAssets.length > 0 && (
        <div className="mt-4 pt-4 border-t border-secondary-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-secondary-500 mb-1">Linked to Assets</p>
              <div className="flex flex-wrap gap-1">
                {credential.linkedAssets.slice(0, 2).map((asset) => (
                  <span
                    key={asset.id}
                    className="px-2 py-1 bg-secondary-100 text-secondary-700 rounded text-xs"
                  >
                    {asset.name}
                  </span>
                ))}
                {credential.linkedAssets.length > 2 && (
                  <span className="px-2 py-1 bg-secondary-100 text-secondary-700 rounded text-xs">
                    +{credential.linkedAssets.length - 2} more
                  </span>
                )}
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onLink}
              className="p-2 text-secondary-400 hover:text-primary-600 hover:bg-primary-50 rounded transition-colors"
            >
              <SafeIcon icon={FiLink} className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mt-4 pt-4 border-t border-secondary-100">
        <p className="text-xs text-secondary-500">
          Created: {formatDate(credential.createdAt)}
        </p>
        {credential.linkedAssets?.length === 0 && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onLink}
            className="text-xs text-primary-600 hover:text-primary-700 font-medium"
          >
            Link to Asset
          </motion.button>
        )}
      </div>
    </motion.div>
  );
};

export default CredentialCard;