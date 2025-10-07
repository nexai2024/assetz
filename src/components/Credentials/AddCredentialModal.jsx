import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../../common/SafeIcon';

const { FiX, FiKey, FiServer, FiDatabase, FiTerminal, FiShield, FiEye, FiEyeOff } = FiIcons;

const AddCredentialModal = ({ isOpen, onClose, onAdd }) => {
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset, watch } = useForm();

  const credentialType = watch('type');

  const credentialTypes = [
    { value: 'login', label: 'Login Credentials', icon: FiKey, description: 'Username and password' },
    { value: 'api', label: 'API Key', icon: FiServer, description: 'API keys and tokens' },
    { value: 'database', label: 'Database', icon: FiDatabase, description: 'Database connection credentials' },
    { value: 'ssh', label: 'SSH Key', icon: FiTerminal, description: 'SSH keys and certificates' },
    { value: 'certificate', label: 'SSL Certificate', icon: FiShield, description: 'SSL/TLS certificates' },
    { value: 'other', label: 'Other', icon: FiKey, description: 'Other types of credentials' }
  ];

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await onAdd(data);
      reset();
      onClose();
    } catch (error) {
      console.error('Error adding credential:', error);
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

  const shouldShowField = (field) => {
    switch (field) {
      case 'username':
        return ['login', 'database', 'ssh'].includes(credentialType);
      case 'password':
        return ['login', 'database'].includes(credentialType);
      case 'apiKey':
        return ['api'].includes(credentialType);
      default:
        return true;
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
              className="relative inline-block w-full max-w-2xl p-6 my-8 text-left align-middle transition-all transform bg-white shadow-xl rounded-xl z-50"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-secondary-900">Add New Credential</h3>
                <button
                  onClick={handleClose}
                  className="p-2 text-secondary-400 hover:text-secondary-600 hover:bg-secondary-100 rounded-lg transition-colors"
                >
                  <SafeIcon icon={FiX} className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Credential Type Selection */}
                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-3">
                    Credential Type
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {credentialTypes.map((type) => (
                      <label key={type.value} className="relative">
                        <input
                          {...register('type', { required: 'Credential type is required' })}
                          type="radio"
                          value={type.value}
                          className="sr-only"
                        />
                        <div
                          className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                            credentialType === type.value
                              ? 'border-primary-500 bg-primary-50'
                              : 'border-secondary-200 hover:border-secondary-300'
                          }`}
                        >
                          <div className="flex flex-col items-center text-center">
                            <SafeIcon
                              icon={type.icon}
                              className={`w-6 h-6 mb-2 ${
                                credentialType === type.value ? 'text-primary-600' : 'text-secondary-400'
                              }`}
                            />
                            <span
                              className={`text-sm font-medium ${
                                credentialType === type.value ? 'text-primary-900' : 'text-secondary-900'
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
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-secondary-700 mb-2">
                      Name
                    </label>
                    <input
                      {...register('name', { required: 'Name is required' })}
                      type="text"
                      className="w-full px-3 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="Enter credential name"
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                    )}
                  </div>

                  {/* Username */}
                  {shouldShowField('username') && (
                    <div>
                      <label className="block text-sm font-medium text-secondary-700 mb-2">
                        Username
                      </label>
                      <input
                        {...register('username')}
                        type="text"
                        className="w-full px-3 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                        placeholder="Enter username"
                      />
                    </div>
                  )}

                  {/* Password */}
                  {shouldShowField('password') && (
                    <div>
                      <label className="block text-sm font-medium text-secondary-700 mb-2">
                        Password
                      </label>
                      <div className="relative">
                        <input
                          {...register('password')}
                          type={showPassword ? 'text' : 'password'}
                          className="w-full px-3 py-2 pr-10 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                          placeholder="Enter password"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute inset-y-0 right-0 pr-3 flex items-center"
                        >
                          <SafeIcon
                            icon={showPassword ? FiEyeOff : FiEye}
                            className="w-4 h-4 text-secondary-400 hover:text-secondary-600"
                          />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* API Key */}
                  {shouldShowField('apiKey') && (
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-secondary-700 mb-2">
                        API Key
                      </label>
                      <div className="relative">
                        <input
                          {...register('apiKey')}
                          type={showApiKey ? 'text' : 'password'}
                          className="w-full px-3 py-2 pr-10 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                          placeholder="Enter API key"
                        />
                        <button
                          type="button"
                          onClick={() => setShowApiKey(!showApiKey)}
                          className="absolute inset-y-0 right-0 pr-3 flex items-center"
                        >
                          <SafeIcon
                            icon={showApiKey ? FiEyeOff : FiEye}
                            className="w-4 h-4 text-secondary-400 hover:text-secondary-600"
                          />
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-sm font-medium text-secondary-700 mb-2">
                    Notes (Optional)
                  </label>
                  <textarea
                    {...register('notes')}
                    rows={3}
                    className="w-full px-3 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="Enter additional notes or information"
                  />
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
                      'Add Credential'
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

export default AddCredentialModal;