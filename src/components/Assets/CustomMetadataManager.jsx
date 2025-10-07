import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../../common/SafeIcon';
import { assetService } from '../../services/assetService';

const { FiPlus, FiEdit, FiTrash2, FiSave, FiX, FiTag, FiDatabase } = FiIcons;

const CustomMetadataManager = ({ asset, onUpdate }) => {
  const [metadata, setMetadata] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const [editingField, setEditingField] = useState(null);
  const [newField, setNewField] = useState({ key: '', value: '', type: 'text' });
  const [showAddForm, setShowAddForm] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (asset?.customMetadata) {
      setMetadata(asset.customMetadata);
    }
  }, [asset]);

  const fieldTypes = [
    { value: 'text', label: 'Text' },
    { value: 'number', label: 'Number' },
    { value: 'url', label: 'URL' },
    { value: 'email', label: 'Email' },
    { value: 'date', label: 'Date' },
    { value: 'boolean', label: 'Yes/No' },
    { value: 'json', label: 'JSON' }
  ];

  const handleAddField = async () => {
    if (!newField.key.trim()) return;
    
    setSaving(true);
    try {
      const updatedMetadata = {
        ...metadata,
        [newField.key]: {
          value: newField.value,
          type: newField.type,
          createdAt: new Date().toISOString()
        }
      };
      
      setMetadata(updatedMetadata);
      
      // Update the asset via API
      await assetService.updateAsset(asset.id, {
        customMetadata: updatedMetadata
      });
      
      // Notify parent component
      onUpdate?.({ customMetadata: updatedMetadata });
      
      setNewField({ key: '', value: '', type: 'text' });
      setShowAddForm(false);
    } catch (error) {
      console.error('Error adding custom field:', error);
      alert('Failed to add custom field. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateField = async (key, updates) => {
    setSaving(true);
    try {
      const updatedMetadata = {
        ...metadata,
        [key]: {
          ...metadata[key],
          ...updates,
          updatedAt: new Date().toISOString()
        }
      };
      
      setMetadata(updatedMetadata);
      
      // Update the asset via API
      await assetService.updateAsset(asset.id, {
        customMetadata: updatedMetadata
      });
      
      // Notify parent component
      onUpdate?.({ customMetadata: updatedMetadata });
      
      setEditingField(null);
    } catch (error) {
      console.error('Error updating custom field:', error);
      alert('Failed to update custom field. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteField = async (key) => {
    if (!confirm(`Are you sure you want to delete the field "${key}"?`)) return;
    
    setSaving(true);
    try {
      const updatedMetadata = { ...metadata };
      delete updatedMetadata[key];
      
      setMetadata(updatedMetadata);
      
      // Update the asset via API
      await assetService.updateAsset(asset.id, {
        customMetadata: updatedMetadata
      });
      
      // Notify parent component
      onUpdate?.({ customMetadata: updatedMetadata });
    } catch (error) {
      console.error('Error deleting custom field:', error);
      alert('Failed to delete custom field. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const formatValue = (field) => {
    if (!field) return '';

    switch (field.type) {
      case 'boolean':
        return field.value ? 'Yes' : 'No';
      case 'date':
        return field.value ? new Date(field.value).toLocaleDateString() : '';
      case 'url':
        return field.value ? (
          <a
            href={field.value}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-600 hover:text-primary-700 underline"
          >
            {field.value}
          </a>
        ) : '';
      case 'email':
        return field.value ? (
          <a
            href={`mailto:${field.value}`}
            className="text-primary-600 hover:text-primary-700 underline"
          >
            {field.value}
          </a>
        ) : '';
      case 'json':
        try {
          return (
            <pre className="text-xs bg-secondary-100 p-2 rounded overflow-x-auto">
              {JSON.stringify(JSON.parse(field.value || '{}'), null, 2)}
            </pre>
          );
        } catch {
          return field.value || '';
        }
      default:
        return field.value || '';
    }
  };

  const renderEditForm = (key, field) => (
    <div className="space-y-3 p-3 bg-secondary-50 rounded-lg">
      <div>
        <label className="block text-xs font-medium text-secondary-700 mb-1">
          Field Name
        </label>
        <input
          type="text"
          value={key}
          disabled
          className="w-full px-2 py-1 text-sm border border-secondary-300 rounded bg-secondary-100 text-secondary-600"
        />
      </div>
      <div>
        <label className="block text-xs font-medium text-secondary-700 mb-1">
          Type
        </label>
        <select
          value={field.type}
          onChange={(e) => handleUpdateField(key, { type: e.target.value })}
          className="w-full px-2 py-1 text-sm border border-secondary-300 rounded focus:ring-1 focus:ring-primary-500"
          disabled={saving}
        >
          {fieldTypes.map(type => (
            <option key={type.value} value={type.value}>{type.label}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-xs font-medium text-secondary-700 mb-1">
          Value
        </label>
        {field.type === 'boolean' ? (
          <select
            value={field.value}
            onChange={(e) => handleUpdateField(key, { value: e.target.value === 'true' })}
            className="w-full px-2 py-1 text-sm border border-secondary-300 rounded focus:ring-1 focus:ring-primary-500"
            disabled={saving}
          >
            <option value="true">Yes</option>
            <option value="false">No</option>
          </select>
        ) : field.type === 'json' ? (
          <textarea
            value={field.value}
            onChange={(e) => handleUpdateField(key, { value: e.target.value })}
            className="w-full px-2 py-1 text-sm border border-secondary-300 rounded focus:ring-1 focus:ring-primary-500"
            rows="4"
            placeholder="Enter valid JSON"
            disabled={saving}
          />
        ) : (
          <input
            type={field.type === 'date' ? 'date' : field.type === 'number' ? 'number' : 'text'}
            value={field.value}
            onChange={(e) => handleUpdateField(key, { value: e.target.value })}
            className="w-full px-2 py-1 text-sm border border-secondary-300 rounded focus:ring-1 focus:ring-primary-500"
            disabled={saving}
          />
        )}
      </div>
      <div className="flex space-x-2">
        <button
          onClick={() => setEditingField(null)}
          className="px-3 py-1 text-xs text-secondary-600 bg-secondary-200 rounded hover:bg-secondary-300"
          disabled={saving}
        >
          Cancel
        </button>
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-medium text-secondary-900 flex items-center">
          <SafeIcon icon={FiDatabase} className="w-4 h-4 mr-2 text-blue-500" />
          Custom Fields ({Object.keys(metadata).length})
        </h4>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="text-xs bg-primary-600 text-white px-3 py-1 rounded hover:bg-primary-700 transition-colors flex items-center space-x-1"
          disabled={saving}
        >
          <SafeIcon icon={FiPlus} className="w-3 h-3" />
          <span>Add Field</span>
        </button>
      </div>

      {/* Add New Field Form */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="p-4 bg-primary-50 border border-primary-200 rounded-lg space-y-3">
              <h5 className="text-sm font-medium text-primary-900">Add New Field</h5>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-primary-700 mb-1">
                    Field Name
                  </label>
                  <input
                    type="text"
                    value={newField.key}
                    onChange={(e) => setNewField({ ...newField, key: e.target.value })}
                    className="w-full px-2 py-1 text-sm border border-primary-300 rounded focus:ring-1 focus:ring-primary-500"
                    placeholder="e.g., License Key"
                    disabled={saving}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-primary-700 mb-1">
                    Type
                  </label>
                  <select
                    value={newField.type}
                    onChange={(e) => setNewField({ ...newField, type: e.target.value })}
                    className="w-full px-2 py-1 text-sm border border-primary-300 rounded focus:ring-1 focus:ring-primary-500"
                    disabled={saving}
                  >
                    {fieldTypes.map(type => (
                      <option key={type.value} value={type.value}>{type.label}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-primary-700 mb-1">
                  Value
                </label>
                {newField.type === 'boolean' ? (
                  <select
                    value={newField.value}
                    onChange={(e) => setNewField({ ...newField, value: e.target.value === 'true' })}
                    className="w-full px-2 py-1 text-sm border border-primary-300 rounded focus:ring-1 focus:ring-primary-500"
                    disabled={saving}
                  >
                    <option value="true">Yes</option>
                    <option value="false">No</option>
                  </select>
                ) : newField.type === 'json' ? (
                  <textarea
                    value={newField.value}
                    onChange={(e) => setNewField({ ...newField, value: e.target.value })}
                    className="w-full px-2 py-1 text-sm border border-primary-300 rounded focus:ring-1 focus:ring-primary-500"
                    rows="3"
                    placeholder="Enter valid JSON"
                    disabled={saving}
                  />
                ) : (
                  <input
                    type={newField.type === 'date' ? 'date' : newField.type === 'number' ? 'number' : 'text'}
                    value={newField.value}
                    onChange={(e) => setNewField({ ...newField, value: e.target.value })}
                    className="w-full px-2 py-1 text-sm border border-primary-300 rounded focus:ring-1 focus:ring-primary-500"
                    placeholder="Enter value"
                    disabled={saving}
                  />
                )}
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={handleAddField}
                  disabled={!newField.key.trim() || saving}
                  className="px-3 py-1 text-xs bg-primary-600 text-white rounded hover:bg-primary-700 disabled:opacity-50 flex items-center space-x-1"
                >
                  {saving && (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-3 h-3 border border-white border-t-transparent rounded-full"
                    />
                  )}
                  <span>Add Field</span>
                </button>
                <button
                  onClick={() => {
                    setShowAddForm(false);
                    setNewField({ key: '', value: '', type: 'text' });
                  }}
                  className="px-3 py-1 text-xs text-primary-600 border border-primary-300 rounded hover:bg-primary-50"
                  disabled={saving}
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Existing Fields */}
      <div className="space-y-3">
        {Object.entries(metadata).map(([key, field]) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="border border-secondary-200 rounded-lg p-3"
          >
            {editingField === key ? (
              renderEditForm(key, field)
            ) : (
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <SafeIcon icon={FiTag} className="w-3 h-3 text-secondary-400" />
                    <span className="text-sm font-medium text-secondary-900">{key}</span>
                    <span className="px-1 py-0.5 text-xs bg-secondary-100 text-secondary-600 rounded">
                      {field.type}
                    </span>
                  </div>
                  <div className="text-sm text-secondary-700 break-words">
                    {formatValue(field)}
                  </div>
                  {field.createdAt && (
                    <div className="text-xs text-secondary-500 mt-1">
                      Added: {new Date(field.createdAt).toLocaleDateString()}
                      {field.updatedAt && field.updatedAt !== field.createdAt && (
                        <span>
                          {' • Updated: '}
                          {new Date(field.updatedAt).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  )}
                </div>
                <div className="flex items-center space-x-1 ml-3">
                  <button
                    onClick={() => setEditingField(key)}
                    className="p-1 text-secondary-400 hover:text-secondary-600 rounded"
                    disabled={saving}
                  >
                    <SafeIcon icon={FiEdit} className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => handleDeleteField(key)}
                    className="p-1 text-secondary-400 hover:text-red-600 rounded"
                    disabled={saving}
                  >
                    <SafeIcon icon={FiTrash2} className="w-3 h-3" />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        ))}

        {Object.keys(metadata).length === 0 && !showAddForm && (
          <div className="text-center py-6 text-secondary-500 text-sm border border-dashed border-secondary-300 rounded-lg">
            <SafeIcon icon={FiDatabase} className="w-8 h-8 mx-auto mb-2 text-secondary-400" />
            <p>No custom fields yet</p>
            <p className="text-xs mt-1">Add custom fields to store additional asset information</p>
          </div>
        )}
      </div>

      {saving && (
        <div className="text-center py-2">
          <span className="text-xs text-secondary-500">Saving changes...</span>
        </div>
      )}
    </div>
  );
};

export default CustomMetadataManager;