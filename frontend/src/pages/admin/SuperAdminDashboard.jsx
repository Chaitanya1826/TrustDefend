import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../api/axios';
import { Shield, UserPlus, Trash2, Activity, Users, Lock, CheckCircle, Settings, FileText, Database, Download } from 'lucide-react';
import SuperAdminSettings from './SuperAdminSettings';

export default function SuperAdminDashboard() {
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState('admins'); // admins, users, audit
  
  // Create Admin Form State
  const [newAdmin, setNewAdmin] = useState({ name: '', email: '', password: '' });
  const [createMsg, setCreateMsg] = useState('');
  const [createError, setCreateError] = useState('');

  // Pagination State
  const [auditPage, setAuditPage] = useState(1);
  const AUDITS_PER_PAGE = 50;

  // Fetch Users
  const { data: usersData, isLoading: loadingUsers } = useQuery({
    queryKey: ['superAdminUsers'],
    queryFn: async () => {
      const res = await api.get('/super-admin/users-separated');
      return res.data;
    }
  });

  // Fetch Audit Logs
  const { data: auditData, isLoading: loadingAudit } = useQuery({
    queryKey: ['superAdminAudit'],
    queryFn: async () => {
      const res = await api.get('/super-admin/audit-logs');
      return res.data;
    }
  });

  // Create Admin Mutation
  const createAdminMutation = useMutation({
    mutationFn: async (adminData) => {
      const res = await api.post('/super-admin/admins', adminData);
      return res.data;
    },
    onSuccess: (data) => {
      setCreateMsg(data.message);
      setNewAdmin({ name: '', email: '', password: '' });
      queryClient.invalidateQueries(['superAdminUsers']);
      queryClient.invalidateQueries(['superAdminAudit']);
      setTimeout(() => setCreateMsg(''), 5000);
    },
    onError: (err) => {
      setCreateError(err.response?.data?.message || 'Error creating admin');
      setTimeout(() => setCreateError(''), 5000);
    }
  });

  // Delete Admin Mutation
  const deleteAdminMutation = useMutation({
    mutationFn: async (id) => {
      const res = await api.delete(`/super-admin/admins/${id}`);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['superAdminUsers']);
      queryClient.invalidateQueries(['superAdminAudit']);
    }
  });

  const handleCreateAdmin = (e) => {
    e.preventDefault();
    setCreateMsg('');
    setCreateError('');
    createAdminMutation.mutate(newAdmin);
  };

  const handleDeleteAdmin = (id) => {
    if (window.confirm("Are you sure you want to permanently delete this Admin account?")) {
      deleteAdminMutation.mutate(id);
    }
  };

  if (loadingUsers || loadingAudit) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  const { admins, users } = usersData;
  const logs = auditData?.logs || [];
  const currentUser = JSON.parse(localStorage.getItem('userInfo'));

  // Pagination Logic
  const indexOfLastLog = auditPage * AUDITS_PER_PAGE;
  const indexOfFirstLog = indexOfLastLog - AUDITS_PER_PAGE;
  const currentLogs = logs.slice(indexOfFirstLog, indexOfLastLog);
  const totalPages = Math.ceil(logs.length / AUDITS_PER_PAGE);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-brand-900 dark:text-white flex items-center">
            <Shield className="w-8 h-8 mr-3 text-purple-600" /> Super Admin Hub
          </h1>
          <p className="text-brand-500 mt-2">Global platform configuration, security, and usage analytics.</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-brand-100 dark:bg-brand-900 p-1 rounded-xl overflow-x-auto">
        <button
          onClick={() => setActiveTab('settings')}
          className={`flex items-center px-4 py-2.5 rounded-lg text-sm font-bold transition-colors whitespace-nowrap ${
            activeTab === 'settings' 
              ? 'bg-white dark:bg-brand-800 text-brand-900 dark:text-white shadow-sm' 
              : 'text-brand-600 dark:text-brand-400 hover:text-brand-900 dark:hover:text-white hover:bg-brand-50 dark:hover:bg-brand-800/50'
          }`}
        >
          <Settings className="w-4 h-4 mr-2" /> Settings
        </button>
        <button
          onClick={() => setActiveTab('admins')}
          className={`flex items-center px-4 py-2.5 rounded-lg text-sm font-bold transition-colors whitespace-nowrap ${
            activeTab === 'admins' 
              ? 'bg-white dark:bg-brand-800 text-brand-900 dark:text-white shadow-sm' 
              : 'text-brand-600 dark:text-brand-400 hover:text-brand-900 dark:hover:text-white hover:bg-brand-50 dark:hover:bg-brand-800/50'
          }`}
        >
          <Users className="w-4 h-4 mr-2" /> Admins & Users
        </button>
        <button
          onClick={() => setActiveTab('audit')}
          className={`flex items-center px-4 py-2.5 rounded-lg text-sm font-bold transition-colors whitespace-nowrap ${
            activeTab === 'audit' 
              ? 'bg-white dark:bg-brand-800 text-brand-900 dark:text-white shadow-sm' 
              : 'text-brand-600 dark:text-brand-400 hover:text-brand-900 dark:hover:text-white hover:bg-brand-50 dark:hover:bg-brand-800/50'
          }`}
        >
          <FileText className="w-4 h-4 mr-2" /> Global Audit Feed
        </button>
        <button
          onClick={() => setActiveTab('data')}
          className={`flex items-center px-4 py-2.5 rounded-lg text-sm font-bold transition-colors whitespace-nowrap ${
            activeTab === 'data' 
              ? 'bg-white dark:bg-brand-800 text-brand-900 dark:text-white shadow-sm' 
              : 'text-brand-600 dark:text-brand-400 hover:text-brand-900 dark:hover:text-white hover:bg-brand-50 dark:hover:bg-brand-800/50'
          }`}
        >
          <Database className="w-4 h-4 mr-2" /> Data Management
        </button>
      </div>

      {activeTab === 'settings' && <SuperAdminSettings />}

      {activeTab === 'data' && (
        <div className="bg-white dark:bg-brand-900 rounded-2xl shadow-sm border border-brand-100 dark:border-brand-800 p-8">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-2 bg-brand-100 dark:bg-brand-800 rounded-lg">
              <Database className="w-6 h-6 text-brand-600 dark:text-brand-400" />
            </div>
            <h2 className="text-xl font-bold text-brand-900 dark:text-white">Database Backup & Recovery</h2>
          </div>
          
          <div className="p-6 bg-brand-50 dark:bg-brand-800/30 rounded-xl max-w-3xl">
            <h3 className="text-lg font-bold text-brand-900 dark:text-white mb-2">Export Full Database</h3>
            <p className="text-brand-500 mb-6">
              Download a complete JSON snapshot of all platform data, including Users, Verifications, Audit Logs, and Settings. Store this safely as a backup.
            </p>
            <button
              onClick={() => {
                const userInfo = JSON.parse(localStorage.getItem('userInfo'));
                if (userInfo?.token) {
                  window.open(`http://localhost:5001/api/super-admin/database/export?token=${userInfo.token}`, '_blank');
                }
              }}
              className="flex items-center px-6 py-3 bg-brand-900 dark:bg-white text-white dark:text-brand-900 font-bold rounded-xl hover:bg-brand-800 dark:hover:bg-brand-100 transition-colors shadow-sm"
            >
              <Download className="w-5 h-5 mr-2" /> Download JSON Backup
            </button>
            <p className="text-xs text-brand-400 mt-4">
              Note: Do not share the exported JSON file with anyone. It contains sensitive user data and authentication secrets.
            </p>
          </div>
        </div>
      )}

      {activeTab === 'admins' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Create Admin Form */}
          <div className="lg:col-span-1 bg-white dark:bg-brand-900 rounded-2xl p-6 shadow-sm border border-brand-100 dark:border-brand-800">
            <h3 className="text-lg font-bold text-brand-900 dark:text-white flex items-center mb-4">
              <UserPlus className="w-5 h-5 mr-2 text-purple-500" /> Provision Admin
            </h3>
            
            {createMsg && <div className="mb-4 p-3 bg-green-50 text-green-700 text-sm rounded-lg flex items-center"><CheckCircle className="w-4 h-4 mr-2" />{createMsg}</div>}
            {createError && <div className="mb-4 p-3 bg-red-50 text-red-700 text-sm rounded-lg flex items-center"><AlertTriangle className="w-4 h-4 mr-2" />{createError}</div>}
            
            <form onSubmit={handleCreateAdmin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-brand-700 dark:text-brand-300 mb-1">Full Name</label>
                <input 
                  type="text" required
                  value={newAdmin.name} onChange={e => setNewAdmin({...newAdmin, name: e.target.value})}
                  className="w-full px-3 py-2 border border-brand-300 dark:border-brand-700 rounded-lg focus:ring-purple-500 focus:border-purple-500 bg-transparent dark:text-white"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-brand-700 dark:text-brand-300 mb-1">Email Address</label>
                <input 
                  type="email" required
                  value={newAdmin.email} onChange={e => setNewAdmin({...newAdmin, email: e.target.value})}
                  className="w-full px-3 py-2 border border-brand-300 dark:border-brand-700 rounded-lg focus:ring-purple-500 focus:border-purple-500 bg-transparent dark:text-white"
                  placeholder="admin@trustdefend.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-brand-700 dark:text-brand-300 mb-1">Temporary Password</label>
                <input 
                  type="text" required
                  value={newAdmin.password} onChange={e => setNewAdmin({...newAdmin, password: e.target.value})}
                  className="w-full px-3 py-2 border border-brand-300 dark:border-brand-700 rounded-lg focus:ring-purple-500 focus:border-purple-500 bg-transparent dark:text-white"
                  placeholder="TempPassword123!"
                />
              </div>
              <button 
                type="submit" 
                disabled={createAdminMutation.isPending}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 rounded-lg transition-colors disabled:opacity-50"
              >
                {createAdminMutation.isPending ? 'Provisioning...' : 'Create Admin'}
              </button>
            </form>
          </div>

          {/* Admins Table */}
          <div className="lg:col-span-2 bg-white dark:bg-brand-900 rounded-2xl shadow-sm border border-brand-100 dark:border-brand-800 overflow-hidden">
            <div className="p-6 border-b border-brand-100 dark:border-brand-800">
              <h3 className="text-lg font-bold text-brand-900 dark:text-white">Active Administrators</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-brand-50 dark:bg-brand-950 text-brand-500 dark:text-brand-400 text-sm">
                  <tr>
                    <th className="px-6 py-4 font-medium">Name</th>
                    <th className="px-6 py-4 font-medium">Role</th>
                    <th className="px-6 py-4 font-medium">Joined</th>
                    <th className="px-6 py-4 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-100 dark:divide-brand-800">
                  {admins.map((admin) => (
                    <tr key={admin._id} className="hover:bg-brand-50 dark:hover:bg-brand-800/20 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-semibold text-brand-900 dark:text-white">{admin.name}</div>
                        <div className="text-sm text-brand-500">{admin.email}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          admin.role === 'Super Admin' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300' : 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300'
                        }`}>
                          <Shield className="w-3 h-3 mr-1" />
                          {admin.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-brand-500">
                        {new Date(admin.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 text-right">
                        {admin.role !== 'Super Admin' && admin._id !== currentUser._id ? (
                          <button 
                            onClick={() => handleDeleteAdmin(admin._id)}
                            className="text-red-500 hover:text-red-700 transition-colors"
                            title="Delete Admin"
                          >
                            <Trash2 className="w-5 h-5 inline" />
                          </button>
                        ) : (
                          <span className="text-xs text-brand-400 italic">Protected</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="bg-white dark:bg-brand-900 rounded-2xl shadow-sm border border-brand-100 dark:border-brand-800 overflow-hidden">
          <div className="p-6 border-b border-brand-100 dark:border-brand-800">
            <h3 className="text-lg font-bold text-brand-900 dark:text-white">Standard Users</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-brand-50 dark:bg-brand-950 text-brand-500 dark:text-brand-400 text-sm">
                <tr>
                  <th className="px-6 py-4 font-medium">User</th>
                  <th className="px-6 py-4 font-medium">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-100 dark:divide-brand-800">
                {users.map((u) => (
                  <tr key={u._id} className="hover:bg-brand-50 dark:hover:bg-brand-800/20 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-brand-900 dark:text-white">{u.name}</div>
                      <div className="text-sm text-brand-500">{u.email}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-brand-500">
                      {new Date(u.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr>
                    <td colSpan="2" className="px-6 py-8 text-center text-brand-500">No standard users found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'audit' && (
        <div className="bg-white dark:bg-brand-900 rounded-2xl shadow-sm border border-brand-100 dark:border-brand-800 overflow-hidden">
          <div className="p-6 border-b border-brand-100 dark:border-brand-800 flex items-center justify-between flex-wrap gap-4">
            <h3 className="text-lg font-bold text-brand-900 dark:text-white flex items-center">
              <Activity className="w-5 h-5 mr-2 text-purple-500" /> Platform Activity Feed
            </h3>
            
            <div className="flex items-center space-x-4">
              <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full font-medium">
                Total {logs.length} Events
              </span>
              
              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="flex items-center space-x-1">
                  <button 
                    onClick={() => setAuditPage(1)} 
                    disabled={auditPage === 1}
                    className="px-2 py-1 rounded bg-brand-100 dark:bg-brand-800 text-brand-600 dark:text-brand-300 disabled:opacity-50 hover:bg-brand-200 dark:hover:bg-brand-700 transition-colors"
                  >
                    &laquo;
                  </button>
                  <button 
                    onClick={() => setAuditPage(p => Math.max(1, p - 1))} 
                    disabled={auditPage === 1}
                    className="px-2 py-1 rounded bg-brand-100 dark:bg-brand-800 text-brand-600 dark:text-brand-300 disabled:opacity-50 hover:bg-brand-200 dark:hover:bg-brand-700 transition-colors"
                  >
                    &lsaquo;
                  </button>
                  {[...Array(totalPages)].map((_, i) => (
                    <button 
                      key={i} 
                      onClick={() => setAuditPage(i + 1)}
                      className={`px-3 py-1 rounded font-medium text-sm transition-colors ${
                        auditPage === i + 1 
                          ? 'bg-purple-600 text-white' 
                          : 'bg-brand-100 dark:bg-brand-800 text-brand-600 dark:text-brand-300 hover:bg-brand-200 dark:hover:bg-brand-700'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                  <button 
                    onClick={() => setAuditPage(p => Math.min(totalPages, p + 1))} 
                    disabled={auditPage === totalPages}
                    className="px-2 py-1 rounded bg-brand-100 dark:bg-brand-800 text-brand-600 dark:text-brand-300 disabled:opacity-50 hover:bg-brand-200 dark:hover:bg-brand-700 transition-colors"
                  >
                    &rsaquo;
                  </button>
                  <button 
                    onClick={() => setAuditPage(totalPages)} 
                    disabled={auditPage === totalPages}
                    className="px-2 py-1 rounded bg-brand-100 dark:bg-brand-800 text-brand-600 dark:text-brand-300 disabled:opacity-50 hover:bg-brand-200 dark:hover:bg-brand-700 transition-colors"
                  >
                    &raquo;
                  </button>
                </div>
              )}
            </div>
          </div>
          <div className="divide-y divide-brand-100 dark:divide-brand-800 max-h-[600px] overflow-y-auto">
            {currentLogs.map(log => (
              <div key={log._id} className="p-4 hover:bg-brand-50 dark:hover:bg-brand-800/30 transition-colors flex items-start space-x-4">
                <div className="mt-1">
                  {log.actionType.includes('ADMIN') ? (
                    <Shield className="w-5 h-5 text-purple-500" />
                  ) : log.actionType.includes('SCAN') ? (
                    <Activity className="w-5 h-5 text-blue-500" />
                  ) : (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-brand-900 dark:text-white">
                    {log.actor ? log.actor.name : 'Unknown User'} <span className="text-brand-500 font-normal">({log.actor?.email})</span>
                  </p>
                  <p className="text-brand-600 dark:text-brand-400 mt-0.5">{log.description}</p>
                  <div className="flex items-center mt-2 space-x-3 text-xs text-brand-400">
                    <span>{new Date(log.createdAt).toLocaleString()}</span>
                    <span>•</span>
                    <span className="font-mono">{log.ipAddress || 'Unknown IP'}</span>
                    <span>•</span>
                    <span className="bg-brand-100 dark:bg-brand-800 px-1.5 rounded">{log.actionType}</span>
                  </div>
                </div>
              </div>
            ))}
            {logs.length === 0 && (
              <div className="p-8 text-center text-brand-500">No activity logs recorded yet.</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
