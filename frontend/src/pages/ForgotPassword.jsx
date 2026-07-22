import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ThemeToggle from '../components/ThemeToggle';
import { Eye, EyeOff } from 'lucide-react';
import api from '../api/axios';

export default function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const navigate = useNavigate();

  const handleRequestOtp = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setLoading(true);

    try {
      const response = await api.post('/auth/forgot-password', { email });
      setSuccessMsg(response.data.message);
      setStep(2);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send reset code');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setLoading(true);

    try {
      const response = await api.post('/auth/reset-password', { email, otp, newPassword });
      setSuccessMsg(response.data.message);
      setTimeout(() => navigate('/login'), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to reset password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-brand-50 dark:bg-brand-950 px-4 relative transition-colors duration-200">
      
      <div className="absolute top-6 right-6 z-50">
        <ThemeToggle />
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md bg-white dark:bg-brand-900 rounded-2xl shadow-sm border border-brand-200 dark:border-brand-800 p-8 sm:p-10 z-10 relative transition-colors duration-200">
        
        <div className="animate-fade-in-up">
          <h2 className="text-2xl font-bold text-brand-900 dark:text-white tracking-tight">
            Reset Password
          </h2>
          <p className="mt-2 text-sm text-brand-500 dark:text-brand-400">
            {step === 1 ? "Enter your email to receive a reset code." : "Enter the code and your new password."}
          </p>
        </div>

        {error && (
          <div className="mt-4 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 p-3 rounded-lg text-sm font-semibold border border-red-100 dark:border-red-900/50 animate-fade-in-up">
            {error}
          </div>
        )}

        {successMsg && (
          <div className="mt-4 bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 p-3 rounded-lg text-sm font-semibold border border-green-100 dark:border-green-900/50 animate-fade-in-up">
            {successMsg}
          </div>
        )}

        {step === 1 ? (
          <form className="mt-8 space-y-5 animate-fade-in-up" onSubmit={handleRequestOtp}>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-brand-900 dark:text-white mb-1.5">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                className="block w-full px-3 py-2.5 bg-white dark:bg-brand-950 border border-brand-200 dark:border-brand-700 text-brand-900 dark:text-white placeholder-brand-400 dark:placeholder-brand-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 sm:text-sm transition-all duration-200"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center items-center py-2.5 px-4 text-sm font-semibold rounded-lg text-white dark:text-brand-950 bg-brand-900 dark:bg-white hover:bg-brand-800 dark:hover:bg-brand-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-900 dark:focus:ring-white transition-all duration-200 shadow-sm disabled:opacity-70"
              >
                {loading ? 'Sending...' : 'Send Reset Code'}
              </button>
            </div>
          </form>
        ) : (
          <form className="mt-8 space-y-5 animate-fade-in-up" onSubmit={handleResetPassword}>
            <div>
              <label htmlFor="otp" className="block text-sm font-medium text-brand-900 dark:text-white mb-1.5">
                6-Digit Verification Code
              </label>
              <input
                id="otp"
                type="text"
                required
                maxLength="6"
                className="block w-full px-3 py-2.5 text-center tracking-widest text-xl font-bold bg-white dark:bg-brand-950 border border-brand-200 dark:border-brand-700 text-brand-900 dark:text-white placeholder-brand-400 dark:placeholder-brand-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all duration-200"
                placeholder="------"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="newPassword" className="block text-sm font-medium text-brand-900 dark:text-white mb-1.5">
                New Password
              </label>
              <div className="relative">
                <input
                  id="newPassword"
                  type={showPassword ? 'text' : 'password'}
                  required
                  className="block w-full px-3 py-2.5 bg-white dark:bg-brand-950 border border-brand-200 dark:border-brand-700 text-brand-900 dark:text-white placeholder-brand-400 dark:placeholder-brand-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 sm:text-sm transition-all duration-200 pr-10"
                  placeholder="••••••••"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-brand-400 hover:text-brand-600 dark:hover:text-brand-300 transition-colors"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              <p className="mt-1 text-xs text-brand-500">Must be 8+ chars with uppercase, lowercase, number & special char.</p>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading || otp.length !== 6 || !newPassword}
                className="w-full flex justify-center items-center py-2.5 px-4 text-sm font-semibold rounded-lg text-white dark:text-brand-950 bg-brand-900 dark:bg-white hover:bg-brand-800 dark:hover:bg-brand-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-900 dark:focus:ring-white transition-all duration-200 shadow-sm disabled:opacity-70"
              >
                {loading ? 'Resetting...' : 'Reset Password'}
              </button>
            </div>
          </form>
        )}

        <p className="mt-8 text-center text-sm text-brand-600 dark:text-brand-400">
          Remember your password?{' '}
          <Link to="/login" className="font-semibold text-brand-900 dark:text-white hover:underline transition-colors">
            Back to login
          </Link>
        </p>

      </div>
    </div>
  );
}
