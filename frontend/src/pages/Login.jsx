import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ThemeToggle from '../components/ThemeToggle';
import { Eye, EyeOff, ShieldAlert } from 'lucide-react';
import api from '../api/axios';
import { GoogleLogin } from '@react-oauth/google';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  // 2FA State
  const [requires2FA, setRequires2FA] = useState(false);
  const [twoFaCode, setTwoFaCode] = useState('');
  const [userId, setUserId] = useState(null);
  
  // Maintenance State
  const [maintenanceMsg, setMaintenanceMsg] = useState('');

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('maintenance') === 'true') {
      const msg = urlParams.get('msg');
      setMaintenanceMsg(msg || 'The system is currently under maintenance. Please try again later.');
    }
  }, []);
  
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await api.post('/auth/login', { email, password });
      
      if (response.data.requires2FA) {
        setRequires2FA(true);
        setUserId(response.data.userId);
      } else {
        localStorage.setItem('userInfo', JSON.stringify(response.data));
        
        const role = response.data.role;
        if (role === 'Super Admin') {
          navigate('/super-admin');
        } else if (role === 'Admin') {
          navigate('/admin/dashboard');
        } else {
          navigate('/dashboard');
        }
      }
    } catch (err) {
      if (err.response?.data?.requiresVerification) {
        navigate('/signup', { state: { requiresVerification: true, email: err.response.data.email } });
      } else {
        setError(err.response?.data?.message || 'Invalid email or password');
      }
    } finally {
      setLoading(false);
    }
  };

  const handle2FASubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await api.post('/auth/login/2fa', { userId, token: twoFaCode });
      localStorage.setItem('userInfo', JSON.stringify(response.data));
      
      const role = response.data.role;
      if (role === 'Super Admin') {
        navigate('/super-admin');
      } else if (role === 'Admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid 2FA code');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      setLoading(true);
      setError('');
      if (!credentialResponse?.credential) {
        throw new Error('No identity token received from Google. Please try again.');
      }
      const response = await api.post('/auth/google', { credential: credentialResponse.credential });
      localStorage.setItem('userInfo', JSON.stringify(response.data));
      navigate('/dashboard');
    } catch (err) {
      console.error('Google Sign-In Error:', err);
      const errorMsg = err.response?.data?.message || (err.message === 'Network Error' ? 'Cannot connect to authentication server. Please ensure the backend is running.' : err.message) || 'Google authentication failed. Please try again.';
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleError = (error) => {
    console.error('Google OAuth Popup Error:', error);
    setError('Google Sign-In was unsuccessful. Please check your browser popup blocker and try again.');
  };

  return (
    <div className="min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-brand-50 dark:bg-brand-950 px-4 relative transition-colors duration-200">
      
      <div className="absolute top-6 right-6 z-50">
        <ThemeToggle />
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md bg-white dark:bg-brand-900 rounded-2xl shadow-sm border border-brand-200 dark:border-brand-800 p-8 sm:p-10 z-10 relative transition-colors duration-200">
        
        <div className="animate-fade-in-up">
          <h2 className="text-2xl font-bold text-brand-900 dark:text-white tracking-tight">
            Welcome back
          </h2>
          <p className="mt-2 text-sm text-brand-500 dark:text-brand-400">
            Sign in to continue to your dashboard.
          </p>
        </div>

        {maintenanceMsg && (
          <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 rounded-r-lg flex items-start animate-fade-in-up">
            <ShieldAlert className="w-5 h-5 text-yellow-600 dark:text-yellow-500 mt-0.5 mr-3 flex-shrink-0" />
            <p className="text-sm text-yellow-800 dark:text-yellow-200 font-medium">{maintenanceMsg}</p>
          </div>
        )}

        {error && (
          <div className="mt-4 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 p-3 rounded-lg text-sm font-semibold border border-red-100 dark:border-red-900/50 animate-fade-in-up">
            {error}
          </div>
        )}

        {requires2FA ? (
          <form className="mt-6 space-y-5 animate-fade-in-up" onSubmit={handle2FASubmit}>
            <div>
              <label htmlFor="twoFaCode" className="block text-sm font-medium text-brand-900 dark:text-white mb-1.5 text-center">
                Enter your Authenticator Code
              </label>
              <input
                id="twoFaCode"
                name="twoFaCode"
                type="text"
                required
                maxLength="6"
                className="block w-full px-3 py-2.5 bg-white dark:bg-brand-950 border border-brand-200 dark:border-brand-700 text-brand-900 dark:text-white placeholder-brand-400 dark:placeholder-brand-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 sm:text-sm transition-all duration-200 text-center tracking-[0.5em] text-2xl"
                placeholder="000000"
                value={twoFaCode}
                onChange={(e) => setTwoFaCode(e.target.value.replace(/\D/g, ''))}
              />
            </div>
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading || twoFaCode.length !== 6}
                className="w-full flex justify-center items-center py-2.5 px-4 text-sm font-semibold rounded-lg text-white dark:text-brand-950 bg-brand-900 dark:bg-white hover:bg-brand-800 dark:hover:bg-brand-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-900 dark:focus:ring-white transition-all duration-200 shadow-sm disabled:opacity-70"
              >
                {loading ? 'Verifying...' : 'Verify Code'}
              </button>
            </div>
            <div className="text-center mt-4">
              <button 
                type="button" 
                onClick={() => setRequires2FA(false)} 
                className="text-sm font-semibold text-brand-500 hover:text-brand-700 dark:hover:text-brand-300"
              >
                Use another account
              </button>
            </div>
          </form>
        ) : (
          <>
            <div className="mt-8 animate-fade-in-up" style={{ animationDelay: '0.05s' }}>
              <div className="flex justify-center w-full [&>div]:w-full [&>div>div]:w-full">
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={handleGoogleError}
                  text="continue_with"
                  shape="rectangular"
                  size="large"
                  width="100%"
                />
              </div>
            </div>

            <div className="mt-6 flex items-center animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <div className="flex-1 border-t border-brand-200 dark:border-brand-800"></div>
              <div className="mx-4 text-sm text-brand-500 dark:text-brand-400">or</div>
              <div className="flex-1 border-t border-brand-200 dark:border-brand-800"></div>
            </div>

            <form className="mt-6 space-y-5 animate-fade-in-up" style={{ animationDelay: '0.15s' }} onSubmit={handleLogin}>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-brand-900 dark:text-white mb-1.5">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="block w-full px-3 py-2.5 bg-white dark:bg-brand-950 border border-brand-200 dark:border-brand-700 text-brand-900 dark:text-white placeholder-brand-400 dark:placeholder-brand-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 sm:text-sm transition-all duration-200"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label htmlFor="password" className="block text-sm font-medium text-brand-900 dark:text-white">
                    Password
                  </label>
                  <Link to="/forgot-password" className="text-sm font-semibold text-brand-600 dark:text-brand-400 hover:underline transition-colors">
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    className="block w-full px-3 py-2.5 bg-white dark:bg-brand-950 border border-brand-200 dark:border-brand-700 text-brand-900 dark:text-white placeholder-brand-400 dark:placeholder-brand-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 sm:text-sm transition-all duration-200 pr-10"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-brand-400 hover:text-brand-600 dark:hover:text-brand-300 transition-colors"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex justify-center items-center py-2.5 px-4 text-sm font-semibold rounded-lg text-white dark:text-brand-950 bg-brand-900 dark:bg-white hover:bg-brand-800 dark:hover:bg-brand-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-900 dark:focus:ring-white transition-all duration-200 shadow-sm disabled:opacity-70"
                >
                  {loading ? 'Signing in...' : 'Sign in'}
                </button>
              </div>
            </form>

            <p className="mt-8 text-center text-sm text-brand-600 dark:text-brand-400 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Don't have an account?{' '}
              <Link to="/signup" className="font-semibold text-brand-900 dark:text-white hover:underline transition-colors">
                Sign up
              </Link>
            </p>
          </>
        )}

      </div>
    </div>
  );
}
