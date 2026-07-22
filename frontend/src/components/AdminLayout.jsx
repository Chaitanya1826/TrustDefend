import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, MessageSquare, ShieldCheck, LogOut, ChevronDown, ShieldAlert, Menu, Bell } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import ThemeToggle from './ThemeToggle';
import GlobalAlertBanner from './GlobalAlertBanner';
import api from '../api/axios';

export default function AdminLayout({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [userInfo, setUserInfo] = useState(null);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const user = localStorage.getItem('userInfo');
    if (!user) {
      navigate('/login');
    } else {
      setUserInfo(JSON.parse(user));
      fetchUnreadNotifications();
    }
  }, [navigate, location.pathname]);

  const fetchUnreadNotifications = async () => {
    try {
      const res = await api.get('/notifications?type=admin');
      const count = res.data.filter(n => !n.isRead).length;
      setUnreadCount(count);
    } catch (err) {
      console.error('Error fetching notifications:', err);
    }
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
  };

  const navItems = [
    { name: 'Admin Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Manage Users', path: '/admin/users', icon: Users },
    { name: 'Feedback & Logs', path: '/admin/feedback', icon: MessageSquare },
    { name: 'Notifications', path: '/admin/notifications', icon: Bell },
  ];

  if (userInfo?.role === 'Super Admin') {
    navItems.push({ name: 'Super Admin Hub', path: '/super-admin', icon: ShieldCheck });
  }

  const currentNav = navItems.find(item => item.path === location.pathname);
  const pageTitle = currentNav ? currentNav.name : 'Admin Panel';

  if (!userInfo) return null;

  return (
    <div className="flex h-screen bg-brand-50 dark:bg-brand-950 transition-colors duration-200">
      {/* Sidebar */}
      <aside className={`bg-slate-900 border-r border-slate-800 flex flex-col transition-all duration-300 z-20 text-white ${isSidebarOpen ? 'w-64' : 'w-0 overflow-hidden border-none'}`}>
        <div className="w-64 h-full flex flex-col">
          <Link to="/" className="p-6 flex items-center space-x-3 hover:opacity-80 transition-opacity cursor-pointer">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-white">Admin Panel</span>
          </Link>

          <div className="px-6 py-2 mb-4">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Management</p>
          </div>

          <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className={`w-5 h-5 mr-3 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          <div className="p-4 mt-auto border-t border-slate-800">
            <Link to="/dashboard" className="flex items-center px-4 py-3 text-sm font-medium rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition-all">
              Exit Admin
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden bg-brand-50 dark:bg-brand-950 relative">
        <GlobalAlertBanner />
        <header className="flex justify-between items-center px-8 py-4 border-b border-brand-200 dark:border-brand-800 bg-white dark:bg-brand-900 z-10 transition-colors duration-200">
          <div className="flex items-center gap-3">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 rounded-lg hover:bg-brand-100 dark:hover:bg-brand-800 text-brand-600 dark:text-brand-300">
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-2xl font-bold text-brand-900 dark:text-white">{pageTitle}</h1>
          </div>
          <div className="flex-1"></div>
          <div className="flex items-center space-x-3 sm:space-x-5">
            <Link 
              to="/admin/notifications" 
              className="relative p-2 text-brand-500 dark:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-800 rounded-full transition-colors"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 border-2 border-white dark:border-brand-900 rounded-full"></span>
              )}
            </Link>
            
            <ThemeToggle />
            <div className="w-px h-6 bg-brand-200 dark:bg-brand-800 hidden sm:block"></div>
            <div className="relative" ref={dropdownRef}>
              <button 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center space-x-2 p-1.5 pr-3 hover:bg-brand-50 dark:hover:bg-brand-800 rounded-full transition-colors focus:outline-none"
              >
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-bold border border-blue-200 flex-shrink-0 overflow-hidden">
                  {userInfo.profilePicture ? (
                    <img src={userInfo.profilePicture} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    userInfo.name.charAt(0)
                  )}
                </div>
                <div className="hidden sm:flex flex-col text-left mr-1">
                  <span className="text-sm font-bold text-brand-900 dark:text-white leading-tight max-w-[120px] truncate">{userInfo.name}</span>
                  <span className="text-[10px] font-bold text-blue-500 uppercase tracking-wide">{userInfo.role}</span>
                </div>
                <ChevronDown className="w-4 h-4 text-brand-400 hidden sm:block" />
              </button>
              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-brand-900 rounded-xl shadow-lg shadow-brand-500/10 border border-brand-100 dark:border-brand-800 py-1 z-50 animate-fade-in-up">
                  <button onClick={handleLogout} className="flex items-center w-full px-4 py-2.5 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
                    <LogOut className="w-4 h-4 mr-3" />
                    Sign out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 sm:p-8">
          <div className="max-w-7xl mx-auto w-full">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
