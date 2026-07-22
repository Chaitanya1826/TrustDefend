import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../api/axios';
import { Settings, Save, AlertTriangle, CheckCircle } from 'lucide-react';

export default function SuperAdminSettings() {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    maintenanceMode: false,
    maintenanceMessage: '',
    allowNewRegistrations: true,
    globalRateLimit: 100,
    notifyUsers: false
  });
  const [saveMsg, setSaveMsg] = useState('');

  const { data: settingsData, isLoading } = useQuery({
    queryKey: ['systemSettings'],
    queryFn: async () => {
      const res = await api.get('/super-admin/settings');
      return res.data.settings;
    }
  });

  useEffect(() => {
    if (settingsData) {
      setFormData({
        maintenanceMode: settingsData.maintenanceMode,
        maintenanceMessage: settingsData.maintenanceMessage,
        allowNewRegistrations: settingsData.allowNewRegistrations,
        globalRateLimit: settingsData.globalRateLimit
      });
    }
  }, [settingsData]);

  const updateMutation = useMutation({
    mutationFn: async (data) => {
      const res = await api.put('/super-admin/settings', data);
      return res.data;
    },
    onSuccess: () => {
      setSaveMsg('Settings updated successfully!');
      queryClient.invalidateQueries(['systemSettings']);
      setTimeout(() => setSaveMsg(''), 3000);
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    updateMutation.mutate(formData);
  };

  if (isLoading) return <div className="p-8 text-brand-500">Loading settings...</div>;

  return (
    <div className="bg-white dark:bg-brand-900 rounded-2xl shadow-sm border border-brand-100 dark:border-brand-800 p-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-2 bg-brand-100 dark:bg-brand-800 rounded-lg">
          <Settings className="w-6 h-6 text-brand-600 dark:text-brand-400" />
        </div>
        <h2 className="text-xl font-bold text-brand-900 dark:text-white">Global Platform Configuration</h2>
      </div>

      {saveMsg && (
        <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-xl flex items-center">
          <CheckCircle className="w-5 h-5 mr-2" /> {saveMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8 max-w-3xl">
        {/* Maintenance Mode */}
        <div className="p-6 bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 rounded-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-red-700 dark:text-red-400 flex items-center">
                <AlertTriangle className="w-5 h-5 mr-2" /> Maintenance Mode
              </h3>
              <p className="text-sm text-red-600/80 dark:text-red-400/80 mt-1">Locks out all non-Super Admin users from the platform.</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer"
                checked={formData.maintenanceMode}
                onChange={(e) => setFormData({...formData, maintenanceMode: e.target.checked})}
              />
              <div className="w-14 h-7 bg-red-200 peer-focus:outline-none rounded-full peer dark:bg-red-950 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-red-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-red-600"></div>
            </label>
          </div>
          
          {formData.maintenanceMode && (
            <div className="mt-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-red-700 dark:text-red-400 mb-2">Display Message to Users</label>
                <textarea 
                  className="w-full px-4 py-2 bg-white dark:bg-brand-950 border border-red-200 dark:border-red-800 rounded-lg text-brand-900 dark:text-white"
                  rows="2"
                  value={formData.maintenanceMessage}
                  onChange={(e) => setFormData({...formData, maintenanceMessage: e.target.value})}
                />
              </div>
            </div>
          )}

          <div className="mt-6 flex items-center space-x-3 bg-red-100/50 dark:bg-red-950/50 p-3 rounded-lg border border-red-200 dark:border-red-900">
            <input 
              type="checkbox" 
              id="notifyUsers"
              className="w-5 h-5 rounded text-red-600 focus:ring-red-500 border-red-300 dark:border-red-700 dark:bg-brand-950"
              checked={formData.notifyUsers}
              onChange={(e) => setFormData({...formData, notifyUsers: e.target.checked})}
            />
            <label htmlFor="notifyUsers" className="text-sm font-medium text-red-800 dark:text-red-300">
              Send Email Notification to All Users (Alerts users when you turn Maintenance Mode ON or OFF)
            </label>
          </div>
        </div>

        {/* Access Settings */}
        <div className="space-y-6 border-t border-brand-100 dark:border-brand-800 pt-6">
          <h3 className="text-lg font-bold text-brand-900 dark:text-white">Access & Traffic Limits</h3>
          
          <div className="flex items-center justify-between p-4 bg-brand-50 dark:bg-brand-800/30 rounded-xl">
            <div>
              <h4 className="font-semibold text-brand-900 dark:text-white">Allow New Registrations</h4>
              <p className="text-sm text-brand-500 mt-1">Toggle to prevent new users from signing up (useful during spam attacks).</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input 
                type="checkbox" 
                className="sr-only peer"
                checked={formData.allowNewRegistrations}
                onChange={(e) => setFormData({...formData, allowNewRegistrations: e.target.checked})}
              />
              <div className="w-11 h-6 bg-brand-200 peer-focus:outline-none rounded-full peer dark:bg-brand-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-brand-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-600"></div>
            </label>
          </div>

          <div className="p-4 bg-brand-50 dark:bg-brand-800/30 rounded-xl">
            <h4 className="font-semibold text-brand-900 dark:text-white mb-4">Global Rate Limit (Scans per Hour)</h4>
            <div className="flex items-center space-x-4">
              <input 
                type="range" 
                min="10" 
                max="1000" 
                step="10"
                value={formData.globalRateLimit}
                onChange={(e) => setFormData({...formData, globalRateLimit: parseInt(e.target.value)})}
                className="w-full h-2 bg-brand-200 rounded-lg appearance-none cursor-pointer dark:bg-brand-700"
              />
              <div className="px-4 py-2 bg-white dark:bg-brand-900 rounded-lg border border-brand-200 dark:border-brand-700 font-mono font-bold w-24 text-center">
                {formData.globalRateLimit}
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-6">
          <button
            type="submit"
            disabled={updateMutation.isPending}
            className="px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl transition-colors flex items-center disabled:opacity-50"
          >
            {updateMutation.isPending ? 'Saving...' : <><Save className="w-5 h-5 mr-2" /> Save Global Settings</>}
          </button>
        </div>
      </form>
    </div>
  );
}
