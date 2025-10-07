import React from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';
//import { useAuth } from '../../contexts/AuthContext';
import { useTenant } from '../../contexts/TenantContext';
import { UserButton } from '@stackframe/stack';
import { useUser } from '@stackframe/stack';
const { FiBell, FiUser, FiLogOut, FiChevronDown } = FiIcons;

const Header = () => {
  const user = useUser();
  const { tenant, subscription } = useTenant();

  const handleLogout = () => {
    user?.signOut();
  }

  return (
    <motion.header 
      className="bg-white shadow-sm border-b border-secondary-200 px-6 py-4"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center justify-between">
        {/* Left side - Tenant info */}
        <div className="flex items-center space-x-4">
          <div>
            <h1 className="text-lg font-semibold text-secondary-900">
              {tenant?.name || 'Loading...'}
            </h1>
            <p className="text-sm text-secondary-500">
              {subscription?.plan || 'Free'} Plan • {subscription?.status || 'Active'}
            </p>
          </div>
        </div>

        {/* Right side - User menu */}
        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 text-secondary-400 hover:text-secondary-600 hover:bg-secondary-50 rounded-lg transition-colors"
          >
            <SafeIcon icon={FiBell} className="w-5 h-5" />
          </motion.button>

          {/* User menu */}
          <UserButton />

          <div className="flex items-center space-x-3 px-3 py-2 bg-secondary-50 rounded-lg">
            <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
              <SafeIcon icon={FiUser} className="w-4 h-4 text-primary-600" />
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-medium text-secondary-900">{user?.name}</p>
              <p className="text-xs text-secondary-500">{user?.email}</p>
            </div>
            <SafeIcon icon={FiChevronDown} className="w-4 h-4 text-secondary-400" />
          </div>

          {/* Logout */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLogout}
            className="p-2 text-secondary-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <SafeIcon icon={FiLogOut} className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;