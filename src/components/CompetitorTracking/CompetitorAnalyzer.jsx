import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../../common/SafeIcon';

const { FiEye, FiTrendingUp, FiTrendingDown, FiTarget, FiZap, FiBarChart3 } = FiIcons;

const CompetitorAnalyzer = () => {
  const [competitors, setCompetitors] = useState([]);
  const [insights, setInsights] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCompetitorData();
  }, []);

  const loadCompetitorData = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    const competitorData = [
      {
        id: 1,
        domain: 'competitor1.com',
        name: 'TechCorp Inc',
        marketShare: 23.5,
        uptimeScore: 99.2,
        performanceScore: 87,
        seoScore: 92,
        trafficTrend: 'up',
        trafficChange: 12.3,
        technologies: ['React', 'AWS', 'CloudFlare'],
        lastUpdate: new Date(),
        alerts: ['SSL renewal in 45 days', 'New CDN deployment detected']
      },
      {
        id: 2,
        domain: 'rival-company.com',
        name: 'Rival Solutions',
        marketShare: 18.7,
        uptimeScore: 98.8,
        performanceScore: 91,
        seoScore: 89,
        trafficTrend: 'down',
        trafficChange: -5.2,
        technologies: ['Vue.js', 'Google Cloud', 'Fastly'],
        lastUpdate: new Date(),
        alerts: ['Performance degradation detected', 'New competitor analysis available']
      },
      {
        id: 3,
        domain: 'bigplayer.io',
        name: 'Big Player Corp',
        marketShare: 31.2,
        uptimeScore: 99.7,
        performanceScore: 94,
        seoScore: 96,
        trafficTrend: 'up',
        trafficChange: 8.9,
        technologies: ['Angular', 'Azure', 'Akamai'],
        lastUpdate: new Date(),
        alerts: ['New feature launch detected', 'Pricing changes identified']
      }
    ];

    const insightData = [
      {
        type: 'opportunity',
        title: 'Performance Gap Identified',
        description: 'Your site loads 2.3s faster than TechCorp Inc - leverage this in marketing',
        impact: 'high',
        actionable: true
      },
      {
        type: 'threat',
        title: 'Big Player Corp Scaling Up',
        description: 'Detected 3 new server deployments and CDN expansion',
        impact: 'medium',
        actionable: true
      },
      {
        type: 'trend',
        title: 'Industry Moving to Edge Computing',
        description: '67% of competitors now using edge computing solutions',
        impact: 'high',
        actionable: true
      }
    ];

    setCompetitors(competitorData);
    setInsights(insightData);
    setLoading(false);
  };

  const getScoreColor = (score) => {
    if (score >= 95) return 'text-green-600';
    if (score >= 85) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getTrendIcon = (trend) => {
    return trend === 'up' ? FiTrendingUp : FiTrendingDown;
  };

  const getTrendColor = (trend) => {
    return trend === 'up' ? 'text-green-600' : 'text-red-600';
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-12 h-12 mx-auto mb-4"
            >
              <SafeIcon icon={FiEye} className="w-12 h-12 text-primary-500" />
            </motion.div>
            <h3 className="text-lg font-semibold text-secondary-900 mb-2">Analyzing Competitors</h3>
            <p className="text-secondary-600">Gathering intelligence on your competition...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl text-white p-6">
        <div className="flex items-center space-x-3 mb-4">
          <SafeIcon icon={FiEye} className="w-8 h-8" />
          <div>
            <h2 className="text-xl font-bold">Competitor Intelligence</h2>
            <p className="text-indigo-100">Stay ahead with real-time competitor analysis</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold">{competitors.length}</div>
            <div className="text-indigo-100 text-sm">Tracked Competitors</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">{insights.length}</div>
            <div className="text-indigo-100 text-sm">Active Insights</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">24/7</div>
            <div className="text-indigo-100 text-sm">Monitoring</div>
          </div>
        </div>
      </div>

      {/* Key Insights */}
      <div className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6">
        <h3 className="text-lg font-semibold text-secondary-900 mb-4 flex items-center">
          <SafeIcon icon={FiZap} className="w-5 h-5 mr-2 text-yellow-500" />
          Actionable Insights
        </h3>
        <div className="space-y-3">
          {insights.map((insight, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-4 rounded-lg border-l-4 ${
                insight.type === 'opportunity' ? 'bg-green-50 border-green-400' :
                insight.type === 'threat' ? 'bg-red-50 border-red-400' :
                'bg-blue-50 border-blue-400'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-secondary-900">{insight.title}</h4>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  insight.impact === 'high' ? 'bg-red-100 text-red-800' :
                  insight.impact === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  {insight.impact} impact
                </span>
              </div>
              <p className="text-sm text-secondary-700">{insight.description}</p>
              {insight.actionable && (
                <button className="mt-2 text-sm text-primary-600 hover:text-primary-700 font-medium">
                  Take Action →
                </button>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Competitor Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {competitors.map((competitor, index) => (
          <motion.div
            key={competitor.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-secondary-900">{competitor.name}</h3>
                <p className="text-sm text-secondary-600">{competitor.domain}</p>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-secondary-900">{competitor.marketShare}%</div>
                <div className="text-xs text-secondary-500">Market Share</div>
              </div>
            </div>

            {/* Metrics */}
            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-secondary-600">Uptime</span>
                <span className={`font-medium ${getScoreColor(competitor.uptimeScore)}`}>
                  {competitor.uptimeScore}%
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-secondary-600">Performance</span>
                <span className={`font-medium ${getScoreColor(competitor.performanceScore)}`}>
                  {competitor.performanceScore}/100
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-secondary-600">SEO Score</span>
                <span className={`font-medium ${getScoreColor(competitor.seoScore)}`}>
                  {competitor.seoScore}/100
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-secondary-600">Traffic Trend</span>
                <div className={`flex items-center space-x-1 font-medium ${getTrendColor(competitor.trafficTrend)}`}>
                  <SafeIcon icon={getTrendIcon(competitor.trafficTrend)} className="w-4 h-4" />
                  <span>{Math.abs(competitor.trafficChange)}%</span>
                </div>
              </div>
            </div>

            {/* Technologies */}
            <div className="mb-4">
              <h4 className="text-sm font-medium text-secondary-700 mb-2">Tech Stack</h4>
              <div className="flex flex-wrap gap-1">
                {competitor.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-2 py-1 bg-secondary-100 text-secondary-700 rounded text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Alerts */}
            {competitor.alerts.length > 0 && (
              <div className="border-t border-secondary-100 pt-3">
                <h4 className="text-sm font-medium text-secondary-700 mb-2">Recent Alerts</h4>
                <div className="space-y-1">
                  {competitor.alerts.slice(0, 2).map((alert, alertIndex) => (
                    <div key={alertIndex} className="text-xs text-secondary-600 bg-yellow-50 px-2 py-1 rounded">
                      {alert}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Competitive Analysis Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6">
        <h3 className="text-lg font-semibold text-secondary-900 mb-6 flex items-center">
          <SafeIcon icon={FiBarChart3} className="w-5 h-5 mr-2 text-blue-500" />
          Performance Comparison
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {['Uptime', 'Performance', 'SEO'].map((metric) => (
            <div key={metric} className="space-y-3">
              <h4 className="font-medium text-secondary-700">{metric} Scores</h4>
              {competitors.map((competitor) => {
                const score = metric === 'Uptime' ? competitor.uptimeScore :
                            metric === 'Performance' ? competitor.performanceScore :
                            competitor.seoScore;
                return (
                  <div key={competitor.id} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-secondary-600">{competitor.name}</span>
                      <span className="font-medium">{score}{metric === 'Uptime' ? '%' : '/100'}</span>
                    </div>
                    <div className="w-full bg-secondary-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-1000 ${getScoreColor(score).includes('green') ? 'bg-green-500' : 
                          getScoreColor(score).includes('yellow') ? 'bg-yellow-500' : 'bg-red-500'}`}
                        style={{ width: `${metric === 'Uptime' ? score : score}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompetitorAnalyzer;