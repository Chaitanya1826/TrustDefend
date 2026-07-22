import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../../api/axios';
import { Users, ShieldAlert, MessageSquare, ShieldCheck, ArrowUpRight, Crown, BarChart3 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, Legend } from 'recharts';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem('userInfo'));
  const [timeframe, setTimeframe] = useState('7d');

  const { data, isLoading, error } = useQuery({
    queryKey: ['adminStats', timeframe],
    queryFn: async () => {
      const res = await api.get(`/admin/stats?timeframe=${timeframe}`);
      return res.data;
    }
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-4 rounded-xl">
        Error loading admin statistics. Please ensure you have admin privileges.
      </div>
    );
  }

  const { stats, recentUsers, recentHighRisk, charts } = data;

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  const statCards = [
    { title: 'Total Users', value: stats.totalUsers, icon: Users, color: 'bg-blue-500' },
    { title: 'Total Verifications', value: stats.totalVerifications, icon: ShieldCheck, color: 'bg-indigo-500' },
    { title: 'Flagged Scams', value: stats.flaggedScams, icon: ShieldAlert, color: 'bg-red-500' },
    { title: 'Total Feedback', value: stats.totalFeedback, icon: MessageSquare, color: 'bg-green-500' }
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {currentUser?.role === 'Super Admin' && (
          <div 
            onClick={() => navigate('/super-admin')}
            className="col-span-1 md:col-span-2 lg:col-span-4 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-6 shadow-md text-white cursor-pointer hover:shadow-lg transition-all transform hover:-translate-y-1 flex items-center justify-between"
          >
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                <Crown className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Super Admin Hub</h3>
                <p className="text-purple-100 mt-1">Manage platform administrators and monitor system activity.</p>
              </div>
            </div>
            <div className="hidden sm:block">
              <span className="bg-white/20 hover:bg-white/30 transition-colors backdrop-blur-sm px-4 py-2 rounded-lg font-semibold text-sm flex items-center">
                Access Hub <ArrowUpRight className="w-4 h-4 ml-1" />
              </span>
            </div>
          </div>
        )}

        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div key={idx} className="bg-white dark:bg-brand-900 rounded-2xl p-6 shadow-sm border border-brand-100 dark:border-brand-800 flex items-center space-x-4 hover:shadow-md transition-shadow">
              <div className={`p-4 rounded-xl ${card.color} text-white`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-brand-500 dark:text-brand-400">{card.title}</p>
                <h3 className="text-2xl font-bold text-brand-900 dark:text-white mt-1">{card.value}</h3>
              </div>
            </div>
          );
        })}
      </div>

      {(currentUser?.role === 'Super Admin' || currentUser?.role === 'Admin') && charts && (
        <div className="space-y-6">
          <div className="flex justify-between items-center bg-white dark:bg-brand-900 p-4 rounded-2xl shadow-sm border border-brand-100 dark:border-brand-800">
            <h3 className="text-xl font-bold text-brand-900 dark:text-white flex items-center">
              <BarChart3 className="w-6 h-6 mr-2 text-indigo-500" />
              Advanced Analytics
            </h3>
            <select
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value)}
              className="bg-brand-50 dark:bg-brand-950 border border-brand-200 dark:border-brand-800 rounded-lg px-4 py-2 font-medium text-brand-700 dark:text-brand-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="1d">Last 1 Day</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 1 Month</option>
              <option value="6m">Last 6 Months</option>
              <option value="1y">Last 1 Year</option>
            </select>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* User Growth */}
            <div className="bg-white dark:bg-brand-900 rounded-2xl shadow-sm border border-brand-100 dark:border-brand-800 p-6">
              <h4 className="text-lg font-bold text-brand-900 dark:text-white mb-6">User Growth</h4>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={charts.userGrowth}>
                    <defs>
                      <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                    <XAxis 
                      dataKey="date" 
                      stroke="#9ca3af" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false} 
                      tickFormatter={(str) => {
                        if (timeframe === '6m' || timeframe === '1y') {
                          // Format as Year-Month (e.g., "2023-10" -> "Oct 2023")
                          const [year, month] = str.split('-');
                          const date = new Date(year, month - 1);
                          return date.toLocaleString('default', { month: 'short', year: 'numeric' });
                        }
                        const date = new Date(str);
                        return `${date.getDate()} ${date.toLocaleString('default', { month: 'short' })}`;
                      }}
                      dy={10}
                    />
                    <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} dx={-10} />
                    <RechartsTooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)', padding: '12px' }}
                      labelFormatter={(label) => {
                        if (timeframe === '6m' || timeframe === '1y') {
                          const [year, month] = label.split('-');
                          return new Date(year, month - 1).toLocaleString('default', { month: 'long', year: 'numeric' });
                        }
                        return new Date(label).toLocaleDateString(undefined, { weekday: 'short', month: 'long', day: 'numeric' });
                      }}
                    />
                    <Area type="monotone" dataKey="users" name="New Users" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorUsers)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Role Distribution */}
            <div className="bg-white dark:bg-brand-900 rounded-2xl shadow-sm border border-brand-100 dark:border-brand-800 p-6">
              <h4 className="text-lg font-bold text-brand-900 dark:text-white mb-6">User Roles</h4>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={charts.roleDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {charts.roleDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Verification Activity */}
            <div className="bg-white dark:bg-brand-900 rounded-2xl shadow-sm border border-brand-100 dark:border-brand-800 p-6 lg:col-span-2">
              <h4 className="text-lg font-bold text-brand-900 dark:text-white mb-6">Verification Activity</h4>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={charts.verificationActivity}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                    <XAxis 
                      dataKey="date" 
                      stroke="#9ca3af" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false} 
                      tickFormatter={(str) => {
                        if (timeframe === '6m' || timeframe === '1y') {
                          const [year, month] = str.split('-');
                          const date = new Date(year, month - 1);
                          return date.toLocaleString('default', { month: 'short', year: 'numeric' });
                        }
                        const date = new Date(str);
                        return `${date.getDate()} ${date.toLocaleString('default', { month: 'short' })}`;
                      }}
                      dy={10}
                    />
                    <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} dx={-10} />
                    <RechartsTooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)', padding: '12px' }}
                      labelFormatter={(label) => {
                        if (timeframe === '6m' || timeframe === '1y') {
                          const [year, month] = label.split('-');
                          return new Date(year, month - 1).toLocaleString('default', { month: 'long', year: 'numeric' });
                        }
                        return new Date(label).toLocaleDateString(undefined, { weekday: 'short', month: 'long', day: 'numeric' });
                      }}
                    />
                    <Legend wrapperStyle={{ paddingTop: '20px' }} />
                    <Bar dataKey="total" name="Total Scans" fill="#3b82f6" radius={[6, 6, 0, 0]} maxBarSize={50} />
                    <Bar dataKey="flagged" name="Flagged Scams" fill="#ef4444" radius={[6, 6, 0, 0]} maxBarSize={50} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent High Risk Verifications */}
        <div className="bg-white dark:bg-brand-900 rounded-2xl shadow-sm border border-brand-100 dark:border-brand-800 overflow-hidden">
          <div className="p-6 border-b border-brand-100 dark:border-brand-800 flex justify-between items-center">
            <h3 className="text-lg font-bold text-brand-900 dark:text-white">Recent High-Risk Scans</h3>
          </div>
          <div className="divide-y divide-brand-100 dark:divide-brand-800">
            {recentHighRisk.map(scan => (
              <div key={scan._id} className="p-4 hover:bg-brand-50 dark:hover:bg-brand-800/50 transition-colors flex justify-between items-center">
                <div>
                  <p className="font-semibold text-brand-900 dark:text-white">{scan.companyName || 'Unknown Company'}</p>
                  <p className="text-sm text-brand-500">Risk: {scan.riskScore}/100 - {scan.verdict}</p>
                </div>
                <div className="text-right text-sm">
                  <p className="text-brand-900 dark:text-white">{scan.user ? scan.user.name : 'Deleted User'}</p>
                  <p className="text-brand-400">{new Date(scan.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
            {recentHighRisk.length === 0 && (
              <div className="p-6 text-center text-brand-500">No high risk scans detected recently.</div>
            )}
          </div>
        </div>

        {/* Recent Signups */}
        <div className="bg-white dark:bg-brand-900 rounded-2xl shadow-sm border border-brand-100 dark:border-brand-800 overflow-hidden">
          <div className="p-6 border-b border-brand-100 dark:border-brand-800 flex justify-between items-center">
            <h3 className="text-lg font-bold text-brand-900 dark:text-white">Recent Signups</h3>
            <Link to="/admin/users" className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center">
              View All <ArrowUpRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
          <div className="divide-y divide-brand-100 dark:divide-brand-800">
            {recentUsers.map(user => (
              <div key={user._id} className="p-4 hover:bg-brand-50 dark:hover:bg-brand-800/50 transition-colors flex items-center space-x-4">
                <div className="w-10 h-10 rounded-full bg-brand-100 dark:bg-brand-800 text-brand-600 flex items-center justify-center font-bold">
                  {user.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-brand-900 dark:text-white">{user.name}</p>
                  <p className="text-sm text-brand-500">{user.email}</p>
                </div>
                <div className="text-sm text-brand-400">
                  {new Date(user.createdAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
