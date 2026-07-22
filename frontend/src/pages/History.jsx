import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { History, Activity, ShieldCheck } from 'lucide-react';
import api from '../api/axios';

export default function HistoryPage() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem('userInfo');
    if (!user) {
      navigate('/login');
      return;
    }
    fetchHistory();
  }, [navigate]);

  const fetchHistory = async () => {
    try {
      const res = await api.get('/verifications');
      setHistory(res.data);
    } catch (err) {
      console.error("Failed to fetch history", err);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenReport = (item) => {
    navigate(`/report/${item._id}`, { state: { result: item } });
  };

  return (
    <div className="w-full animate-fade-in-up">
      <div className="flex items-center mb-8">
        <History className="w-8 h-8 text-brand-500 mr-4" />
        <div>
          <h1 className="text-3xl font-bold text-brand-900 dark:text-white">Verification History</h1>
          <p className="text-brand-500 dark:text-brand-400 mt-1">Review your past scans and follow up on any red flags.</p>
        </div>
      </div>

      <div className="bg-white dark:bg-brand-900 rounded-2xl border border-brand-200 dark:border-brand-800 shadow-sm p-6">
        {loading ? (
          <div className="animate-pulse space-y-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-20 bg-brand-50 dark:bg-brand-950 rounded-xl border border-brand-100 dark:border-brand-800"></div>
            ))}
          </div>
        ) : history.length === 0 ? (
          <div className="py-16 flex flex-col items-center justify-center text-center">
            <Activity className="w-16 h-16 text-brand-300 dark:text-brand-700 mb-4" />
            <p className="text-brand-500 dark:text-brand-400 mb-6 font-medium">You haven't run any verifications yet.</p>
            <button 
              onClick={() => navigate('/verify')}
              className="bg-brand-900 dark:bg-white text-white dark:text-brand-900 px-6 py-3 rounded-xl font-bold transition-colors shadow-md hover:bg-brand-800 dark:hover:bg-brand-100 flex items-center"
            >
              <ShieldCheck className="w-5 h-5 mr-2" />
              Verify an Opportunity
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {history.map((item) => (
              <div 
                key={item._id} 
                onClick={() => handleOpenReport(item)}
                className="flex flex-col md:flex-row md:items-center justify-between p-5 bg-brand-50 dark:bg-brand-950 rounded-xl border border-brand-100 dark:border-brand-800 hover:border-brand-300 dark:hover:border-brand-700 hover:shadow-md transition-all cursor-pointer group"
              >
                <div className="mb-3 md:mb-0">
                  <h4 className="font-bold text-brand-900 dark:text-white text-lg group-hover:text-brand-600 dark:group-hover:text-brand-300 transition-colors">
                    {item.companyName !== 'Not Provided' ? item.companyName : 'Unknown Company'}
                  </h4>
                  <p className="text-sm text-brand-500 dark:text-brand-400 mt-1 line-clamp-1 max-w-xl">
                    {item.jobDescription !== 'Not Provided' ? item.jobDescription : 'No description provided.'}
                  </p>
                  <p className="text-xs text-brand-400 dark:text-brand-500 mt-2 font-medium">
                    Scanned on {new Date(item.createdAt).toLocaleDateString()} at {new Date(item.createdAt).toLocaleTimeString()}
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className={`px-4 py-2 rounded-xl text-sm font-black border ${
                      item.riskScore < 30 ? 'bg-green-100 border-green-200 text-green-700 dark:bg-green-900/30 dark:border-green-800/50 dark:text-green-400' :
                      item.riskScore < 70 ? 'bg-yellow-100 border-yellow-200 text-yellow-700 dark:bg-yellow-900/30 dark:border-yellow-800/50 dark:text-yellow-400' :
                      'bg-red-100 border-red-200 text-red-700 dark:bg-red-900/30 dark:border-red-800/50 dark:text-red-400'
                    }`}>
                    Score: {item.riskScore}
                  </div>
                  <div className="text-brand-400 group-hover:text-brand-600 dark:group-hover:text-brand-300 transition-colors hidden md:block">
                    →
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
