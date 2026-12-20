import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import ThemeToggle from '../components/ThemeToggle';
import { Eye, EyeOff, Check, X } from 'lucide-react';
import api from '../api/axios';
import { GoogleLogin } from '@react-oauth/google';

// Live password rules shown under the password field (mirror the submit-time validation)
const PASSWORD_RULES = [
  { label: 'At least 8 characters', test: (p) => p.length >= 8 },
  { label: 'One uppercase letter', test: (p) => /[A-Z]/.test(p) },
  { label: 'One lowercase letter', test: (p) => /[a-z]/.test(p) },
  { label: 'One number', test: (p) => /\d/.test(p) },
  { label: 'One special character (@$!%*?&)', test: (p) => /[@$!%*?&]/.test(p) },
];

export default function Signup() {
  const location = useLocation();
  const [step, setStep] = useState(location.state?.requiresVerification ? 'otp' : 'form');
  const [formData, setFormData] = useState({ 
    name: '', 
    username: '', 
    email: location.state?.email || '', 
    password: '' 
  });
  const [otp, setOtp] = useState('');
  const [error, setError] = useState(location.state?.requiresVerification ? 'Please verify your email to log in.' : '');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  // Clear state when unmounting
  useEffect(() => {
    // This allows normal navigation away and back without getting stuck in the state
    window.history.replaceState({}, document.title)
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    
    // Password validation: min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special character
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordRegex.test(formData.password)) {
      setError('Password must be at least 8 characters long and include an uppercase letter, a lowercase letter, a number, and a special character.');
      return;
    }

    setLoading(true);
    try {
      const response = await api.post('/auth/register', formData);
      setSuccessMsg(response.data.message);
      setStep('otp'); // Switch to OTP verification step
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await api.post('/auth/verify-otp', { email: formData.email, otp });
      localStorage.setItem('userInfo', JSON.stringify(response.data));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setError('');
    setSuccessMsg('');
    setLoading(true);
    try {
      const response = await api.post('/auth/resend-otp', { email: formData.email });
      setSuccessMsg(response.data.message);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to resend OTP');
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
      console.error('Google Sign-Up Error:', err);
      const errorMsg = err.response?.data?.message || (err.message === 'Network Error' ? 'Cannot connect to authentication server. Please ensure the backend is running.' : err.message) || 'Google registration failed. Please try again.';
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleError = (error) => {
    console.error('Google OAuth Popup Error:', error);
    setError('Google Sign-Up was unsuccessful. Please check your browser popup blocker and try again.');
  };

  return (
    <div className="min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-brand-50 dark:bg-brand-950 px-4 relative transition-colors duration-200">
      
      <div className="absolute top-6 right-6 z-50">
        <ThemeToggle />
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md bg-white dark:bg-brand-900 rounded-2xl shadow-sm border border-brand-200 dark:border-brand-800 p-8 sm:p-10 z-10 relative transition-colors duration-200">
        
        <div className="animate-fade-in-up">
          <h2 className="text-2xl font-bold text-brand-900 dark:text-white tracking-tight">
            Create an account
          </h2>
          <p className="mt-2 text-sm text-brand-500 dark:text-brand-400">
            Sign up to get started with TrustDefend.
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

        {step === 'form' ? (
          <>
            <div className="mt-8 animate-fade-in-up" style={{ animationDelay: '0.05s' }}>
              <div className="flex justify-center w-full [&>div]:w-full [&>div>div]:w-full">
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={handleGoogleError}
                  text="signup_with"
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

            <form className="mt-6 space-y-5 animate-fade-in-up" style={{ animationDelay: '0.15s' }} onSubmit={handleSignup}>
              {[
                { id: 'name', label: 'Full Name', type: 'text', placeholder: 'John Doe' },
                { id: 'username', label: 'Username', type: 'text', placeholder: 'johndoe123' },
                { id: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com' },
                { id: 'password', label: 'Password', type: showPassword ? 'text' : 'password', placeholder: '••••••••' }
              ].map((field) => (
                <div key={field.id} className="relative">
                  <label htmlFor={field.id} className="block text-sm font-medium text-brand-900 dark:text-white mb-1.5">
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    name={field.id}
                    type={field.type}
                    required
                    className={`block w-full px-3 py-2.5 bg-white dark:bg-brand-950 border border-brand-200 dark:border-brand-700 text-brand-900 dark:text-white placeholder-brand-400 dark:placeholder-brand-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 sm:text-sm transition-all duration-200 ${field.id === 'password' ? 'pr-10' : ''}`}
                    placeholder={field.placeholder}
                    value={formData[field.id]}
                    onChange={handleChange}
                  />
                  {field.id === 'password' && (
                    <button
                      type="button"
                      className="absolute inset-y-0 right-0 top-[28px] pr-3 flex items-center text-brand-400 hover:text-brand-600 dark:hover:text-brand-300 transition-colors"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  )}
                </div>
              ))}

              {formData.password && (
                <ul className="-mt-3 space-y-1" aria-live="polite">
                  {PASSWORD_RULES.map((rule) => {
                    const passed = rule.test(formData.password);
                    return (
                      <li
                        key={rule.label}
                        className={`flex items-center gap-1.5 text-xs transition-colors duration-200 ${passed ? 'text-green-600 dark:text-green-400' : 'text-brand-500 dark:text-brand-400'}`}
                      >
                        {passed ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />}
                        {rule.label}
                      </li>
                    );
                  })}
                </ul>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex justify-center items-center py-2.5 px-4 text-sm font-semibold rounded-lg text-white dark:text-brand-950 bg-brand-900 dark:bg-white hover:bg-brand-800 dark:hover:bg-brand-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-900 dark:focus:ring-white transition-all duration-200 shadow-sm disabled:opacity-70"
                >
                  {loading ? 'Setting up account...' : 'Create Account'}
                </button>
              </div>
            </form>

            <p className="mt-8 text-center text-sm text-brand-600 dark:text-brand-400 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Already have an account?{' '}
              <Link to="/login" className="font-semibold text-brand-900 dark:text-white hover:underline transition-colors">
                Sign in
              </Link>
            </p>
          </>
        ) : (
          <div className="mt-8 animate-fade-in-up">
            <form onSubmit={handleVerifyOtp} className="space-y-5">
              <div>
                <label htmlFor="otp" className="block text-sm font-medium text-brand-900 dark:text-white mb-1.5">
                  6-Digit Verification Code
                </label>
                <input
                  id="otp"
                  name="otp"
                  type="text"
                  required
                  maxLength="6"
                  className="block w-full px-3 py-2.5 text-center tracking-widest text-xl font-bold bg-white dark:bg-brand-950 border border-brand-200 dark:border-brand-700 text-brand-900 dark:text-white placeholder-brand-400 dark:placeholder-brand-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 transition-all duration-200"
                  placeholder="------"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading || otp.length !== 6}
                  className="w-full flex justify-center items-center py-2.5 px-4 text-sm font-semibold rounded-lg text-white dark:text-brand-950 bg-brand-900 dark:bg-white hover:bg-brand-800 dark:hover:bg-brand-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-900 dark:focus:ring-white transition-all duration-200 shadow-sm disabled:opacity-70"
                >
                  {loading ? 'Verifying...' : 'Verify Email'}
                </button>
              </div>
            </form>
            
            <p className="mt-6 text-center text-sm text-brand-600 dark:text-brand-400">
              Didn't receive the code?{' '}
              <button 
                type="button"
                onClick={handleResendOtp}
                disabled={loading}
                className="font-semibold text-brand-900 dark:text-white hover:underline transition-colors disabled:opacity-50"
              >
                Resend
              </button>
            </p>
            <p className="mt-2 text-center text-xs text-brand-500 dark:text-brand-400">
              (Please make sure to check your Spam or Junk folder)
            </p>
          </div>
        )}

      </div>
    </div>
  );
}
