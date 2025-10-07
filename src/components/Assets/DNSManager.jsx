import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../../common/SafeIcon';

const { FiGlobe, FiPlus, FiEdit, FiTrash2, FiRefreshCw, FiExternalLink, FiShield } = FiIcons;

const DNSManager = ({ asset, onUpdate }) => {
  const [dnsData, setDnsData] = useState({});
  const [loading, setLoading] = useState(false);
  const [showAddRecord, setShowAddRecord] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [newRecord, setNewRecord] = useState({
    type: 'A',
    name: '',
    value: '',
    ttl: '3600',
    priority: ''
  });

  const recordTypes = [
    { value: 'A', label: 'A Record', description: 'Points to an IPv4 address' },
    { value: 'AAAA', label: 'AAAA Record', description: 'Points to an IPv6 address' },
    { value: 'CNAME', label: 'CNAME Record', description: 'Points to another domain name' },
    { value: 'MX', label: 'MX Record', description: 'Mail exchange record' },
    { value: 'TXT', label: 'TXT Record', description: 'Text record for verification' },
    { value: 'NS', label: 'NS Record', description: 'Name server record' },
    { value: 'SRV', label: 'SRV Record', description: 'Service record' },
    { value: 'PTR', label: 'PTR Record', description: 'Pointer record for reverse DNS' }
  ];

  const nameservers = [
    'Cloudflare',
    'AWS Route 53',
    'Google Cloud DNS',
    'DigitalOcean DNS',
    'Namecheap',
    'GoDaddy',
    'Other'
  ];

  useEffect(() => {
    if (asset?.dnsInfo) {
      setDnsData(asset.dnsInfo);
    }
  }, [asset]);

  const handleAddRecord = () => {
    if (!newRecord.name || !newRecord.value) return;

    const record = {
      id: Date.now().toString(),
      ...newRecord,
      createdAt: new Date().toISOString()
    };

    const updatedDns = {
      ...dnsData,
      records: [...(dnsData.records || []), record]
    };

    setDnsData(updatedDns);
    onUpdate?.({ dnsInfo: updatedDns });
    setNewRecord({ type: 'A', name: '', value: '', ttl: '3600', priority: '' });
    setShowAddRecord(false);
  };

  const handleUpdateRecord = (recordId, updates) => {
    const updatedRecords = dnsData.records?.map(record =>
      record.id === recordId ? { ...record, ...updates, updatedAt: new Date().toISOString() } : record
    ) || [];

    const updatedDns = { ...dnsData, records: updatedRecords };
    setDnsData(updatedDns);
    onUpdate?.({ dnsInfo: updatedDns });
    setEditingRecord(null);
  };

  const handleDeleteRecord = (recordId) => {
    if (!confirm('Are you sure you want to delete this DNS record?')) return;

    const updatedRecords = dnsData.records?.filter(record => record.id !== recordId) || [];
    const updatedDns = { ...dnsData, records: updatedRecords };
    
    setDnsData(updatedDns);
    onUpdate?.({ dnsInfo: updatedDns });
  };

  const updateNameservers = (nameservers) => {
    const updatedDns = { ...dnsData, nameservers };
    setDnsData(updatedDns);
    onUpdate?.({ dnsInfo: updatedDns });
  };

  const syncDNSRecords = async () => {
    setLoading(true);
    try {
      // Simulate DNS lookup
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockRecords = [
        { id: 'sync_1', type: 'A', name: '@', value: '192.168.1.1', ttl: '3600', synced: true },
        { id: 'sync_2', type: 'CNAME', name: 'www', value: asset.url, ttl: '3600', synced: true },
        { id: 'sync_3', type: 'MX', name: '@', value: 'mail.example.com', ttl: '3600', priority: '10', synced: true }
      ];

      const updatedDns = {
        ...dnsData,
        records: [...(dnsData.records || []), ...mockRecords],
        lastSync: new Date().toISOString()
      };

      setDnsData(updatedDns);
      onUpdate?.({ dnsInfo: updatedDns });
      alert('DNS records synchronized successfully!');
    } catch (error) {
      alert('Failed to sync DNS records: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const renderRecordForm = (record = newRecord, isEditing = false) => (
    <div className="space-y-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-blue-700 mb-1">
            Record Type
          </label>
          <select
            value={record.type}
            onChange={(e) => {
              if (isEditing) {
                handleUpdateRecord(record.id, { type: e.target.value });
              } else {
                setNewRecord({ ...newRecord, type: e.target.value });
              }
            }}
            className="w-full px-2 py-1 text-sm border border-blue-300 rounded focus:ring-1 focus:ring-blue-500"
          >
            {recordTypes.map(type => (
              <option key={type.value} value={type.value} title={type.description}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-blue-700 mb-1">
            Name
          </label>
          <input
            type="text"
            value={record.name}
            onChange={(e) => {
              if (isEditing) {
                handleUpdateRecord(record.id, { name: e.target.value });
              } else {
                setNewRecord({ ...newRecord, name: e.target.value });
              }
            }}
            className="w-full px-2 py-1 text-sm border border-blue-300 rounded focus:ring-1 focus:ring-blue-500"
            placeholder="@ or subdomain"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-blue-700 mb-1">
            Value
          </label>
          <input
            type="text"
            value={record.value}
            onChange={(e) => {
              if (isEditing) {
                handleUpdateRecord(record.id, { value: e.target.value });
              } else {
                setNewRecord({ ...newRecord, value: e.target.value });
              }
            }}
            className="w-full px-2 py-1 text-sm border border-blue-300 rounded focus:ring-1 focus:ring-blue-500"
            placeholder="IP address or domain"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-blue-700 mb-1">
            TTL (seconds)
          </label>
          <select
            value={record.ttl}
            onChange={(e) => {
              if (isEditing) {
                handleUpdateRecord(record.id, { ttl: e.target.value });
              } else {
                setNewRecord({ ...newRecord, ttl: e.target.value });
              }
            }}
            className="w-full px-2 py-1 text-sm border border-blue-300 rounded focus:ring-1 focus:ring-blue-500"
          >
            <option value="300">5 minutes</option>
            <option value="1800">30 minutes</option>
            <option value="3600">1 hour</option>
            <option value="14400">4 hours</option>
            <option value="86400">1 day</option>
          </select>
        </div>

        {(record.type === 'MX' || record.type === 'SRV') && (
          <div>
            <label className="block text-xs font-medium text-blue-700 mb-1">
              Priority
            </label>
            <input
              type="number"
              value={record.priority}
              onChange={(e) => {
                if (isEditing) {
                  handleUpdateRecord(record.id, { priority: e.target.value });
                } else {
                  setNewRecord({ ...newRecord, priority: e.target.value });
                }
              }}
              className="w-full px-2 py-1 text-sm border border-blue-300 rounded focus:ring-1 focus:ring-blue-500"
              placeholder="10"
            />
          </div>
        )}
      </div>

      {!isEditing && (
        <div className="flex space-x-2">
          <button
            onClick={handleAddRecord}
            disabled={!record.name || !record.value}
            className="px-3 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
          >
            Add Record
          </button>
          <button
            onClick={() => {
              setShowAddRecord(false);
              setNewRecord({ type: 'A', name: '', value: '', ttl: '3600', priority: '' });
            }}
            className="px-3 py-1 text-xs text-blue-600 border border-blue-300 rounded hover:bg-blue-50"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-medium text-secondary-900 flex items-center">
          <SafeIcon icon={FiGlobe} className="w-4 h-4 mr-2 text-blue-500" />
          DNS Management
        </h4>
        <div className="flex items-center space-x-2">
          <button
            onClick={syncDNSRecords}
            disabled={loading}
            className="text-xs bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition-colors flex items-center space-x-1"
          >
            <SafeIcon icon={loading ? FiRefreshCw : FiRefreshCw} className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
            <span>Sync DNS</span>
          </button>
          <button
            onClick={() => setShowAddRecord(!showAddRecord)}
            className="text-xs bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition-colors flex items-center space-x-1"
          >
            <SafeIcon icon={FiPlus} className="w-3 h-3" />
            <span>Add Record</span>
          </button>
        </div>
      </div>

      {/* Nameservers Section */}
      <div className="bg-white border border-secondary-200 rounded-lg p-4">
        <h5 className="text-sm font-medium text-secondary-900 mb-3">Nameservers</h5>
        <div className="space-y-2">
          {(dnsData.nameservers || []).map((ns, index) => (
            <div key={index} className="flex items-center justify-between p-2 bg-secondary-50 rounded">
              <span className="text-sm text-secondary-900">{ns}</span>
              <button
                onClick={() => {
                  const newNs = dnsData.nameservers.filter((_, i) => i !== index);
                  updateNameservers(newNs);
                }}
                className="text-red-500 hover:text-red-700"
              >
                <SafeIcon icon={FiTrash2} className="w-3 h-3" />
              </button>
            </div>
          ))}
          <div className="flex items-center space-x-2">
            <input
              type="text"
              placeholder="Add nameserver (e.g., ns1.example.com)"
              className="flex-1 px-2 py-1 text-sm border border-secondary-300 rounded focus:ring-1 focus:ring-blue-500"
              onKeyPress={(e) => {
                if (e.key === 'Enter' && e.target.value.trim()) {
                  updateNameservers([...(dnsData.nameservers || []), e.target.value.trim()]);
                  e.target.value = '';
                }
              }}
            />
            <select
              onChange={(e) => {
                if (e.target.value) {
                  const commonNs = {
                    'Cloudflare': ['ns1.cloudflare.com', 'ns2.cloudflare.com'],
                    'AWS Route 53': ['ns-1.awsdns.com', 'ns-2.awsdns.org'],
                    'Google Cloud DNS': ['ns-cloud-a1.googledomains.com', 'ns-cloud-a2.googledomains.com'],
                    'DigitalOcean DNS': ['ns1.digitalocean.com', 'ns2.digitalocean.com']
                  };
                  
                  if (commonNs[e.target.value]) {
                    updateNameservers(commonNs[e.target.value]);
                  }
                  e.target.value = '';
                }
              }}
              className="px-2 py-1 text-sm border border-secondary-300 rounded focus:ring-1 focus:ring-blue-500"
            >
              <option value="">Quick Add</option>
              {nameservers.map(ns => (
                <option key={ns} value={ns}>{ns}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Add Record Form */}
      <AnimatePresence>
        {showAddRecord && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            {renderRecordForm()}
          </motion.div>
        )}
      </AnimatePresence>

      {/* DNS Records List */}
      <div className="space-y-3">
        <h5 className="text-sm font-medium text-secondary-900">
          DNS Records ({dnsData.records?.length || 0})
        </h5>
        
        {dnsData.records?.map((record) => (
          <motion.div
            key={record.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="border border-secondary-200 rounded-lg p-3"
          >
            {editingRecord === record.id ? (
              renderRecordForm(record, true)
            ) : (
              <div className="flex items-center justify-between">
                <div className="flex-1 grid grid-cols-1 md:grid-cols-5 gap-4">
                  <div>
                    <span className="text-xs text-secondary-500">Type</span>
                    <p className="text-sm font-medium text-secondary-900">{record.type}</p>
                  </div>
                  <div>
                    <span className="text-xs text-secondary-500">Name</span>
                    <p className="text-sm text-secondary-900 break-all">{record.name || '@'}</p>
                  </div>
                  <div>
                    <span className="text-xs text-secondary-500">Value</span>
                    <p className="text-sm text-secondary-900 break-all">{record.value}</p>
                  </div>
                  <div>
                    <span className="text-xs text-secondary-500">TTL</span>
                    <p className="text-sm text-secondary-900">{record.ttl}s</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    {record.priority && (
                      <div>
                        <span className="text-xs text-secondary-500">Priority</span>
                        <p className="text-sm text-secondary-900">{record.priority}</p>
                      </div>
                    )}
                    {record.synced && (
                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                        Synced
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-1 ml-3">
                  <button
                    onClick={() => setEditingRecord(record.id)}
                    className="p-1 text-secondary-400 hover:text-secondary-600 rounded"
                  >
                    <SafeIcon icon={FiEdit} className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => handleDeleteRecord(record.id)}
                    className="p-1 text-secondary-400 hover:text-red-600 rounded"
                  >
                    <SafeIcon icon={FiTrash2} className="w-3 h-3" />
                  </button>
                </div>
              </div>
            )}
            
            {record.createdAt && (
              <div className="text-xs text-secondary-500 mt-2">
                Created: {new Date(record.createdAt).toLocaleString()}
                {record.updatedAt && record.updatedAt !== record.createdAt && (
                  <span> • Updated: {new Date(record.updatedAt).toLocaleString()}</span>
                )}
              </div>
            )}
          </motion.div>
        ))}

        {(!dnsData.records || dnsData.records.length === 0) && !showAddRecord && (
          <div className="text-center py-6 text-secondary-500 text-sm border border-dashed border-secondary-300 rounded-lg">
            <SafeIcon icon={FiGlobe} className="w-8 h-8 mx-auto mb-2 text-secondary-400" />
            <p>No DNS records configured</p>
            <p className="text-xs mt-1">Add DNS records to manage your domain's routing</p>
          </div>
        )}
      </div>

      {dnsData.lastSync && (
        <div className="text-xs text-secondary-500 text-center pt-2 border-t border-secondary-200">
          Last DNS sync: {new Date(dnsData.lastSync).toLocaleString()}
        </div>
      )}
    </div>
  );
};

export default DNSManager;