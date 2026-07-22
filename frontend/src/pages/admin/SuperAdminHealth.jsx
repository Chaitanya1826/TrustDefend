import React, { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '../../api/axios';
import { Activity, ShieldAlert, Cpu } from 'lucide-react';

export default function SuperAdminHealth() {
  const { data: healthData, isLoading, isError } = useQuery({
    queryKey: ['systemHealth'],
    queryFn: async () => {
      const res = await api.get('/super-admin/health');
      return res.data;
    }
  });

  const maxScans = useMemo(() => {
    if (!healthData?.dailyScans || healthData.dailyScans.length === 0) return 10;
    return Math.max(...healthData.dailyScans.map(d => d.count)) * 1.2;
  }, [healthData]);

  if (isLoading) return <div className="p-8 text-brand-500">Loading system health data...</div>;
  if (isError) return <div className="p-8 text-red-500">Error loading health data.</div>;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-brand-900 rounded-2xl p-6 shadow-sm border border-brand-100 dark:border-brand-800 flex items-center">
          <div className="p-4 bg-blue-50 dark:bg-blue-900/30 rounded-xl mr-4">
            <Activity className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <p className="text-sm font-bold text-brand-500 uppercase tracking-wider">System Status</p>
            <p className="text-2xl font-black text-brand-900 dark:text-white">Healthy</p>
          </div>
        </div>
        
        <div className="bg-white dark:bg-brand-900 rounded-2xl p-6 shadow-sm border border-brand-100 dark:border-brand-800 flex items-center">
          <div className="p-4 bg-purple-50 dark:bg-purple-900/30 rounded-xl mr-4">
            <Cpu className="w-8 h-8 text-purple-600 dark:text-purple-400" />
          </div>
          <div>
            <p className="text-sm font-bold text-brand-500 uppercase tracking-wider">Avg Response Time</p>
            <p className="text-2xl font-black text-brand-900 dark:text-white">124ms</p>
          </div>
        </div>

        <div className="bg-white dark:bg-brand-900 rounded-2xl p-6 shadow-sm border border-brand-100 dark:border-brand-800 flex items-center">
          <div className="p-4 bg-red-50 dark:bg-red-900/30 rounded-xl mr-4">
            <ShieldAlert className="w-8 h-8 text-red-600 dark:text-red-400" />
          </div>
          <div>
            <p className="text-sm font-bold text-brand-500 uppercase tracking-wider">Abuse Alerts (24h)</p>
            <p className="text-2xl font-black text-brand-900 dark:text-white">0</p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-brand-900 rounded-2xl shadow-sm border border-brand-100 dark:border-brand-800 p-8">
        <h3 className="text-lg font-bold text-brand-900 dark:text-white mb-6">Verification Scan Volume (Last 7 Days)</h3>
        
        <div className="h-64 flex items-end space-x-2 md:space-x-8">
          {healthData?.dailyScans?.length > 0 ? (
             healthData.dailyScans.map((day, idx) => {
               const heightPercent = `${(day.count / maxScans) * 100}%`;
               return (
                 <div key={idx} className="flex-1 flex flex-col items-center group">
                   <div className="w-full relative flex items-end justify-center h-full pb-2">
                     <div 
                       className="w-full bg-brand-500 hover:bg-brand-400 dark:bg-brand-600 dark:hover:bg-brand-500 rounded-t-lg transition-all duration-300 relative"
                       style={{ height: heightPercent }}
                     >
                       <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                         {day.count} scans
                       </div>
                     </div>
                   </div>
                   <div className="text-xs text-brand-500 font-medium rotate-45 md:rotate-0 mt-2">
                     {new Date(day._id).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                   </div>
                 </div>
               );
             })
          ) : (
            <div className="w-full h-full flex items-center justify-center text-brand-500">No scan data available for the past week.</div>
          )}
        </div>
      </div>
    </div>
  );
}
