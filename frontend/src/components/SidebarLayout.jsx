import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, ShieldCheck, History, Globe, Settings, LogOut, Bell, MessageSquare, Activity, Lock, ChevronDown, User, AlertTriangle, Users, Menu } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import ThemeToggle from './ThemeToggle';
import GlobalAlertBanner from './GlobalAlertBanner';
import api from '../api/axios';

export default function SidebarLayout({ children }) {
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
  }, [navigate, location.pathname]); // Refetch when route changes to keep badge updated

  useEffect(() => {
    // Close dropdown when clicking outside
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const fetchUnreadNotifications = async () => {
    try {
      const res = await api.get('/notifications');
      const count = res.data.filter(n => !n.isRead).length;
      setUnreadCount(count);
    } catch (err) {
      console.error('Error fetching notifications:', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Verify Opportunity', path: '/verify', icon: ShieldCheck },
    { name: 'Verification History', path: '/history', icon: History },
    { name: 'Community', path: '/community', icon: Users },
    { name: 'Notifications', path: '/notifications', icon: Bell },
    { name: 'Feedback', path: '/feedback', icon: MessageSquare },
    { name: 'Security', path: '/security', icon: Lock },
  ];

  // Map current path to title
  const currentNav = navItems.find(item => item.path === location.pathname);
  const pageTitle = currentNav ? currentNav.name : (location.pathname.startsWith('/report/') ? 'Report Details' : 'Dashboard');

  if (!userInfo) return null;

  return (
    <div className="flex h-screen bg-brand-50 dark:bg-brand-950 transition-colors duration-200">
      {/* Sidebar */}
      <aside className={`bg-white dark:bg-brand-900 border-r border-brand-200 dark:border-brand-800 flex flex-col transition-all duration-300 z-20 ${isSidebarOpen ? 'w-64' : 'w-0 overflow-hidden border-none'}`}>
        <div className="w-64">
          <Link to="/" className="p-6 flex items-center space-x-3 hover:opacity-80 transition-opacity cursor-pointer">
            <div className="w-8 h-8 bg-brand-900 dark:bg-brand-100 rounded-lg flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white dark:text-brand-900" />
            </div>
            <span className="font-bold text-xl tracking-tight text-brand-900 dark:text-white">TrustDefend</span>
          </Link>

          <nav className="flex-1 px-4 py-2 space-y-1 overflow-y-auto">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all ${
                    isActive
                      ? 'bg-brand-100 dark:bg-brand-800 text-brand-900 dark:text-white'
                      : 'text-brand-500 dark:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-800/50 hover:text-brand-700 dark:hover:text-brand-200'
                  }`}
                >
                  <Icon className={`w-5 h-5 mr-3 ${isActive ? 'text-brand-600 dark:text-brand-300' : 'text-brand-400 dark:text-brand-500'}`} />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden bg-brand-50 dark:bg-brand-950 relative">
        <GlobalAlertBanner />
        <header className="flex justify-between items-center px-8 py-4 border-b border-brand-200 dark:border-brand-800 bg-white dark:bg-brand-900 z-10 transition-colors duration-200">
          <div className="flex items-center gap-3">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 rounded-lg hover:bg-brand-100 dark:hover:bg-brand-800 text-brand-600 dark:text-brand-300">
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-2xl font-bold text-brand-900 dark:text-white">{pageTitle}</h1>
          </div>

          {/* Center Space filler since search is removed */}
          <div className="flex-1"></div>

          {/* Right: Actions & Profile */}
          <div className="flex items-center space-x-3 sm:space-x-5">
            {/* Notification Bell */}
            <Link 
              to="/notifications" 
              className="relative p-2 text-brand-500 dark:text-brand-400 hover:bg-brand-50 dark:hover:bg-brand-800 rounded-full transition-colors"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 border-2 border-white dark:border-brand-900 rounded-full"></span>
              )}
            </Link>

            <ThemeToggle />
            
            <div className="w-px h-6 bg-brand-200 dark:bg-brand-800 hidden sm:block"></div>
            
            {/* User Profile Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center space-x-2 p-1.5 pr-3 hover:bg-brand-50 dark:hover:bg-brand-800 rounded-full transition-colors focus:outline-none"
              >
                <div className="w-8 h-8 rounded-full bg-brand-100 dark:bg-brand-800 text-brand-600 dark:text-brand-300 flex items-center justify-center text-sm font-bold border border-brand-200 dark:border-brand-700 flex-shrink-0 overflow-hidden">
                  {userInfo.profilePicture ? (
                    <img src={userInfo.profilePicture} alt="Profile" className="w-full h-full object-cover" />
                  ) : (
                    userInfo.name.charAt(0)
                  )}
                </div>
                <div className="hidden sm:flex flex-col text-left mr-1">
                  <span className="text-sm font-bold text-brand-900 dark:text-white leading-tight max-w-[120px] truncate">{userInfo.name}</span>
                </div>
                <ChevronDown className="w-4 h-4 text-brand-400 hidden sm:block" />
              </button>

              {/* Dropdown Menu */}
              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-brand-900 rounded-xl shadow-xl border border-brand-100 dark:border-brand-800 overflow-hidden animate-fade-in-up z-50">
                  <div className="px-4 py-3 border-b border-brand-100 dark:border-brand-800 bg-brand-50 dark:bg-brand-950/50">
                    <p className="text-sm font-bold text-brand-900 dark:text-white truncate">{userInfo.name}</p>
                    <p className="text-xs font-medium text-brand-500 dark:text-brand-400 truncate">{userInfo.email}</p>
                  </div>
                  
                  {(userInfo.role === 'Admin' || userInfo.role === 'Super Admin') && (
                    <div className="p-2 border-b border-brand-100 dark:border-brand-800">
                      <Link 
                        to="/admin/dashboard"
                        onClick={() => setIsDropdownOpen(false)}
                        className="flex items-center px-3 py-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                      >
                        <ShieldCheck className="w-4 h-4 mr-3" />
                        Admin Panel
                      </Link>
                    </div>
                  )}

                  {userInfo.role === 'Super Admin' && (
                    <div className="p-2 border-b border-brand-100 dark:border-brand-800">
                      <Link 
                        to="/super-admin"
                        onClick={() => setIsDropdownOpen(false)}
                        className="flex items-center px-3 py-2 text-sm font-medium text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-lg transition-colors"
                      >
                        <ShieldCheck className="w-4 h-4 mr-3" />
                        Super Admin Hub
                      </Link>
                    </div>
                  )}

                  <div className="p-2">
                    <Link 
                      to="/settings"
                      onClick={() => setIsDropdownOpen(false)}
                      className="flex items-center px-3 py-2 text-sm font-medium text-brand-700 dark:text-brand-300 hover:bg-brand-50 dark:hover:bg-brand-800 rounded-lg transition-colors"
                    >
                      <User className="w-4 h-4 mr-3 text-brand-400" />
                      My Profile
                    </Link>
                  </div>
                  <div className="p-2 border-t border-brand-100 dark:border-brand-800">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center px-3 py-2 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                    >
                      <LogOut className="w-4 h-4 mr-3" />
                      Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </header>

        <div className="flex-1 overflow-y-auto">
          <div className="max-w-6xl mx-auto p-8 pb-24">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
