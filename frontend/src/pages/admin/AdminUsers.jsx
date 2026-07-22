import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../api/axios';
import { Shield, User, Trash2, Ban, CheckCircle, ChevronDown, ChevronUp, AlertCircle, Clock } from 'lucide-react';

export default function AdminUsers() {
  const [expandedId, setExpandedId] = useState(null);
  const queryClient = useQueryClient();
  const { data: users, isLoading } = useQuery({
    queryKey: ['adminUsers'],
    queryFn: async () => {
      const res = await api.get('/admin/users');
      return res.data;
    }
  });

  // removed duplicate roleMutation

  const statusMutation = useMutation({
    mutationFn: async (id) => {
      const res = await api.put(`/admin/users/${id}/status`);
      return res.data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries(['adminUsers']);
    },
    onError: (err) => {
      alert(err.response?.data?.message || 'Failed to update user status.');
    }
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      const res = await api.delete(`/admin/users/${id}`);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['adminUsers']);
      setExpandedId(null);
    },
    onError: (err) => {
      alert(err.response?.data?.message || 'Failed to delete user.');
    }
  });

  const handleDeleteUser = (id, name) => {
    if (window.confirm(`WARNING: Are you sure you want to completely delete ${name}? This will permanently erase their account, verifications, and feedback. This action CANNOT be undone.`)) {
      deleteMutation.mutate(id);
    }
  };

  const handleToggleStatus = (id, name, currentStatus) => {
    if (window.confirm(`Are you sure you want to ${currentStatus ? 'suspend' : 'activate'} ${name}'s account?`)) {
      statusMutation.mutate(id);
    }
  };

  const roleMutation = useMutation({
    mutationFn: async ({ id, newRole }) => {
      const res = await api.put(`/super-admin/users/${id}/role`, { newRole });
      return res.data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries(['adminUsers']);
      alert(data.message);
    },
    onError: (err) => {
      alert(err.response?.data?.message || 'Failed to update role.');
    }
  });

  const handleRoleChange = (id, currentRole, newRole) => {
    if (currentRole === newRole) return;
    if (window.confirm(`Are you sure you want to change this user's role to ${newRole}?`)) {
      roleMutation.mutate({ id, newRole });
    }
  };

  const toggleRow = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const getTimeAgo = (dateStr) => {
    if (!dateStr) return 'Never';
    const date = new Date(dateStr);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return '1 day ago';
    if (diffDays < 30) return `${diffDays} days ago`;
    const diffMonths = Math.floor(diffDays / 30);
    if (diffMonths === 1) return '1 month ago';
    return `${diffMonths} months ago`;
  };

  if (isLoading) {
    return <div className="flex justify-center items-center p-12"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-600"></div></div>;
  }

  const currentUser = JSON.parse(localStorage.getItem('userInfo'));

  return (
    <div className="bg-white dark:bg-brand-900 rounded-2xl shadow-sm border border-brand-100 dark:border-brand-800 overflow-hidden">
      <div className="p-6 border-b border-brand-100 dark:border-brand-800">
        <h2 className="text-xl font-bold text-brand-900 dark:text-white">Manage Users</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-brand-50 dark:bg-brand-950 text-brand-500 dark:text-brand-400 text-sm">
            <tr>
              <th className="px-6 py-4 font-medium">User</th>
              <th className="px-6 py-4 font-medium">Email</th>
              <th className="px-6 py-4 font-medium">Role</th>
              <th className="px-6 py-4 font-medium">Joined</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-100 dark:divide-brand-800">
            {users.map((u) => (
              <React.Fragment key={u._id}>
                <tr 
                  className={`hover:bg-brand-50/50 dark:hover:bg-brand-800/20 cursor-pointer transition-colors ${expandedId === u._id ? 'bg-brand-50 dark:bg-brand-800/50' : ''}`}
                  onClick={() => toggleRow(u._id)}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${!u.isActive ? 'bg-red-100 text-red-600 dark:bg-red-900/30' : 'bg-brand-100 dark:bg-brand-800 text-brand-600'}`}>
                        {u.name.charAt(0)}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-semibold text-brand-900 dark:text-white flex items-center gap-2">
                          {u.name}
                          {!u.isActive && <span className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 text-[10px] uppercase font-bold px-1.5 py-0.5 rounded">Suspended</span>}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-brand-500 dark:text-brand-400 text-sm">{u.email}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      u.role === 'Super Admin' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300' :
                      u.role === 'Admin' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300' :
                      'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300'
                    }`}>
                      {u.role === 'Super Admin' || u.role === 'Admin' ? <Shield className="w-3 h-3 mr-1" /> : <User className="w-3 h-3 mr-1" />}
                      {u.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-brand-500 text-sm">
                    {new Date(u.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    {expandedId === u._id ? (
                      <ChevronUp className="w-5 h-5 text-brand-400 inline-block" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-brand-400 inline-block" />
                    )}
                  </td>
                </tr>

                {/* Expanded Row Content */}
                {expandedId === u._id && (
                  <tr>
                    <td colSpan="5" className="p-0 border-t border-brand-100 dark:border-brand-800 bg-brand-50/30 dark:bg-brand-900/10">
                      <div className="px-8 py-6 animate-fade-in-up">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                          
                          {/* Basic Info */}
                          <div className="space-y-4">
                            <div>
                              <h4 className="text-xs font-bold text-brand-500 uppercase tracking-wider mb-1">User ID</h4>
                              <p className="text-sm font-mono text-brand-700 dark:text-brand-300">{u._id}</p>
                            </div>
                            <div>
                              <h4 className="text-xs font-bold text-brand-500 uppercase tracking-wider mb-1">Last Login</h4>
                              <p className="text-sm font-medium text-brand-900 dark:text-white flex items-center gap-2">
                                <Clock className="w-4 h-4 text-brand-400" />
                                {getTimeAgo(u.lastLogin)}
                              </p>
                            </div>
                          </div>

                          {/* Actions (Only available for regular users or manageable by Super Admin) */}
                        <div className="col-span-1 md:col-span-1 lg:col-span-2 flex flex-col items-end justify-start space-y-4">
                          
                          {/* Role Management (Super Admin Only) */}
                          {currentUser?.role === 'Super Admin' && u._id !== currentUser._id && u.email.toLowerCase() !== 'chaitanya01826@gmail.com' && (
                            <div className="flex items-center space-x-3 bg-brand-50 dark:bg-brand-900/50 p-2 rounded-xl w-full max-w-sm justify-between">
                              <span className="text-sm font-bold text-brand-700 dark:text-brand-300">User Role</span>
                              <select 
                                value={u.role}
                                onChange={(e) => handleRoleChange(u._id, u.role, e.target.value)}
                                disabled={roleMutation.isPending}
                                className="bg-white dark:bg-brand-950 border border-brand-200 dark:border-brand-700 rounded-lg px-3 py-1.5 text-sm font-medium text-brand-900 dark:text-white focus:ring-2 focus:ring-brand-500"
                              >
                                <option value="User">Standard User</option>
                                <option value="Admin">Admin</option>
                                <option value="Super Admin">Super Admin</option>
                              </select>
                            </div>
                          )}

                          {(() => {
                            const isSelf = u._id === currentUser._id;
                            const isFounder = u.email.toLowerCase() === 'chaitanya01826@gmail.com';
                            const isTargetSuperAdmin = u.role === 'Super Admin';
                            const isTargetAdmin = u.role === 'Admin';
                            
                            const cannotManageAsAdmin = currentUser?.role === 'Admin' && (isTargetAdmin || isTargetSuperAdmin);
                            const cannotManageAsSuperAdmin = currentUser?.role === 'Super Admin' && (isTargetSuperAdmin || isFounder);
                            
                            const canManage = !isSelf && !cannotManageAsAdmin && !cannotManageAsSuperAdmin && !isFounder;

                            if (canManage) {
                              return (
                                <div className="flex gap-4 w-full max-w-sm justify-end">
                                  <button
                                    onClick={(e) => { e.stopPropagation(); handleToggleStatus(u._id, u.name, u.isActive); }}
                                    disabled={statusMutation.isPending}
                                    className={`flex items-center px-4 py-2 font-bold rounded-lg transition-colors justify-center flex-1 ${
                                      u.isActive 
                                        ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:hover:bg-yellow-900/50'
                                        : 'bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-400 dark:hover:bg-green-900/50'
                                    }`}
                                  >
                                    {u.isActive ? (
                                      <><Ban className="w-4 h-4 mr-2" /> Suspend</>
                                    ) : (
                                      <><CheckCircle className="w-4 h-4 mr-2" /> Activate</>
                                    )}
                                  </button>

                                  <button
                                    onClick={(e) => { e.stopPropagation(); handleDeleteUser(u._id, u.name); }}
                                    disabled={deleteMutation.isPending}
                                    className="flex items-center px-4 py-2 font-bold text-red-600 bg-red-50 hover:bg-red-100 dark:text-red-400 dark:bg-red-900/20 dark:hover:bg-red-900/40 rounded-lg transition-colors justify-center flex-1"
                                  >
                                    <Trash2 className="w-4 h-4 mr-2" /> Delete
                                  </button>
                                </div>
                              );
                            } else {
                              return (
                                <div className="flex items-center justify-center p-4 bg-brand-100/50 dark:bg-brand-800/50 rounded-xl w-full max-w-md">
                                  <AlertCircle className="w-5 h-5 text-brand-500 mr-2 flex-shrink-0" />
                                  <span className="text-sm font-medium text-brand-600 dark:text-brand-400">
                                    {isSelf 
                                      ? "You cannot suspend or delete your own account." 
                                      : isFounder
                                        ? "This Founder account is strictly protected."
                                        : "This administrator account is protected from suspension or deletion."}
                                  </span>
                                </div>
                              );
                            }
                          })()}
                        </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
