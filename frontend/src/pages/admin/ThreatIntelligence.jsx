import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../api/axios';
import { Shield, ShieldAlert, Activity, AlertTriangle, XCircle, Trash2, Radio, Send } from 'lucide-react';

export default function ThreatIntelligence() {
  const queryClient = useQueryClient();
  const [broadcastMsg, setBroadcastMsg] = useState('');
  const [broadcastSeverity, setBroadcastSeverity] = useState('CRITICAL');

  const { data: intelData, isLoading } = useQuery({
    queryKey: ['threatIntel'],
    queryFn: async () => {
      const res = await api.get('/super-admin/threat-intel');
      return res.data;
    }
  });

  const removeBlacklistMutation = useMutation({
    mutationFn: async (id) => {
      const res = await api.delete(`/super-admin/blacklist/${id}`);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['threatIntel']);
    }
  });

  const broadcastMutation = useMutation({
    mutationFn: async (data) => {
      const res = await api.post('/super-admin/alerts', data);
      return res.data;
    },
    onSuccess: () => {
      setBroadcastMsg('');
      alert('Broadcast Sent Globally');
    }
  });

  const clearAlertMutation = useMutation({
    mutationFn: async () => {
      const res = await api.delete('/super-admin/alerts');
      return res.data;
    },
    onSuccess: () => {
      alert('Broadcast Cleared');
    }
  });

  const handleBroadcast = (e) => {
    e.preventDefault();
    if (!broadcastMsg) return;
    if (window.confirm('WARNING: This will instantly push a banner to EVERY user on the platform. Proceed?')) {
      broadcastMutation.mutate({ message: broadcastMsg, severity: broadcastSeverity });
    }
  };

  if (isLoading) {
    return <div className="flex justify-center items-center h-64"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-500"></div></div>;
  }

  const { stats, recentBlacklists } = intelData;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-brand-900 dark:text-white flex items-center">
            <Radio className="w-8 h-8 text-red-500 mr-3" />
            Threat Intelligence Center
          </h1>
          <p className="text-brand-500 dark:text-brand-400 mt-1">Super Admin global visibility and emergency controls.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-brand-900 p-6 rounded-2xl shadow-sm border border-brand-100 dark:border-brand-800">
          <div className="flex items-center justify-between">
            <p className="text-brand-500 font-bold">Total Blacklisted</p>
            <ShieldAlert className="w-6 h-6 text-red-500" />
          </div>
          <p className="text-3xl font-black text-brand-900 dark:text-white mt-2">{stats.totalBlacklisted}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Col: Emergency Broadcast */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-red-700 dark:text-red-400 flex items-center mb-4">
              <AlertTriangle className="w-5 h-5 mr-2" /> Emergency Broadcast
            </h3>
            <p className="text-sm text-red-600 dark:text-red-300 mb-4">
              Instantly push a global warning banner to all active users on the platform.
            </p>
            <form onSubmit={handleBroadcast} className="space-y-4">
              <div>
                <select 
                  value={broadcastSeverity} onChange={e => setBroadcastSeverity(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-brand-950 border border-red-200 dark:border-red-800 rounded-lg text-sm text-brand-900 dark:text-white"
                >
                  <option value="INFO">INFO (Blue)</option>
                  <option value="WARNING">WARNING (Yellow)</option>
                  <option value="CRITICAL">CRITICAL (Red)</option>
                </select>
              </div>
              <div>
                <textarea 
                  required rows="3"
                  value={broadcastMsg} onChange={e => setBroadcastMsg(e.target.value)}
                  placeholder="e.g. MASSIVE SCAM ALERT: Do not accept jobs from 'Google Remote' claiming..."
                  className="w-full px-3 py-2 bg-white dark:bg-brand-950 border border-red-200 dark:border-red-800 rounded-lg text-sm focus:ring-2 focus:ring-red-500 text-brand-900 dark:text-white"
                ></textarea>
              </div>
              <div className="flex space-x-2">
                <button 
                  type="submit" disabled={broadcastMutation.isPending}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg flex items-center justify-center transition-colors disabled:opacity-50"
                >
                  <Send className="w-4 h-4 mr-2" /> Broadcast
                </button>
                <button 
                  type="button" onClick={() => clearAlertMutation.mutate()} disabled={clearAlertMutation.isPending}
                  className="px-4 py-2 bg-white dark:bg-brand-900 text-red-600 border border-red-200 dark:border-red-800 rounded-lg hover:bg-red-50 transition-colors"
                >
                  Clear
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right Col: Blacklist Database */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-brand-900 rounded-2xl shadow-sm border border-brand-100 dark:border-brand-800 overflow-hidden">
            <div className="p-6 border-b border-brand-100 dark:border-brand-800">
              <h2 className="text-xl font-bold text-brand-900 dark:text-white flex items-center">
                <Shield className="w-5 h-5 mr-2 text-brand-500" />
                Active Global Blacklist
              </h2>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-brand-50 dark:bg-brand-950 text-brand-500 dark:text-brand-400 text-sm">
                  <tr>
                    <th className="px-6 py-4 font-medium">Type</th>
                    <th className="px-6 py-4 font-medium">Value (Identifier)</th>
                    <th className="px-6 py-4 font-medium">Added By</th>
                    <th className="px-6 py-4 font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-100 dark:divide-brand-800">
                  {recentBlacklists.map(item => (
                    <tr key={item._id} className="hover:bg-brand-50 dark:hover:bg-brand-800/20">
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold ${
                          item.type === 'DOMAIN' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400' :
                          'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
                        }`}>
                          {item.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-mono text-sm font-medium text-brand-900 dark:text-white">
                        {item.value}
                        <div className="text-xs text-brand-500 font-sans mt-1 max-w-xs truncate" title={item.reason}>{item.reason}</div>
                      </td>
                      <td className="px-6 py-4 text-sm text-brand-500">
                        {item.addedBy?.name || 'System'}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button 
                          onClick={() => {
                            if (window.confirm(`Are you sure you want to remove ${item.value} from the blacklist? It will no longer be blocked.`)) {
                              removeBlacklistMutation.mutate(item._id);
                            }
                          }}
                          className="p-2 text-brand-400 hover:text-red-500 transition-colors"
                          title="Remove from blacklist"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {recentBlacklists.length === 0 && (
                    <tr>
                      <td colSpan="4" className="px-6 py-8 text-center text-brand-500">
                        No active items in the global blacklist.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
