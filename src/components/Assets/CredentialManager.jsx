import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../../common/SafeIcon';
import { credentialService } from '../../services/credentialService';

const { FiPlus, FiEye, FiEyeOff, FiEdit, FiTrash2, FiKey, FiLock } = FiIcons;

const CredentialManager = ({ assetId, onCredentialLinked }) => {
  const [credentials, setCredentials] = useState([]);
  const [availableCredentials, setAvailableCredentials] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showLinkModal, setShowLinkModal] = useState(false);
  const [visiblePasswords, setVisiblePasswords] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (assetId) {
      loadCredentials();
      loadAvailableCredentials();
    }
  }, [assetId]);

  const loadCredentials = async () => {
    try {
      const data = await credentialService.getAssetCredentials(assetId);
      setCredentials(data);
    } catch (error) {
      console.error('Error loading credentials:', error);
    }
  };

  const loadAvailableCredentials = async () => {
    try {
      const data = await credentialService.getAllCredentials();
      setAvailableCredentials(data);
    } catch (error) {
      console.error('Error loading available credentials:', error);
    }
  };

  const togglePasswordVisibility = (credentialId) => {
    setVisiblePasswords(prev => ({
      ...prev,
      [credentialId]: !prev[credentialId]
    }));
  };

  const handleDeleteCredential = async (credentialId) => {
    if (!confirm('Are you sure you want to remove this credential link?')) return;

    try {
      await credentialService.unlinkCredential(assetId, credentialId);
      await loadCredentials();
      onCredentialLinked?.();
    } catch (error) {
      console.error('Error removing credential:', error);
      alert('Failed to remove credential. Please try again.');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-medium text-secondary-900 flex items-center">
          <SafeIcon icon={FiKey} className="w-4 h-4 mr-2" />
          Linked Credentials
        </h4>
        <div className="flex space-x-2">
          <button
            onClick={() => setShowCreateModal(true)}
            className="text-xs bg-primary-600 text-white px-3 py-1 rounded hover:bg-primary-700 transition-colors"
          >
            Create New
          </button>
          <button
            onClick={() => setShowLinkModal(true)}
            className="text-xs bg-secondary-600 text-white px-3 py-1 rounded hover:bg-secondary-700 transition-colors"
          >
            Link Existing
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {credentials.map((credential) => (
          <motion.div
            key={credential.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-3 bg-secondary-50 border border-secondary-200 rounded-lg"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <SafeIcon icon={FiLock} className="w-4 h-4 text-secondary-600" />
                <span className="text-sm font-medium text-secondary-900">
                  {credential.name}
                </span>
                <span className="text-xs text-secondary-500 capitalize">
                  {credential.type}
                </span>
              </div>
              <div className="flex space-x-1">
                <button
                  onClick={() => togglePasswordVisibility(credential.id)}
                  className="p-1 text-secondary-400 hover:text-secondary-600 rounded"
                >
                  <SafeIcon icon={visiblePasswords[credential.id] ? FiEyeOff : FiEye} className="w-3 h-3" />
                </button>
                <button
                  onClick={() => handleDeleteCredential(credential.id)}
                  className="p-1 text-secondary-400 hover:text-red-600 rounded"
                >
                  <SafeIcon icon={FiTrash2} className="w-3 h-3" />
                </button>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              {credential.username && (
                <div className="flex justify-between">
                  <span className="text-secondary-500">Username:</span>
                  <span className="font-mono text-secondary-700">{credential.username}</span>
                </div>
              )}
              {credential.password && (
                <div className="flex justify-between">
                  <span className="text-secondary-500">Password:</span>
                  <span className="font-mono text-secondary-700">
                    {visiblePasswords[credential.id] ? credential.password : '••••••••'}
                  </span>
                </div>
              )}
              {credential.apiKey && (
                <div className="flex justify-between">
                  <span className="text-secondary-500">API Key:</span>
                  <span className="font-mono text-secondary-700">
                    {visiblePasswords[credential.id] ? credential.apiKey : '••••••••'}
                  </span>
                </div>
              )}
              {credential.notes && (
                <div className="mt-2 pt-2 border-t border-secondary-200">
                  <span className="text-secondary-500">Notes:</span>
                  <p className="text-secondary-700 mt-1">{credential.notes}</p>
                </div>
              )}
            </div>
          </motion.div>
        ))}

        {credentials.length === 0 && (
          <div className="text-center py-4 text-secondary-500 text-sm">
            No credentials linked to this asset
          </div>
        )}
      </div>

      {/* Create Credential Modal */}
      <CreateCredentialModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        assetId={assetId}
        onCreated={() => {
          loadCredentials();
          loadAvailableCredentials();
          setShowCreateModal(false);
          onCredentialLinked?.();
        }}
      />

      {/* Link Existing Credential Modal */}
      <LinkCredentialModal
        isOpen={showLinkModal}
        onClose={() => setShowLinkModal(false)}
        assetId={assetId}
        availableCredentials={availableCredentials.filter(
          cred => !credentials.find(linked => linked.id === cred.id)
        )}
        onLinked={() => {
          loadCredentials();
          setShowLinkModal(false);
          onCredentialLinked?.();
        }}
      />
    </div>
  );
};

const CreateCredentialModal = ({ isOpen, onClose, assetId, onCreated }) => {
  const [formData, setFormData] = useState({
    name: '',
    type: 'login',
    username: '',
    password: '',
    apiKey: '',
    notes: ''
  });
  const [loading, setLoading] = useState(false);

  const credentialTypes = [
    { value: 'login', label: 'Login Credentials' },
    { value: 'api', label: 'API Key' },
    { value: 'database', label: 'Database Credentials' },
    { value: 'ssh', label: 'SSH Key' },
    { value: 'certificate', label: 'SSL Certificate' },
    { value: 'other', label: 'Other' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await credentialService.createCredential({
        ...formData,
        assetId
      });
      onCreated();
      setFormData({
        name: '',
        type: 'login',
        username: '',
        password: '',
        apiKey: '',
        notes: ''
      });
    } catch (error) {
      console.error('Error creating credential:', error);
      alert('Failed to create credential. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-lg p-6 w-full max-w-md mx-4"
      >
        <h3 className="text-lg font-semibold mb-4">Create New Credential</h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-1">
              Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 border border-secondary-300 rounded focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-1">
              Type
            </label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="w-full px-3 py-2 border border-secondary-300 rounded focus:ring-2 focus:ring-primary-500"
            >
              {credentialTypes.map(type => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          {(formData.type === 'login' || formData.type === 'database' || formData.type === 'ssh') && (
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1">
                Username
              </label>
              <input
                type="text"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                className="w-full px-3 py-2 border border-secondary-300 rounded focus:ring-2 focus:ring-primary-500"
              />
            </div>
          )}

          {(formData.type === 'login' || formData.type === 'database') && (
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1">
                Password
              </label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-3 py-2 border border-secondary-300 rounded focus:ring-2 focus:ring-primary-500"
              />
            </div>
          )}

          {formData.type === 'api' && (
            <div>
              <label className="block text-sm font-medium text-secondary-700 mb-1">
                API Key
              </label>
              <input
                type="password"
                value={formData.apiKey}
                onChange={(e) => setFormData({ ...formData, apiKey: e.target.value })}
                className="w-full px-3 py-2 border border-secondary-300 rounded focus:ring-2 focus:ring-primary-500"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-secondary-700 mb-1">
              Notes
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full px-3 py-2 border border-secondary-300 rounded focus:ring-2 focus:ring-primary-500"
              rows="3"
            />
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 text-secondary-700 bg-secondary-100 rounded hover:bg-secondary-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-700 disabled:opacity-50"
            >
              {loading ? 'Creating...' : 'Create'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

const LinkCredentialModal = ({ isOpen, onClose, assetId, availableCredentials, onLinked }) => {
  const [selectedCredentials, setSelectedCredentials] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await Promise.all(
        selectedCredentials.map(credId =>
          credentialService.linkCredential(assetId, credId)
        )
      );
      onLinked();
      setSelectedCredentials([]);
    } catch (error) {
      console.error('Error linking credentials:', error);
      alert('Failed to link credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-lg p-6 w-full max-w-md mx-4"
      >
        <h3 className="text-lg font-semibold mb-4">Link Existing Credentials</h3>
        
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {availableCredentials.map(credential => (
            <label
              key={credential.id}
              className="flex items-center space-x-3 p-3 border border-secondary-200 rounded hover:bg-secondary-50 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedCredentials.includes(credential.id)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setSelectedCredentials([...selectedCredentials, credential.id]);
                  } else {
                    setSelectedCredentials(selectedCredentials.filter(id => id !== credential.id));
                  }
                }}
                className="rounded border-secondary-300 text-primary-600"
              />
              <div className="flex-1">
                <div className="font-medium text-secondary-900">{credential.name}</div>
                <div className="text-xs text-secondary-500 capitalize">{credential.type}</div>
              </div>
            </label>
          ))}
          {availableCredentials.length === 0 && (
            <div className="text-center py-4 text-secondary-500">
              No available credentials to link
            </div>
          )}
        </div>

        <div className="flex space-x-3 pt-4 mt-4 border-t border-secondary-200">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 text-secondary-700 bg-secondary-100 rounded hover:bg-secondary-200"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading || selectedCredentials.length === 0}
            className="flex-1 px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-700 disabled:opacity-50"
          >
            {loading ? 'Linking...' : `Link ${selectedCredentials.length} Credential${selectedCredentials.length !== 1 ? 's' : ''}`}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default CredentialManager;