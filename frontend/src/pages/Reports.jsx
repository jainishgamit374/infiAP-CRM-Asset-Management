import { useState, useEffect } from 'react';
import { 
  getLeadConversionReport, 
  getSalesPerformanceReport, 
  getMonthlyRevenueReport,
  getAssetReport,
  getPipelineReport,
  getTargetAchievementReport 
} from '../api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from 'recharts';
import { FileBarChart, TrendingUp, Users, Package, DollarSign, Target } from 'lucide-react';

const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

const Reports = () => {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('lead-conversion');
  const [reportData, setReportData] = useState(null);
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    fetchReport();
  }, [activeTab, year]);

  const fetchReport = async () => {
    setLoading(true);
    try {
      let response;
      switch (activeTab) {
        case 'lead-conversion':
          response = await getLeadConversionReport();
          break;
        case 'sales-performance':
          response = await getSalesPerformanceReport();
          break;
        case 'monthly-revenue':
          response = await getMonthlyRevenueReport(year);
          break;
        case 'asset':
          response = await getAssetReport();
          break;
        case 'pipeline':
          response = await getPipelineReport();
          break;
        case 'target':
          response = await getTargetAchievementReport(year);
          break;
        default:
          response = await getLeadConversionReport();
      }
      setReportData(response.data);
    } catch (error) {
      console.error('Error fetching report:', error);
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'lead-conversion', label: 'Lead Conversion', icon: Users },
    { id: 'sales-performance', label: 'Sales Performance', icon: TrendingUp },
    { id: 'monthly-revenue', label: 'Monthly Revenue', icon: DollarSign },
    { id: 'asset', label: 'Assets', icon: Package },
    { id: 'pipeline', label: 'Pipeline', icon: FileBarChart },
    { id: 'target', label: 'Target vs Achievement', icon: Target },
  ];

  const renderLeadConversionReport = () => {
    if (!reportData) return null;
    const statusData = reportData.statusBreakdown?.map(item => ({
      name: item.status,
      value: parseInt(item.count)
    })) || [];

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <p className="text-text-secondary text-sm">Total Leads</p>
            <p className="text-3xl font-bold text-text-primary">{reportData.totalLeads}</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <p className="text-text-secondary text-sm">Won</p>
            <p className="text-3xl font-bold text-green-600">{reportData.wonCount}</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <p className="text-text-secondary text-sm">Lost</p>
            <p className="text-3xl font-bold text-red-600">{reportData.lostCount}</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <p className="text-text-secondary text-sm">Conversion Rate</p>
            <p className="text-3xl font-bold text-blue-600">{reportData.conversionRate}%</p>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold mb-4">Lead Status Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  };

  const renderSalesPerformanceReport = () => {
    if (!reportData || reportData.length === 0) return <p className="text-center text-text-secondary py-8">No data available</p>;

    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold mb-4">Sales Performance by User</h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={reportData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="user.name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="totalLeads" name="Total Leads" fill="#3B82F6" />
            <Bar dataKey="wonCount" name="Won Leads" fill="#10B981" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  };

  const renderMonthlyRevenueReport = () => {
    if (!reportData) return null;

    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold mb-4">Monthly Revenue - {year}</h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={reportData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="monthName" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="clientRevenue" name="Client Revenue" fill="#3B82F6" />
            <Bar dataKey="wonLeadsValue" name="Won Leads Value" fill="#10B981" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  };

  const renderAssetReport = () => {
    if (!reportData) return null;

    const typeData = reportData.typeBreakdown?.map(item => ({
      name: item.assetType,
      value: parseInt(item.count)
    })) || [];

    const statusData = reportData.statusBreakdown?.map(item => ({
      name: item.status,
      value: parseInt(item.count)
    })) || [];

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <p className="text-text-secondary text-sm">Total Assets</p>
            <p className="text-3xl font-bold text-text-primary">{reportData.totalCount}</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <p className="text-text-secondary text-sm">Total Value</p>
            <p className="text-3xl font-bold text-blue-600">₹{parseFloat(reportData.totalValue || 0).toLocaleString()}</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold mb-4">Assets by Type</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={typeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {typeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold mb-4">Assets by Status</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    );
  };

  const renderPipelineReport = () => {
    if (!reportData) return null;

    const pipelineData = reportData.pipeline?.map(item => ({
      name: item.status,
      count: parseInt(item.count),
      value: parseFloat(item.totalValue || 0)
    })) || [];

    return (
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold mb-4">Sales Pipeline Overview</h3>
        <p className="text-text-secondary mb-4">Total Pipeline Value: ₹{parseFloat(reportData.totalValue || 0).toLocaleString()}</p>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={pipelineData} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" />
            <YAxis dataKey="name" type="category" width={100} />
            <Tooltip />
            <Bar dataKey="count" name="Leads" fill="#3B82F6" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  };

  const renderTargetAchievementReport = () => {
    if (!reportData || !reportData.months) return null;

    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <p className="text-text-secondary text-sm">Total Target</p>
            <p className="text-3xl font-bold text-text-primary">₹{parseFloat(reportData.totalTarget || 0).toLocaleString()}</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <p className="text-text-secondary text-sm">Total Achievement</p>
            <p className="text-3xl font-bold text-green-600">₹{parseFloat(reportData.totalAchievement || 0).toLocaleString()}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold mb-4">Target vs Achievement - {year}</h3>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={reportData.months}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="target" name="Target" stroke="#3B82F6" strokeWidth={2} />
              <Line type="monotone" dataKey="achievement" name="Achievement" stroke="#10B981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      );
    }

    switch (activeTab) {
      case 'lead-conversion':
        return renderLeadConversionReport();
      case 'sales-performance':
        return renderSalesPerformanceReport();
      case 'monthly-revenue':
        return renderMonthlyRevenueReport();
      case 'asset':
        return renderAssetReport();
      case 'pipeline':
        return renderPipelineReport();
      case 'target':
        return renderTargetAchievementReport();
      default:
        return renderLeadConversionReport();
    }
  };

  return (
    <div className="space-y-6 fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Reports</h1>
          <p className="text-text-secondary">View analytics and insights</p>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm text-text-secondary">Year:</label>
          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-secondary focus:border-transparent outline-none"
          >
            {[2024, 2025, 2026].map(y => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex overflow-x-auto gap-2 pb-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition ${
              activeTab === tab.id
                ? 'bg-primary text-white'
                : 'bg-white text-text-secondary hover:bg-gray-100'
            }`}
          >
            <tab.icon size={18} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      {renderContent()}
    </div>
  );
};

export default Reports;
