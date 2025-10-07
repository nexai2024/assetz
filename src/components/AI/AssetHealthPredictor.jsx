import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../../common/SafeIcon';

const { FiBrain, FiTrendingUp, FiAlertTriangle, FiZap, FiClock } = FiIcons;

const AssetHealthPredictor = ({ assets }) => {
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    generatePredictions();
  }, [assets]);

  const generatePredictions = async () => {
    setLoading(true);
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const aiPredictions = assets.map(asset => ({
      assetId: asset.id,
      assetName: asset.name,
      healthScore: Math.floor(Math.random() * 40) + 60, // 60-100
      predictedIssues: generatePredictedIssues(),
      recommendations: generateRecommendations(),
      confidenceLevel: Math.floor(Math.random() * 30) + 70, // 70-100
      timeToAction: Math.floor(Math.random() * 14) + 1, // 1-14 days
      riskLevel: Math.random() > 0.7 ? 'high' : Math.random() > 0.4 ? 'medium' : 'low'
    }));

    setPredictions(aiPredictions);
    setLoading(false);
  };

  const generatePredictedIssues = () => {
    const issues = [
      'SSL certificate expiring in 28 days',
      'Performance degradation trend detected',
      'Increased error rate pattern',
      'DNS propagation delays expected',
      'Server resource utilization spike predicted',
      'CDN cache hit rate declining',
      'Database connection pool saturation risk',
      'API rate limit threshold approaching'
    ];
    return issues.slice(0, Math.floor(Math.random() * 3) + 1);
  };

  const generateRecommendations = () => {
    const recommendations = [
      'Upgrade SSL certificate to wildcard',
      'Implement CDN caching strategy',
      'Scale server resources proactively',
      'Optimize database queries',
      'Add redundant DNS providers',
      'Implement circuit breaker pattern',
      'Enable auto-scaling policies',
      'Set up health check endpoints'
    ];
    return recommendations.slice(0, Math.floor(Math.random() * 2) + 1);
  };

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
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
              <SafeIcon icon={FiBrain} className="w-12 h-12 text-primary-500" />
            </motion.div>
            <h3 className="text-lg font-semibold text-secondary-900 mb-2">AI Analysis in Progress</h3>
            <p className="text-secondary-600">Analyzing patterns and predicting future issues...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl text-white p-6">
        <div className="flex items-center space-x-3 mb-4">
          <SafeIcon icon={FiBrain} className="w-8 h-8" />
          <div>
            <h2 className="text-xl font-bold">AI Health Predictor</h2>
            <p className="text-purple-100">Prevent issues before they happen</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold">{predictions.length}</div>
            <div className="text-purple-100 text-sm">Assets Analyzed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">
              {predictions.filter(p => p.riskLevel === 'high').length}
            </div>
            <div className="text-purple-100 text-sm">High Risk</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">
              {Math.round(predictions.reduce((acc, p) => acc + p.confidenceLevel, 0) / predictions.length)}%
            </div>
            <div className="text-purple-100 text-sm">Avg Confidence</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {predictions.map((prediction) => (
          <motion.div
            key={prediction.assetId}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-secondary-900">{prediction.assetName}</h3>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getRiskColor(prediction.riskLevel)}`}>
                {prediction.riskLevel} risk
              </span>
            </div>

            <div className="space-y-4">
              {/* Health Score */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-secondary-600">Predicted Health Score</span>
                  <span className="text-lg font-bold text-secondary-900">{prediction.healthScore}%</span>
                </div>
                <div className="w-full bg-secondary-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-1000 ${
                      prediction.healthScore >= 80 ? 'bg-green-500' : 
                      prediction.healthScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${prediction.healthScore}%` }}
                  />
                </div>
              </div>

              {/* Predicted Issues */}
              <div>
                <h4 className="text-sm font-medium text-secondary-700 mb-2 flex items-center">
                  <SafeIcon icon={FiAlertTriangle} className="w-4 h-4 mr-1 text-orange-500" />
                  Predicted Issues
                </h4>
                <div className="space-y-1">
                  {prediction.predictedIssues.map((issue, index) => (
                    <div key={index} className="text-sm text-secondary-600 bg-orange-50 px-2 py-1 rounded">
                      {issue}
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommendations */}
              <div>
                <h4 className="text-sm font-medium text-secondary-700 mb-2 flex items-center">
                  <SafeIcon icon={FiZap} className="w-4 h-4 mr-1 text-blue-500" />
                  AI Recommendations
                </h4>
                <div className="space-y-1">
                  {prediction.recommendations.map((rec, index) => (
                    <div key={index} className="text-sm text-secondary-600 bg-blue-50 px-2 py-1 rounded">
                      {rec}
                    </div>
                  ))}
                </div>
              </div>

              {/* Time to Action */}
              <div className="flex items-center justify-between pt-2 border-t border-secondary-100">
                <div className="flex items-center space-x-2">
                  <SafeIcon icon={FiClock} className="w-4 h-4 text-secondary-400" />
                  <span className="text-sm text-secondary-600">Time to action:</span>
                </div>
                <span className="text-sm font-medium text-secondary-900">
                  {prediction.timeToAction} days
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <SafeIcon icon={FiTrendingUp} className="w-4 h-4 text-secondary-400" />
                  <span className="text-sm text-secondary-600">Confidence:</span>
                </div>
                <span className="text-sm font-medium text-secondary-900">
                  {prediction.confidenceLevel}%
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AssetHealthPredictor;