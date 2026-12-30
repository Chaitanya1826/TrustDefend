import { Link, useLocation } from 'react-router-dom';
import { ShieldAlert, Home, ShieldCheck } from 'lucide-react';

export default function NotFound() {
  const location = useLocation();

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 py-16 text-center animate-fade-in-up">
      <div className="w-16 h-16 rounded-2xl bg-brand-100 dark:bg-brand-900 border border-brand-200 dark:border-brand-800 flex items-center justify-center mb-6">
        <ShieldAlert className="w-8 h-8 text-brand-900 dark:text-white" />
      </div>

      <p className="text-sm font-semibold text-brand-500 dark:text-brand-400 tracking-widest">ERROR 404</p>
      <h1 className="mt-2 text-3xl sm:text-4xl font-bold text-brand-900 dark:text-white tracking-tight">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-brand-500 dark:text-brand-400">
        The page <span className="font-mono text-brand-900 dark:text-white break-all">{location.pathname}</span> does not exist.
        If someone sent you this link, be careful: scammers often share fake links that look like real websites.
      </p>

      <div className="mt-8 flex flex-col sm:flex-row gap-3">
        <Link
          to="/"
          className="flex items-center justify-center px-6 py-3 bg-brand-900 dark:bg-white text-white dark:text-brand-900 font-bold rounded-xl hover:bg-brand-800 dark:hover:bg-brand-100 transition-colors shadow-sm"
        >
          <Home className="w-4 h-4 mr-2" />
          Go to Home
        </Link>
        <Link
          to="/verify"
          className="flex items-center justify-center px-6 py-3 bg-white dark:bg-brand-900 text-brand-900 dark:text-white font-bold rounded-xl border border-brand-200 dark:border-brand-800 hover:bg-brand-50 dark:hover:bg-brand-800 transition-colors"
        >
          <ShieldCheck className="w-4 h-4 mr-2" />
          Verify a Job
        </Link>
      </div>
    </div>
  );
}
