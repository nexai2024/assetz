import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const { FiX, FiGlobe, FiServer, FiLink, FiCode, FiZap, FiCloud, FiDatabase, FiMail, FiShield, FiSmartphone } = FiIcons;

const AddAssetModal = ({ isOpen, onClose, onAdd }) => {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset, watch } = useForm();

  const assetType = watch('type');

  const assetTypes = [
    { value: 'domain', label: 'Domain', icon: FiGlobe, description: 'Domain names and DNS records' },
    { value: 'website', label: 'Website', icon: FiServer, description: 'Websites and web applications' },
    { value: 'subdomain', label: 'Subdomain', icon: FiLink, description: 'Subdomains and sub-applications' },
    { value: 'api', label: 'API', icon: FiCode, description: 'REST APIs and endpoints' },
    { value: 'webhook', label: 'Webhook', icon: FiZap, description: 'Webhook endpoints and callbacks' },
    { value: 'saas', label: 'SaaS', icon: FiCloud, description: 'Third-party SaaS services' },
    { value: 'database', label: 'Database', icon: FiDatabase, description: 'Database servers and instances' },
    { value: 'server', label: 'Server', icon: FiServer, description: 'Physical or virtual servers' },
    { value: 'cdn', label: 'CDN', icon: FiGlobe, description: 'Content Delivery Networks' },
    { value: 'email_service', label: 'Email Service', icon: FiMail, description: 'Email servers and services' },
    { value: 'custom_app', label: 'Custom App', icon: FiSmartphone, description: 'Custom applications and tools' }
  ];

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await onAdd(data);
      reset();
      onClose();
    } catch (error) {
      console.error('Error adding asset:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      handleClose();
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
              className="relative inline-block w-full max-w-4xl p-6 my-8 text-left align-middle transition-all transform bg-white shadow-xl rounded-xl z-50"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-secondary-900">Add New Asset</h3>
                <button
                  onClick={handleClose}
                  className="p-2 text-secondary-400 hover:text-secondary-600 hover:bg-secondary-100 rounded-lg transition-colors"
                >
                  <SafeIcon icon={FiX} className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Asset Type Selection */}
                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-3">
                    Asset Type
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {assetTypes.map((type) => (
                      <label key={type.value} className="relative">
                        <input
                          {...register('type', { required: 'Asset type is required' })}
                          type="radio"
                          value={type.value}
                          className="sr-only"
                        />
                        <div
                          className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                            assetType === type.value
                              ? 'border-primary-500 bg-primary-50'
                              : 'border-secondary-200 hover:border-secondary-300'
                          }`}
                        >
                          <div className="flex flex-col items-center text-center">
                            <SafeIcon
                              icon={type.icon}
                              className={`w-6 h-6 mb-2 ${
                                assetType === type.value ? 'text-primary-600' : 'text-secondary-400'
                              }`}
                            />
                            <span
                              className={`text-sm font-medium ${
                                assetType === type.value ? 'text-primary-900' : 'text-secondary-900'
                              }`}
                            >
                              {type.label}
                            </span>
                            <span className="text-xs text-secondary-500 mt-1">
                              {type.description}
                            </span>
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                  {errors.type && (
                    <p className="mt-1 text-sm text-red-600">{errors.type.message}</p>
                  )}
                </div>

                {/* Basic Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-secondary-700 mb-2">
                      Name
                    </label>
                    <input
                      {...register('name', { required: 'Name is required' })}
                      type="text"
                      className="w-full px-3 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="Enter asset name"
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-secondary-700 mb-2">
                      URL
                    </label>
                    <input
                      {...register('url', {
                        required: 'URL is required',
                        pattern: {
                          value: /^https?:\/\/.+/,
                          message: 'Please enter a valid URL'
                        }
                      })}
                      type="url"
                      className="w-full px-3 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="https://example.com"
                    />
                    {errors.url && (
                      <p className="mt-1 text-sm text-red-600">{errors.url.message}</p>
                    )}
                  </div>
                </div>

                {/* Custom App Fields */}
                {assetType === 'custom_app' && (
                  <div className="border border-blue-200 rounded-lg p-4 bg-blue-50">
                    <h4 className="text-sm font-medium text-blue-900 mb-3">Custom Application Details</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-blue-700 mb-2">
                          Framework/Technology
                        </label>
                        <select
                          {...register('framework')}
                          className="w-full px-3 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="">Select Framework</option>
                          <option value="react">React</option>
                          <option value="vue">Vue.js</option>
                          <option value="angular">Angular</option>
                          <option value="svelte">Svelte</option>
                          <option value="nextjs">Next.js</option>
                          <option value="nuxtjs">Nuxt.js</option>
                          <option value="nodejs">Node.js</option>
                          <option value="express">Express</option>
                          <option value="django">Django</option>
                          <option value="flask">Flask</option>
                          <option value="laravel">Laravel</option>
                          <option value="rails">Ruby on Rails</option>
                          <option value="spring">Spring Boot</option>
                          <option value="dotnet">.NET</option>
                          <option value="php">PHP</option>
                          <option value="python">Python</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-blue-700 mb-2">
                          Environment
                        </label>
                        <select
                          {...register('environment')}
                          className="w-full px-3 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="production">Production</option>
                          <option value="staging">Staging</option>
                          <option value="development">Development</option>
                          <option value="testing">Testing</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-blue-700 mb-2">
                          Version
                        </label>
                        <input
                          {...register('version')}
                          type="text"
                          className="w-full px-3 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="v1.0.0"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-blue-700 mb-2">
                          Repository URL
                        </label>
                        <input
                          {...register('repositoryUrl')}
                          type="url"
                          className="w-full px-3 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="https://github.com/user/repo"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-2">
                    Description (Optional)
                  </label>
                  <textarea
                    {...register('description')}
                    rows={3}
                    className="w-full px-3 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="Enter a description for this asset"
                  />
                </div>

                {/* Monitoring Settings */}
                <div className="border border-secondary-200 rounded-lg p-4">
                  <h4 className="text-sm font-medium text-secondary-900 mb-3">Monitoring Settings</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="flex items-center">
                        <input
                          {...register('monitoring.enabled')}
                          type="checkbox"
                          className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
                          defaultChecked
                        />
                        <span className="ml-2 text-sm text-secondary-700">Enable monitoring</span>
                      </label>
                    </div>

                    <div>
                      <label className="block text-sm text-secondary-700 mb-1">
                        Check interval (minutes)
                      </label>
                      <select
                        {...register('monitoring.interval')}
                        className="w-full px-3 py-1.5 border border-secondary-300 rounded focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm"
                        defaultValue="5"
                      >
                        <option value="1">1 minute</option>
                        <option value="5">5 minutes</option>
                        <option value="15">15 minutes</option>
                        <option value="30">30 minutes</option>
                        <option value="60">1 hour</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm text-secondary-700 mb-1">
                        Timeout (seconds)
                      </label>
                      <select
                        {...register('monitoring.timeout')}
                        className="w-full px-3 py-1.5 border border-secondary-300 rounded focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm"
                        defaultValue="30"
                      >
                        <option value="10">10 seconds</option>
                        <option value="30">30 seconds</option>
                        <option value="60">1 minute</option>
                        <option value="120">2 minutes</option>
                      </select>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <label className="flex items-center">
                      <input
                        {...register('monitoring.checkSsl')}
                        type="checkbox"
                        className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
                        defaultChecked
                      />
                      <span className="ml-2 text-sm text-secondary-700">Monitor SSL certificate</span>
                    </label>

                    <label className="flex items-center">
                      <input
                        {...register('monitoring.checkDns')}
                        type="checkbox"
                        className="rounded border-secondary-300 text-primary-600 focus:ring-primary-500"
                        defaultChecked
                      />
                      <span className="ml-2 text-sm text-secondary-700">Monitor DNS resolution</span>
                    </label>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-end space-x-3 pt-4 border-t border-secondary-200">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="px-4 py-2 text-sm font-medium text-secondary-700 bg-white border border-secondary-300 rounded-lg hover:bg-secondary-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={loading}
                    className="px-4 py-2 text-sm font-medium text-white bg-primary-600 border border-transparent rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {loading ? (
                      <div className="flex items-center space-x-2">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                        />
                        <span>Adding...</span>
                      </div>
                    ) : (
                      'Add Asset'
                    )}
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default AddAssetModal;