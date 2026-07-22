import { useState, useEffect } from 'react';
import { ShieldCheck, User, BarChart2, Mail, Lock, Settings as SettingsIcon, LogOut, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ThemeToggle from '../components/ThemeToggle';
import api from '../api/axios';

export default function Settings() {
  const navigate = useNavigate();
  const [userInfo, setUserInfo] = useState(JSON.parse(localStorage.getItem('userInfo')));
  const [stats, setStats] = useState({ totalScans: 0, totalScamsFound: 0, avgRiskScore: 0 });
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: userInfo?.name || '',
    email: userInfo?.email || '',
    username: userInfo?.username || '',
    phone: userInfo?.phone || '',
    dob: userInfo?.dob || '',
    gender: userInfo?.gender || '',
    profilePicture: userInfo?.profilePicture || ''
  });
  const [updateMsg, setUpdateMsg] = useState('');

  useEffect(() => {
    if (!userInfo) {
      navigate('/login');
      return;
    }
    fetchStats();
  }, [navigate, userInfo]);

  const fetchStats = async () => {
    try {
      const { data } = await api.get('/users/stats');
      setStats(data);
    } catch (error) {
      console.error('Failed to fetch stats', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setUpdateMsg('');
    try {
      const { data } = await api.put('/users/profile', formData);
      localStorage.setItem('userInfo', JSON.stringify(data));
      setUserInfo(data);
      setUpdateMsg('Profile updated successfully!');
      setTimeout(() => setUpdateMsg(''), 3000);
    } catch (error) {
      setUpdateMsg(error.response?.data?.message || 'Failed to update profile.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
  };

  const handleDeleteAccount = async () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      try {
        await api.delete('/users/profile');
        localStorage.removeItem('userInfo');
        navigate('/login');
      } catch (error) {
        alert('Failed to delete account');
      }
    }
  };

  if (!userInfo) return null;

  return (
    <div className="text-brand-900 dark:text-brand-100 font-sans">
      <main className="max-w-4xl mx-auto py-2">
        <div className="flex items-center space-x-3 mb-8">
          <User className="w-8 h-8 text-brand-900 dark:text-white" />
          <h1 className="text-3xl font-extrabold tracking-tight text-brand-900 dark:text-white">My Profile</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12">
          {/* Left Column: Stats */}
          <div className="md:col-span-1 space-y-6">
            <div className="bg-white dark:bg-brand-950 rounded-2xl shadow-sm border border-brand-200 dark:border-brand-900 p-6 transition-colors">
              <h3 className="font-bold text-brand-800 dark:text-brand-200 mb-4 flex items-center">
                <BarChart2 className="w-5 h-5 mr-2 text-blue-500" /> Your Impact
              </h3>
              {loading ? (
                <div className="animate-pulse space-y-4">
                  <div className="h-10 bg-brand-200 dark:bg-brand-900 rounded"></div>
                  <div className="h-10 bg-brand-200 dark:bg-brand-900 rounded"></div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="bg-brand-50 dark:bg-brand-900 rounded-xl p-4 border border-brand-100 dark:border-brand-800">
                    <div className="text-sm text-brand-500 dark:text-brand-400 font-medium">Total Scans</div>
                    <div className="text-2xl font-black text-brand-900 dark:text-white">{stats.totalScans}</div>
                  </div>
                  <div className="bg-red-50 dark:bg-red-900/20 rounded-xl p-4 border border-red-100 dark:border-red-900/30">
                    <div className="text-sm text-red-600 dark:text-red-400 font-medium">Scams Caught</div>
                    <div className="text-2xl font-black text-red-700 dark:text-red-500">{stats.totalScamsFound}</div>
                  </div>
                  <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-xl p-4 border border-yellow-100 dark:border-yellow-900/30">
                    <div className="text-sm text-yellow-700 dark:text-yellow-500 font-medium">Avg Risk Score</div>
                    <div className="text-2xl font-black text-yellow-800 dark:text-yellow-600">{stats.avgRiskScore}</div>
                  </div>
                </div>
              )}
            </div>

            <button 
              onClick={handleLogout}
              className="w-full flex items-center justify-center space-x-2 bg-white dark:bg-brand-950 border border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 py-3 rounded-xl font-bold transition-all"
            >
              <LogOut className="w-5 h-5" />
              <span>Log Out</span>
            </button>
          </div>

          {/* Right Column: Profile Form */}
          <div className="md:col-span-2">
            <div className="bg-white dark:bg-brand-950 rounded-2xl shadow-sm border border-brand-200 dark:border-brand-900 p-6 md:p-8 transition-colors">
              <h3 className="font-bold text-xl text-brand-800 dark:text-brand-200 mb-6 flex items-center">
                <User className="w-6 h-6 mr-2 text-brand-400 dark:text-brand-500" /> Profile Information
              </h3>

              {updateMsg && (
                <div className={`p-4 rounded-xl mb-6 text-sm font-bold ${updateMsg.includes('successfully') ? 'bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400' : 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400'}`}>
                  {updateMsg}
                </div>
              )}

              <form onSubmit={handleUpdate} className="space-y-6">

                {/* Email - Disabled */}
                <div>
                  <label className="block text-sm font-bold text-brand-700 dark:text-brand-300 mb-2 flex items-center">
                    Email <Lock className="w-3 h-3 ml-2 text-brand-400" />
                  </label>
                  <input
                    type="email"
                    className="block w-full px-4 py-3 border border-brand-200 dark:border-brand-800 bg-brand-50 dark:bg-brand-900/50 text-brand-500 dark:text-brand-400 rounded-xl cursor-not-allowed transition-colors"
                    value={formData.email}
                    disabled
                  />
                  <p className="text-xs text-brand-400 dark:text-brand-500 mt-2">Email address is locked and cannot be changed.</p>
                </div>

                {/* Username and Full Name */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-brand-700 dark:text-brand-300 mb-2">Username</label>
                    <input
                      type="text"
                      className="block w-full px-4 py-3 border border-brand-200 dark:border-brand-800 bg-white dark:bg-brand-900 text-brand-900 dark:text-white rounded-xl focus:ring-brand-900 dark:focus:ring-brand-500 focus:border-brand-900 dark:focus:border-brand-500 transition-colors"
                      value={formData.username}
                      onChange={(e) => setFormData({...formData, username: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-brand-700 dark:text-brand-300 mb-2">Full name</label>
                    <input
                      type="text"
                      className="block w-full px-4 py-3 border border-brand-200 dark:border-brand-800 bg-white dark:bg-brand-900 text-brand-900 dark:text-white rounded-xl focus:ring-brand-900 dark:focus:ring-brand-500 focus:border-brand-900 dark:focus:border-brand-500 transition-colors"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                </div>

                {/* Phone and DOB */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-brand-700 dark:text-brand-300 mb-2">Phone</label>
                    <input
                      type="tel"
                      className="block w-full px-4 py-3 border border-brand-200 dark:border-brand-800 bg-white dark:bg-brand-900 text-brand-900 dark:text-white rounded-xl focus:ring-brand-900 dark:focus:ring-brand-500 focus:border-brand-900 dark:focus:border-brand-500 transition-colors"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-brand-700 dark:text-brand-300 mb-2">Date of birth</label>
                    <input
                      type="date"
                      className="block w-full px-4 py-3 border border-brand-200 dark:border-brand-800 bg-white dark:bg-brand-900 text-brand-900 dark:text-white rounded-xl focus:ring-brand-900 dark:focus:ring-brand-500 focus:border-brand-900 dark:focus:border-brand-500 transition-colors"
                      value={formData.dob ? formData.dob.split('T')[0] : ''}
                      onChange={(e) => setFormData({...formData, dob: e.target.value})}
                    />
                  </div>
                </div>

                {/* Gender */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative">
                    <label className="block text-sm font-bold text-brand-700 dark:text-brand-300 mb-2">Gender</label>
                    <select
                      className="block w-full px-4 py-3 border border-brand-200 dark:border-brand-800 bg-white dark:bg-brand-900 text-brand-900 dark:text-white rounded-xl focus:ring-brand-900 dark:focus:ring-brand-500 focus:border-brand-900 dark:focus:border-brand-500 transition-colors appearance-none"
                      value={formData.gender}
                      onChange={(e) => setFormData({...formData, gender: e.target.value})}
                    >
                      <option value="">Select</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                      <option value="Prefer not to say">Prefer not to say</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 top-7 flex items-center px-4 text-brand-500">
                      <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    type="submit"
                    className="bg-brand-900 dark:bg-white text-white dark:text-brand-950 font-bold py-3 px-6 rounded-xl hover:bg-brand-800 dark:hover:bg-brand-200 transition-colors"
                  >
                    Save changes
                  </button>
                </div>
              </form>
            </div>

            {/* Delete Account */}
            <div className="mt-8 bg-red-50 dark:bg-red-900/10 rounded-2xl border border-red-200 dark:border-red-900/30 p-6 md:p-8">
              <h3 className="font-bold text-xl text-red-800 dark:text-red-400 mb-2 flex items-center">
                Delete Account
              </h3>
              <p className="text-sm text-red-600 dark:text-red-300 mb-6">
                Once you delete your account, there is no going back. All of your verifications and community posts will be permanently deleted. Please be certain.
              </p>
              <button 
                onClick={handleDeleteAccount}
                className="bg-red-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-red-700 transition-colors"
              >
                Delete Account
              </button>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
