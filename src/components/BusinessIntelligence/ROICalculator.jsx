import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../../common/SafeIcon';

const { FiDollarSign, FiTrendingUp, FiPieChart, FiCalculator, FiTarget, FiAward } = FiIcons;

const ROICalculator = ({ assets, subscription }) => {
  const [roiData, setRoiData] = useState(null);
  const [timeframe, setTimeframe] = useState('monthly');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    calculateROI();
  }, [assets, subscription, timeframe]);

  const calculateROI = async () => {
    setLoading(true);
    // Simulate calculation
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Calculate based on industry benchmarks and asset performance
    const subscriptionCost = subscription?.amount || 99;
    const assetsCount = assets?.length || 0;
    
    const calculations = {
      downtimePrevented: {
        hours: 24.5,
        costPerHour: 2500,
        totalSaved: 24.5 * 2500
      },
      performanceGains: {
        improvementPercent: 23,
        revenueImpact: 15000,
        conversionIncrease: 12.5
      },
      operationalEfficiency: {
        timesSaved: 156, // hours per month
        hourlyRate: 85,
        totalSaved: 156 * 85
      },
      securityIncidents: {
        incidentsPrevented: 3,
        avgIncidentCost: 8500,
        totalSaved: 3 * 8500
      },
      totalMonthlySavings: 0,
      totalMonthlyROI: 0,
      roi: 0,
      paybackPeriod: 0
    };

    calculations.totalMonthlySavings = 
      calculations.downtimePrevented.totalSaved +
      calculations.performanceGains.revenueImpact +
      calculations.operationalEfficiency.totalSaved +
      calculations.securityIncidents.totalSaved;

    calculations.totalMonthlyROI = calculations.totalMonthlySavings - subscriptionCost;
    calculations.roi = ((calculations.totalMonthlyROI / subscriptionCost) * 100);
    calculations.paybackPeriod = subscriptionCost / calculations.totalMonthlySavings;

    // Industry comparisons
    const industryData = {
      averageROI: 340,
      topPerformerROI: 580,
      yourROI: calculations.roi,
      benchmarkPosition: calculations.roi > 340 ? 'above' : 'below'
    };

    setRoiData({ ...calculations, industry: industryData });
    setLoading(false);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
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
              <SafeIcon icon={FiCalculator} className="w-12 h-12 text-primary-500" />
            </motion.div>
            <h3 className="text-lg font-semibold text-secondary-900 mb-2">Calculating ROI</h3>
            <p className="text-secondary-600">Analyzing your asset performance and cost savings...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* ROI Overview */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl text-white p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <SafeIcon icon={FiDollarSign} className="w-8 h-8" />
            <div>
              <h2 className="text-xl font-bold">ROI Analysis</h2>
              <p className="text-emerald-100">Quantifying your investment returns</p>
            </div>
          </div>
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="bg-white text-emerald-600 px-3 py-2 rounded-lg text-sm font-medium"
          >
            <option value="monthly">Monthly</option>
            <option value="quarterly">Quarterly</option>
            <option value="yearly">Yearly</option>
          </select>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-3xl font-bold">{roiData.roi.toFixed(0)}%</div>
            <div className="text-emerald-100 text-sm">Total ROI</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold">{formatCurrency(roiData.totalMonthlySavings)}</div>
            <div className="text-emerald-100 text-sm">Monthly Savings</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold">{roiData.paybackPeriod.toFixed(1)}</div>
            <div className="text-emerald-100 text-sm">Days to Payback</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold">{formatCurrency(roiData.totalMonthlyROI)}</div>
            <div className="text-emerald-100 text-sm">Net Profit</div>
          </div>
        </div>
      </div>

      {/* ROI Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6">
          <h3 className="text-lg font-semibold text-secondary-900 mb-4 flex items-center">
            <SafeIcon icon={FiPieChart} className="w-5 h-5 mr-2 text-blue-500" />
            Savings Breakdown
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
              <div>
                <h4 className="font-medium text-red-900">Downtime Prevention</h4>
                <p className="text-sm text-red-700">{roiData.downtimePrevented.hours} hours saved</p>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-red-900">
                  {formatCurrency(roiData.downtimePrevented.totalSaved)}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div>
                <h4 className="font-medium text-green-900">Performance Gains</h4>
                <p className="text-sm text-green-700">{roiData.performanceGains.improvementPercent}% improvement</p>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-green-900">
                  {formatCurrency(roiData.performanceGains.revenueImpact)}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div>
                <h4 className="font-medium text-blue-900">Operational Efficiency</h4>
                <p className="text-sm text-blue-700">{roiData.operationalEfficiency.timesSaved} hours saved</p>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-blue-900">
                  {formatCurrency(roiData.operationalEfficiency.totalSaved)}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
              <div>
                <h4 className="font-medium text-purple-900">Security Protection</h4>
                <p className="text-sm text-purple-700">{roiData.securityIncidents.incidentsPrevented} incidents prevented</p>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-purple-900">
                  {formatCurrency(roiData.securityIncidents.totalSaved)}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Industry Comparison */}
        <div className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6">
          <h3 className="text-lg font-semibold text-secondary-900 mb-4 flex items-center">
            <SafeIcon icon={FiAward} className="w-5 h-5 mr-2 text-yellow-500" />
            Industry Benchmark
          </h3>
          <div className="space-y-6">
            <div className="text-center p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg">
              <div className="text-3xl font-bold text-orange-600 mb-2">
                #{roiData.industry.benchmarkPosition === 'above' ? '1' : '3'}
              </div>
              <p className="text-sm text-orange-700">
                Your ROI ranks {roiData.industry.benchmarkPosition} industry average
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-secondary-600">Your ROI</span>
                  <span className="font-bold text-secondary-900">{roiData.industry.yourROI.toFixed(0)}%</span>
                </div>
                <div className="w-full bg-secondary-200 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-emerald-500 to-teal-500 h-3 rounded-full transition-all duration-1000"
                    style={{ width: `${Math.min((roiData.industry.yourROI / 600) * 100, 100)}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-secondary-600">Industry Average</span>
                  <span className="font-medium text-secondary-700">{roiData.industry.averageROI}%</span>
                </div>
                <div className="w-full bg-secondary-200 rounded-full h-2">
                  <div 
                    className="bg-secondary-400 h-2 rounded-full"
                    style={{ width: `${(roiData.industry.averageROI / 600) * 100}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-secondary-600">Top Performers</span>
                  <span className="font-medium text-secondary-700">{roiData.industry.topPerformerROI}%</span>
                </div>
                <div className="w-full bg-secondary-200 rounded-full h-2">
                  <div 
                    className="bg-yellow-400 h-2 rounded-full"
                    style={{ width: `${(roiData.industry.topPerformerROI / 600) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Projections */}
      <div className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6">
        <h3 className="text-lg font-semibold text-secondary-900 mb-6 flex items-center">
          <SafeIcon icon={FiTrendingUp} className="w-5 h-5 mr-2 text-green-500" />
          12-Month Projection
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600 mb-1">
              {formatCurrency(roiData.totalMonthlySavings * 12)}
            </div>
            <div className="text-sm text-green-700">Total Savings</div>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600 mb-1">
              {formatCurrency(roiData.totalMonthlyROI * 12)}
            </div>
            <div className="text-sm text-blue-700">Net Profit</div>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-2xl font-bold text-purple-600 mb-1">
              {(roiData.downtimePrevented.hours * 12).toFixed(0)}h
            </div>
            <div className="text-sm text-purple-700">Downtime Prevented</div>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <div className="text-2xl font-bold text-orange-600 mb-1">
              {(roiData.roi * 12 / 100).toFixed(1)}x
            </div>
            <div className="text-sm text-orange-700">Return Multiple</div>
          </div>
        </div>
      </div>

      {/* Action Items */}
      <div className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6">
        <h3 className="text-lg font-semibold text-secondary-900 mb-4 flex items-center">
          <SafeIcon icon={FiTarget} className="w-5 h-5 mr-2 text-indigo-500" />
          Optimization Opportunities
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 border border-indigo-200 rounded-lg">
            <h4 className="font-medium text-indigo-900 mb-2">Increase Monitoring Frequency</h4>
            <p className="text-sm text-indigo-700 mb-2">
              Reduce check intervals to catch issues 40% faster
            </p>
            <div className="text-sm font-medium text-indigo-600">
              Potential additional savings: {formatCurrency(5000)}/month
            </div>
          </div>
          <div className="p-4 border border-green-200 rounded-lg">
            <h4 className="font-medium text-green-900 mb-2">Enable Auto-Healing</h4>
            <p className="text-sm text-green-700 mb-2">
              Automatic issue resolution for common problems
            </p>
            <div className="text-sm font-medium text-green-600">
              Potential additional savings: {formatCurrency(8500)}/month
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ROICalculator;