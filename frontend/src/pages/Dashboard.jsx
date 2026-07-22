import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, FileText, Bell, Globe } from 'lucide-react';
import api from '../api/axios';

export default function Dashboard() {
  const [userInfo, setUserInfo] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem('userInfo');
    if (!user) {
      navigate('/login');
      return;
    }
    setUserInfo(JSON.parse(user));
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

  if (!userInfo) return null;

  return (
    <div className="w-full animate-fade-in-up">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-brand-900 dark:text-white">Welcome back, {userInfo.name.split(' ')[0]}</h1>
          <p className="text-brand-500 dark:text-brand-400 mt-1">Here's an overview of your account.</p>
        </div>
        <button 
          onClick={() => navigate('/community')}
          className="bg-brand-900 dark:bg-white text-white dark:text-brand-900 px-6 py-2.5 rounded-xl font-bold hover:bg-brand-800 dark:hover:bg-brand-100 transition-colors flex items-center shadow-md hover:shadow-lg hover:-translate-y-0.5"
        >
          <Globe className="w-4 h-4 mr-2" />
          Community
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Total Scans Card */}
        <div className="bg-white dark:bg-brand-900 p-6 rounded-2xl border border-brand-200 dark:border-brand-800 shadow-sm transition-all hover:border-brand-300 dark:hover:border-brand-700">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-sm font-medium text-brand-500 dark:text-brand-400">Total Scans</h3>
            <FileText className="w-5 h-5 text-brand-400 dark:text-brand-500" />
          </div>
          <div className="flex items-baseline">
            <span className="text-4xl font-bold text-brand-900 dark:text-white">
              {loading ? '-' : history.length}
            </span>
          </div>
          <p className="text-xs text-brand-400 dark:text-brand-500 mt-2">
            Verifications completed
          </p>
        </div>

        {/* Quick Verify Card */}
        <div className="bg-white dark:bg-brand-900 p-6 rounded-2xl border border-brand-200 dark:border-brand-800 shadow-sm flex flex-col justify-between transition-all hover:border-brand-300 dark:hover:border-brand-700">
          <div>
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-sm font-medium text-brand-500 dark:text-brand-400">Verify Now</h3>
              <ShieldCheck className="w-5 h-5 text-brand-400 dark:text-brand-500" />
            </div>
            <p className="text-brand-700 dark:text-brand-300 text-sm mt-2 mb-4">
              Run a new risk assessment in under a minute.
            </p>
          </div>
          <div>
            <button 
              onClick={() => navigate('/verify')}
              className="text-sm font-medium border border-brand-200 dark:border-brand-700 hover:bg-brand-50 dark:hover:bg-brand-800 px-4 py-2 rounded-lg transition-colors flex items-center w-fit text-brand-700 dark:text-brand-300"
            >
              Start now <span className="ml-2">→</span>
            </button>
          </div>
        </div>
      </div>

      {/* Recent Reports */}
      <div className="bg-white dark:bg-brand-900 rounded-2xl border border-brand-200 dark:border-brand-800 shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold text-brand-900 dark:text-white">Recent Reports</h3>
          {history.length > 0 && (
            <button 
              onClick={() => navigate('/history')}
              className="text-sm font-medium text-brand-500 hover:text-brand-900 dark:text-brand-400 dark:hover:text-brand-200 transition-colors"
            >
              View all
            </button>
          )}
        </div>

        {loading ? (
          <div className="animate-pulse space-y-4">
            <div className="h-16 bg-brand-50 dark:bg-brand-950 rounded-xl border border-brand-100 dark:border-brand-800"></div>
            <div className="h-16 bg-brand-50 dark:bg-brand-950 rounded-xl border border-brand-100 dark:border-brand-800"></div>
          </div>
        ) : history.length === 0 ? (
          <div className="py-12 flex flex-col items-center justify-center text-center">
            <Bell className="w-12 h-12 text-brand-300 dark:text-brand-700 mb-4" />
            <p className="text-brand-500 dark:text-brand-400 mb-4 text-sm font-medium">No reports yet. Run your first verification.</p>
            <button 
              onClick={() => navigate('/verify')}
              className="bg-brand-900 dark:bg-white text-white dark:text-brand-900 px-6 py-2 rounded-xl font-medium transition-colors shadow-sm hover:bg-brand-800 dark:hover:bg-brand-100"
            >
              Verify an Opportunity
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {history.slice(0, 5).map((item) => (
              <div 
                key={item._id} 
                className="flex items-center justify-between p-4 bg-brand-50 dark:bg-brand-950 rounded-xl border border-brand-100 dark:border-brand-800 hover:border-brand-300 dark:hover:border-brand-700 transition-colors cursor-pointer" 
                onClick={() => navigate(`/report/${item._id}`, { state: { result: item } })}
              >
                <div>
                  <h4 className="font-bold text-brand-900 dark:text-white text-sm md:text-base">
                    {item.companyName !== 'Not Provided' ? item.companyName : 'Unknown Company'}
                  </h4>
                  <p className="text-xs text-brand-500 dark:text-brand-400 mt-1">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                    item.riskScore < 30 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                    item.riskScore < 70 ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                    'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                  }`}>
                  Score: {item.riskScore}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
