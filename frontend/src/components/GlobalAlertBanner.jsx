import { useQuery } from '@tanstack/react-query';
import api from '../api/axios';
import { AlertTriangle, Info, AlertOctagon } from 'lucide-react';

export default function GlobalAlertBanner() {
  const { data: alertData } = useQuery({
    queryKey: ['systemAlert'],
    queryFn: async () => {
      const res = await api.get('/users/system-alert');
      return res.data.alert;
    },
    refetchInterval: 30000 // Check every 30 seconds
  });

  if (!alertData || !alertData.isActive) return null;

  const getStyle = (severity) => {
    switch(severity) {
      case 'CRITICAL': return 'bg-red-600 text-white border-red-700';
      case 'WARNING': return 'bg-yellow-500 text-brand-900 border-yellow-600';
      case 'INFO': return 'bg-blue-600 text-white border-blue-700';
      default: return 'bg-brand-600 text-white border-brand-700';
    }
  };

  const getIcon = (severity) => {
    switch(severity) {
      case 'CRITICAL': return <AlertOctagon className="w-5 h-5 mr-2 animate-pulse" />;
      case 'WARNING': return <AlertTriangle className="w-5 h-5 mr-2" />;
      case 'INFO': return <Info className="w-5 h-5 mr-2" />;
      default: return <Info className="w-5 h-5 mr-2" />;
    }
  };

  return (
    <div className={`w-full px-4 py-3 border-b flex items-center justify-center text-sm font-bold shadow-md z-50 relative ${getStyle(alertData.severity)}`}>
      {getIcon(alertData.severity)}
      <span>{alertData.message}</span>
    </div>
  );
}
