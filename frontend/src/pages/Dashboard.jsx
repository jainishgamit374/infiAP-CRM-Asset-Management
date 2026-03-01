import { useState, useEffect } from 'react';
import { getDashboardOverview } from '../api';
import { 
  Users, 
  Building2, 
  Package, 
  UserCheck,
  TrendingUp,
  AlertTriangle,
  Calendar,
  ArrowRight
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const StatCard = ({ title, value, icon: Icon, color, trend }) => (
  <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 card-hover">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-text-secondary text-sm">{title}</p>
        <p className="text-2xl font-bold text-text-primary mt-1">{value}</p>
        {trend && (
          <p className={`text-xs mt-2 ${trend > 0 ? 'text-accent' : 'text-danger'}`}>
            {trend > 0 ? '+' : ''}{trend}% from last month
          </p>
        )}
      </div>
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon size={24} className="text-white" />
      </div>
    </div>
  </div>
);

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await getDashboardOverview();
      setData(response.data);
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const chartData = data?.leadsTrend?.map(item => ({
    name: item.month,
    leads: item.count
  })) || [];

  return (
    <div className="space-y-6 fade-in">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Leads" 
          value={data?.counts?.totalLeads || 0} 
          icon={Users} 
          color="bg-secondary"
        />
        <StatCard 
          title="Active Clients" 
          value={data?.counts?.totalClients || 0} 
          icon={Building2} 
          color="bg-accent"
        />
        <StatCard 
          title="Total Assets" 
          value={data?.counts?.totalAssets || 0} 
          icon={Package} 
          color="bg-warning"
        />
        <StatCard 
          title="Active Users" 
          value={data?.counts?.totalUsers || 0} 
          icon={UserCheck} 
          color="bg-primary"
        />
      </div>

      {/* Charts and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Leads Trend Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Leads Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#64748B" />
              <YAxis stroke="#64748B" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }} 
              />
              <Line 
                type="monotone" 
                dataKey="leads" 
                stroke="#3B82F6" 
                strokeWidth={2}
                dot={{ fill: '#3B82F6', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Alerts */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
            <AlertTriangle size={20} className="text-warning" />
            Alerts
          </h3>
          <div className="space-y-4">
            {/* Expiring Contracts */}
            <div className="p-3 bg-red-50 rounded-lg border border-red-100">
              <div className="flex items-center gap-2 text-danger text-sm font-medium mb-1">
                <Calendar size={16} />
                Expiring Contracts
              </div>
              <p className="text-2xl font-bold text-danger">{data?.expiringContracts?.length || 0}</p>
              <p className="text-xs text-text-secondary">Next 30 days</p>
            </div>

            {/* Expiring Warranties */}
            <div className="p-3 bg-orange-50 rounded-lg border border-orange-100">
              <div className="flex items-center gap-2 text-orange-600 text-sm font-medium mb-1">
                <AlertTriangle size={16} />
                Expiring Warranties
              </div>
              <p className="text-2xl font-bold text-orange-600">{data?.expiringWarranties?.length || 0}</p>
              <p className="text-xs text-text-secondary">Next 30 days</p>
            </div>

            {/* Upcoming Follow-ups */}
            <div className="p-3 bg-blue-50 rounded-lg border border-blue-100">
              <div className="flex items-center gap-2 text-secondary text-sm font-medium mb-1">
                <TrendingUp size={16} />
                Follow-ups Due
              </div>
              <p className="text-2xl font-bold text-secondary">{data?.upcomingFollowUps?.length || 0}</p>
              <p className="text-xs text-text-secondary">Next 30 days</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Items */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Leads */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text-primary">Recent Leads</h3>
            <a href="/leads" className="text-secondary text-sm flex items-center gap-1 hover:underline">
              View All <ArrowRight size={14} />
            </a>
          </div>
          <div className="space-y-3">
            {data?.recentLeads?.length > 0 ? (
              data.recentLeads.map((lead, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-text-primary">{lead.name}</p>
                    <p className="text-sm text-text-secondary">{lead.company || 'No company'}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    lead.status === 'won' ? 'bg-green-100 text-green-700' :
                    lead.status === 'lost' ? 'bg-red-100 text-red-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {lead.status}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-text-secondary text-center py-4">No leads yet</p>
            )}
          </div>
        </div>

        {/* Recent Clients */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text-primary">Recent Clients</h3>
            <a href="/clients" className="text-secondary text-sm flex items-center gap-1 hover:underline">
              View All <ArrowRight size={14} />
            </a>
          </div>
          <div className="space-y-3">
            {data?.recentClients?.length > 0 ? (
              data.recentClients.map((client, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-text-primary">{client.companyName}</p>
                    <p className="text-sm text-text-secondary">{client.city || 'No location'}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    client.status === 'active' ? 'bg-green-100 text-green-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {client.status}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-text-secondary text-center py-4">No clients yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
