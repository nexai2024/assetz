import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';

const { FiHome, FiServer, FiKey, FiCreditCard, FiActivity, FiBrain, FiSettings } = FiIcons;

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: FiHome },
  { name: 'Assets', href: '/assets', icon: FiServer },
  { name: 'Credentials', href: '/credentials', icon: FiKey },
  { name: 'Intelligence', href: '/intelligence', icon: FiBrain, badge: 'AI' },
  { name: 'Monitoring', href: '/monitoring', icon: FiActivity },
  { name: 'Subscriptions', href: '/subscriptions', icon: FiCreditCard },
  { name: 'Settings', href: '/settings', icon: FiSettings },
];

const Sidebar = () => {
  const pathname = usePathname();

  return (
    <motion.div
      className="w-64 bg-white shadow-xl border-r border-secondary-200"
      initial={{ x: -264 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="flex items-center px-6 py-8 border-b border-secondary-200">
          <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">A</span>
          </div>
          <span className="ml-3 text-xl font-bold text-secondary-900">Assetz</span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`
                  flex items-center justify-between px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 group
                  ${isActive 
                    ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-600' 
                    : 'text-secondary-600 hover:bg-secondary-50 hover:text-secondary-900'
                  }
                `}
              >
                <div className="flex items-center">
                  <SafeIcon 
                    icon={item.icon} 
                    className={`w-5 h-5 mr-3 ${isActive ? 'text-primary-600' : 'text-secondary-400 group-hover:text-secondary-600'}`} 
                  />
                  {item.name}
                </div>
                {item.badge && (
                  <span className="px-2 py-0.5 text-xs font-bold bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-secondary-200">
          <div className="text-xs text-secondary-500">
            v2.0.0 - AI-Powered Asset Manager
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Sidebar;