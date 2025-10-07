import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../../common/SafeIcon';

const { FiAward, FiTarget, FiTrendingUp, FiZap, FiShield, FiStar } = FiIcons;

const AchievementSystem = ({ assets, user }) => {
  const [achievements, setAchievements] = useState([]);
  const [userLevel, setUserLevel] = useState(1);
  const [xp, setXp] = useState(0);
  const [showNewAchievement, setShowNewAchievement] = useState(null);

  useEffect(() => {
    calculateAchievements();
  }, [assets]);

  const calculateAchievements = () => {
    const achievementList = [
      {
        id: 'first_asset',
        title: 'Getting Started',
        description: 'Added your first asset',
        icon: FiTarget,
        xpReward: 100,
        unlocked: assets.length >= 1,
        rarity: 'common'
      },
      {
        id: 'asset_collector',
        title: 'Asset Collector',
        description: 'Manage 10+ assets',
        icon: FiServer,
        xpReward: 250,
        unlocked: assets.length >= 10,
        rarity: 'uncommon'
      },
      {
        id: 'uptime_hero',
        title: 'Uptime Hero',
        description: 'Achieve 99.9% uptime for 30 days',
        icon: FiTrendingUp,
        xpReward: 500,
        unlocked: false, // Would be calculated from actual uptime data
        rarity: 'rare'
      },
      {
        id: 'speed_demon',
        title: 'Speed Demon',
        description: 'All assets load under 200ms',
        icon: FiZap,
        xpReward: 300,
        unlocked: assets.every(asset => asset.responseTime < 200),
        rarity: 'uncommon'
      },
      {
        id: 'security_expert',
        title: 'Security Expert',
        description: 'Enable SSL monitoring on all assets',
        icon: FiShield,
        xpReward: 400,
        unlocked: false, // Would check SSL monitoring status
        rarity: 'rare'
      },
      {
        id: 'automation_master',
        title: 'Automation Master',
        description: 'Set up 5+ auto-healing rules',
        icon: FiZap,
        xpReward: 750,
        unlocked: false, // Would check auto-healing rules
        rarity: 'epic'
      }
    ];

    setAchievements(achievementList);
    
    // Calculate XP and level
    const totalXP = achievementList
      .filter(achievement => achievement.unlocked)
      .reduce((sum, achievement) => sum + achievement.xpReward, 0);
    
    setXp(totalXP);
    setUserLevel(Math.floor(totalXP / 1000) + 1);
  };

  const getRarityColor = (rarity) => {
    switch (rarity) {
      case 'common': return 'text-gray-600 bg-gray-100';
      case 'uncommon': return 'text-green-600 bg-green-100';
      case 'rare': return 'text-blue-600 bg-blue-100';
      case 'epic': return 'text-purple-600 bg-purple-100';
      case 'legendary': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="space-y-6">
      {/* User Level Card */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl text-white p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <SafeIcon icon={FiStar} className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Level {userLevel}</h2>
              <p className="text-purple-100">{user?.name || 'Asset Manager'}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">{xp.toLocaleString()}</div>
            <div className="text-purple-100 text-sm">Total XP</div>
          </div>
        </div>
        
        {/* XP Progress Bar */}
        <div className="mt-4">
          <div className="flex justify-between text-sm mb-2">
            <span>Progress to Level {userLevel + 1}</span>
            <span>{xp % 1000}/1000 XP</span>
          </div>
          <div className="w-full bg-white bg-opacity-20 rounded-full h-3">
            <motion.div
              className="bg-white h-3 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${(xp % 1000) / 10}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>

      {/* Achievements Grid */}
      <div className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6">
        <h3 className="text-lg font-semibold text-secondary-900 mb-6 flex items-center">
          <SafeIcon icon={FiAward} className="w-5 h-5 mr-2 text-yellow-500" />
          Achievements ({achievements.filter(a => a.unlocked).length}/{achievements.length})
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-4 rounded-lg border-2 transition-all ${
                achievement.unlocked
                  ? 'border-yellow-200 bg-yellow-50 shadow-md'
                  : 'border-gray-200 bg-gray-50 opacity-60'
              }`}
            >
              <div className="flex items-center space-x-3 mb-3">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  achievement.unlocked ? 'bg-yellow-100' : 'bg-gray-100'
                }`}>
                  <SafeIcon 
                    icon={achievement.icon} 
                    className={`w-6 h-6 ${
                      achievement.unlocked ? 'text-yellow-600' : 'text-gray-400'
                    }`} 
                  />
                </div>
                <div className="flex-1">
                  <h4 className={`font-medium ${
                    achievement.unlocked ? 'text-yellow-900' : 'text-gray-600'
                  }`}>
                    {achievement.title}
                  </h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRarityColor(achievement.rarity)}`}>
                    {achievement.rarity}
                  </span>
                </div>
              </div>

              <p className={`text-sm mb-3 ${
                achievement.unlocked ? 'text-yellow-700' : 'text-gray-500'
              }`}>
                {achievement.description}
              </p>

              <div className="flex items-center justify-between">
                <div className={`text-sm font-medium ${
                  achievement.unlocked ? 'text-yellow-800' : 'text-gray-500'
                }`}>
                  +{achievement.xpReward} XP
                </div>
                {achievement.unlocked && (
                  <div className="flex items-center space-x-1 text-yellow-600">
                    <SafeIcon icon={FiAward} className="w-4 h-4" />
                    <span className="text-xs font-medium">Unlocked</span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Achievement Notification */}
      <AnimatePresence>
        {showNewAchievement && (
          <motion.div
            initial={{ opacity: 0, y: 100, x: 300 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: 100, x: 300 }}
            className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-yellow-400 to-orange-500 text-white p-4 rounded-lg shadow-2xl"
          >
            <div className="flex items-center space-x-3">
              <SafeIcon icon={FiAward} className="w-6 h-6" />
              <div>
                <h4 className="font-bold">Achievement Unlocked!</h4>
                <p className="text-sm">{showNewAchievement.title}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AchievementSystem;