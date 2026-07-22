import { Link, useLocation } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  
  return (
    <nav className="fixed w-full z-50 top-0 transition-all duration-300 glass-panel border-b border-brand-200/50 dark:border-brand-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="bg-brand-900 dark:bg-brand-100 p-2.5 rounded-xl group-hover:rotate-12 transition-transform duration-300 shadow-lg shadow-slate-900/20 dark:shadow-none">
              <ShieldCheck className="h-6 w-6 text-white dark:text-brand-900" />
            </div>
            <span className="font-extrabold text-2xl tracking-tight text-brand-900 dark:text-white">TrustDefend</span>
          </Link>
          <div className="flex items-center space-x-6">
            <Link to="/login" className="text-brand-500 dark:text-brand-300 hover:text-brand-900 dark:hover:text-white font-semibold transition-colors duration-200">
              Log in
            </Link>
            <Link to="/signup" className="relative inline-flex items-center justify-center px-6 py-2.5 overflow-hidden font-semibold text-white dark:text-brand-900 transition-all duration-300 bg-brand-900 dark:bg-white rounded-full hover:bg-brand-800 dark:hover:bg-brand-100 hover:shadow-lg hover:shadow-slate-900/30 dark:hover:shadow-white/20 hover:-translate-y-0.5">
              <span className="relative">Get Started</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
