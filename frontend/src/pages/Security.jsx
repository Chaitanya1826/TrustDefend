import { useState, useEffect } from 'react';
import { Lock, Shield, Laptop, LogOut, Key, CheckCircle, AlertTriangle, Eye, EyeOff, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function Security() {
  const navigate = useNavigate();
  const [userInfo, setUserInfo] = useState(JSON.parse(localStorage.getItem('userInfo')));
  
  // Password State
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [passMsg, setPassMsg] = useState({ text: '', type: '' });
  const [isUpdatingPass, setIsUpdatingPass] = useState(false);
  
  // Password Visibility State
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // 2FA State
  const [is2FAEnabled, setIs2FAEnabled] = useState(userInfo?.is2FAEnabled || false);
  const [twoFaMsg, setTwoFaMsg] = useState('');
  const [show2FAModal, setShow2FAModal] = useState(false);
  const [qrCodeData, setQrCodeData] = useState({ secret: '', qrCode: '' });
  const [verifyCode, setVerifyCode] = useState('');
  const [twoFaError, setTwoFaError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  // Devices State
  const [devices, setDevices] = useState(userInfo?.devices || []);
  const [deviceMsg, setDeviceMsg] = useState('');

  useEffect(() => {
    if (!userInfo) {
      navigate('/login');
    }
  }, [navigate, userInfo]);

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    if (passwords.newPassword !== passwords.confirmPassword) {
      setPassMsg({ text: 'New passwords do not match', type: 'error' });
      return;
    }
    if (passwords.newPassword.length < 6) {
      setPassMsg({ text: 'Password must be at least 6 characters', type: 'error' });
      return;
    }

    setIsUpdatingPass(true);
    setPassMsg({ text: '', type: '' });
    
    try {
      await api.put('/users/security/password', {
        currentPassword: passwords.currentPassword,
        newPassword: passwords.newPassword
      });
      setPassMsg({ text: 'Password updated successfully!', type: 'success' });
      setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (error) {
      setPassMsg({ text: error.response?.data?.message || 'Failed to update password', type: 'error' });
    } finally {
      setIsUpdatingPass(false);
    }
  };

  const handleToggle2FA = async () => {
    if (is2FAEnabled) {
      if (window.confirm('Are you sure you want to disable Two-Factor Authentication?')) {
        try {
          await api.post('/users/security/2fa/disable');
          setIs2FAEnabled(false);
          const updatedUser = { ...userInfo, is2FAEnabled: false };
          localStorage.setItem('userInfo', JSON.stringify(updatedUser));
          setUserInfo(updatedUser);
          setTwoFaMsg('2FA disabled successfully.');
          setTimeout(() => setTwoFaMsg(''), 3000);
        } catch (error) {
          setTwoFaMsg('Failed to disable 2FA.');
        }
      }
    } else {
      // Fetch QR Code
      try {
        const { data } = await api.post('/users/security/2fa/generate');
        setQrCodeData(data);
        setShow2FAModal(true);
        setTwoFaError('');
        setVerifyCode('');
      } catch (error) {
        setTwoFaMsg('Failed to setup 2FA.');
      }
    }
  };

  const handleVerify2FA = async (e) => {
    e.preventDefault();
    setIsVerifying(true);
    setTwoFaError('');
    try {
      await api.post('/users/security/2fa/verify', { token: verifyCode });
      setIs2FAEnabled(true);
      const updatedUser = { ...userInfo, is2FAEnabled: true };
      localStorage.setItem('userInfo', JSON.stringify(updatedUser));
      setUserInfo(updatedUser);
      setShow2FAModal(false);
      setTwoFaMsg('2FA enabled successfully!');
      setTimeout(() => setTwoFaMsg(''), 3000);
    } catch (error) {
      setTwoFaError(error.response?.data?.message || 'Invalid verification code.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleLogoutAllDevices = async () => {
    if (window.confirm('Are you sure you want to log out of all other devices? You will remain logged in on this device.')) {
      try {
        const { data } = await api.put('/users/security/logout-all');
        if (data.devices) {
          setDevices(data.devices);
        }
        
        // Update token to prevent being locked out by the new sessionVersion
        if (data.token) {
          const updatedUser = { ...userInfo, token: data.token, devices: data.devices };
          localStorage.setItem('userInfo', JSON.stringify(updatedUser));
          setUserInfo(updatedUser);
        }

        setDeviceMsg(data.message || 'Successfully logged out of all other devices.');
        setTimeout(() => setDeviceMsg(''), 3000);
      } catch (error) {
        setDeviceMsg('Failed to log out of devices.');
      }
    }
  };

  const handleRevokeDevice = async (deviceId) => {
    if (window.confirm('Are you sure you want to revoke access for this device? It will be logged out immediately.')) {
      try {
        const { data } = await api.delete(`/users/security/devices/${deviceId}`);
        if (data.devices) {
          setDevices(data.devices);
          const updatedUser = { ...userInfo, devices: data.devices };
          localStorage.setItem('userInfo', JSON.stringify(updatedUser));
          setUserInfo(updatedUser);
        }
        setDeviceMsg('Device revoked successfully.');
        setTimeout(() => setDeviceMsg(''), 3000);
      } catch (error) {
        setDeviceMsg('Failed to revoke device.');
      }
    }
  };

  if (!userInfo) return null;

  return (
    <div className="text-brand-900 dark:text-brand-100 font-sans pb-12">
      <div className="max-w-4xl mx-auto py-2">
        <div className="flex items-center space-x-3 mb-8">
          <Lock className="w-8 h-8 text-brand-900 dark:text-white" />
          <h1 className="text-3xl font-extrabold tracking-tight text-brand-900 dark:text-white">Security</h1>
        </div>

        <div className="space-y-8">
          
          {/* Password Update Card */}
          <div className="bg-white dark:bg-brand-950 rounded-2xl shadow-sm border border-brand-200 dark:border-brand-900 p-6 md:p-8 transition-colors">
            <h3 className="font-bold text-xl text-brand-800 dark:text-brand-200 mb-2 flex items-center">
              <Key className="w-5 h-5 mr-2 text-brand-500" /> Change Password
            </h3>
            <p className="text-sm text-brand-500 dark:text-brand-400 mb-6">Ensure your account is using a long, random password to stay secure.</p>
            
            {passMsg.text && (
              <div className={`p-4 rounded-xl mb-6 text-sm font-bold ${passMsg.type === 'error' ? 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400' : 'bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400'}`}>
                {passMsg.text}
              </div>
            )}

            <form onSubmit={handlePasswordUpdate} className="space-y-6 max-w-lg">
              <div className="relative">
                <label className="block text-sm font-bold text-brand-700 dark:text-brand-300 mb-2">Current Password</label>
                <div className="relative">
                  <input
                    type={showCurrent ? "text" : "password"}
                    required
                    className="block w-full px-4 py-3 pr-12 border border-brand-200 dark:border-brand-800 bg-white dark:bg-brand-900 text-brand-900 dark:text-white rounded-xl focus:ring-brand-900 dark:focus:ring-brand-500 focus:border-brand-900 dark:focus:border-brand-500 transition-colors"
                    value={passwords.currentPassword}
                    onChange={(e) => setPasswords({...passwords, currentPassword: e.target.value})}
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowCurrent(!showCurrent)} 
                    className="absolute inset-y-0 right-0 flex items-center pr-4 text-brand-500 hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-200 transition-colors"
                  >
                    {showCurrent ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
              <div className="relative">
                <label className="block text-sm font-bold text-brand-700 dark:text-brand-300 mb-2">New Password</label>
                <div className="relative">
                  <input
                    type={showNew ? "text" : "password"}
                    required
                    className="block w-full px-4 py-3 pr-12 border border-brand-200 dark:border-brand-800 bg-white dark:bg-brand-900 text-brand-900 dark:text-white rounded-xl focus:ring-brand-900 dark:focus:ring-brand-500 focus:border-brand-900 dark:focus:border-brand-500 transition-colors"
                    value={passwords.newPassword}
                    onChange={(e) => setPasswords({...passwords, newPassword: e.target.value})}
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowNew(!showNew)} 
                    className="absolute inset-y-0 right-0 flex items-center pr-4 text-brand-500 hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-200 transition-colors"
                  >
                    {showNew ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
              <div className="relative">
                <label className="block text-sm font-bold text-brand-700 dark:text-brand-300 mb-2">Confirm New Password</label>
                <div className="relative">
                  <input
                    type={showConfirm ? "text" : "password"}
                    required
                    className="block w-full px-4 py-3 pr-12 border border-brand-200 dark:border-brand-800 bg-white dark:bg-brand-900 text-brand-900 dark:text-white rounded-xl focus:ring-brand-900 dark:focus:ring-brand-500 focus:border-brand-900 dark:focus:border-brand-500 transition-colors"
                    value={passwords.confirmPassword}
                    onChange={(e) => setPasswords({...passwords, confirmPassword: e.target.value})}
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowConfirm(!showConfirm)} 
                    className="absolute inset-y-0 right-0 flex items-center pr-4 text-brand-500 hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-200 transition-colors"
                  >
                    {showConfirm ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
              <button 
                type="submit"
                disabled={isUpdatingPass}
                className="bg-brand-900 dark:bg-white text-white dark:text-brand-950 font-bold py-3 px-6 rounded-xl hover:bg-brand-800 dark:hover:bg-brand-200 transition-colors disabled:opacity-50"
              >
                {isUpdatingPass ? 'Updating...' : 'Update Password'}
              </button>
            </form>
          </div>

          {/* Two-Factor Authentication Card */}
          <div className="bg-white dark:bg-brand-950 rounded-2xl shadow-sm border border-brand-200 dark:border-brand-900 p-6 md:p-8 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="font-bold text-xl text-brand-800 dark:text-brand-200 mb-2 flex items-center">
                <Shield className="w-5 h-5 mr-2 text-brand-500" /> Two-Factor Authentication
              </h3>
              <p className="text-sm text-brand-500 dark:text-brand-400 max-w-xl">
                Add an extra layer of security to your account. When logging in, you'll need to provide an authentication code along with your password.
              </p>
              {twoFaMsg && <p className="text-sm font-bold text-green-600 dark:text-green-400 mt-2">{twoFaMsg}</p>}
            </div>
            <button
              onClick={handleToggle2FA}
              className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors focus:outline-none ${is2FAEnabled ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-700'}`}
            >
              <span className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${is2FAEnabled ? 'translate-x-7' : 'translate-x-1'}`} />
            </button>
          </div>

          {/* Active Devices Card */}
          <div className="bg-white dark:bg-brand-950 rounded-2xl shadow-sm border border-brand-200 dark:border-brand-900 p-6 md:p-8 transition-colors">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
              <div>
                <h3 className="font-bold text-xl text-brand-800 dark:text-brand-200 mb-2 flex items-center">
                  <Laptop className="w-5 h-5 mr-2 text-brand-500" /> Active Sessions
                </h3>
                <p className="text-sm text-brand-500 dark:text-brand-400">
                  These are the devices that have logged into your account. Revoke any sessions that you do not recognize.
                </p>
                {deviceMsg && <p className="text-sm font-bold text-brand-600 dark:text-brand-400 mt-2">{deviceMsg}</p>}
              </div>
              <button 
                onClick={handleLogoutAllDevices}
                className="flex items-center justify-center space-x-2 bg-white dark:bg-brand-950 border border-brand-200 dark:border-brand-800 text-brand-700 dark:text-brand-300 hover:bg-brand-50 dark:hover:bg-brand-900 py-2.5 px-4 rounded-xl font-bold transition-all whitespace-nowrap"
              >
                <LogOut className="w-4 h-4" />
                <span>Log out all other devices</span>
              </button>
            </div>

            <div className="space-y-4">
              {devices.length === 0 && <p className="text-sm text-brand-500">No active sessions found.</p>}
              
              {devices.map((device) => {
                const isCurrentDevice = device._id === userInfo.currentDeviceId;
                
                return (
                  <div key={device._id} className={`flex items-center justify-between p-4 rounded-xl border ${isCurrentDevice ? 'bg-brand-50 dark:bg-brand-900/50 border-brand-100 dark:border-brand-800' : 'bg-white dark:bg-brand-950 border-brand-100 dark:border-brand-800'}`}>
                    <div className="flex items-center space-x-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isCurrentDevice ? 'bg-brand-100 dark:bg-brand-800 text-brand-600 dark:text-brand-400' : 'bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400'}`}>
                        <Laptop className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-bold text-brand-900 dark:text-white flex items-center">
                          {device.deviceType || 'Unknown Device'}
                          {isCurrentDevice && (
                            <span className="ml-3 px-2 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs rounded-full uppercase tracking-wider font-bold">This Device</span>
                          )}
                        </p>
                        <p className="text-sm text-brand-500 dark:text-brand-400">
                          IP: {device.ip || 'Unknown'} • {isCurrentDevice ? 'Active Now' : `Last active: ${new Date(device.lastLogin).toLocaleDateString()}`}
                        </p>
                      </div>
                    </div>
                    {!isCurrentDevice && (
                      <button 
                        onClick={() => handleRevokeDevice(device._id)}
                        className="px-3 py-1.5 text-sm font-bold text-red-600 bg-red-50 hover:bg-red-100 dark:text-red-400 dark:bg-red-900/20 dark:hover:bg-red-900/40 rounded-lg transition-colors"
                      >
                        Revoke
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>

      {/* 2FA Setup Modal */}
      {show2FAModal && (
        <div className="fixed inset-0 bg-brand-900/50 dark:bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-brand-900 rounded-3xl p-8 max-w-md w-full shadow-2xl relative">
            <button 
              onClick={() => setShow2FAModal(false)}
              className="absolute top-6 right-6 text-brand-500 hover:text-brand-900 dark:text-brand-400 dark:hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="text-center">
              <Shield className="w-12 h-12 text-brand-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-brand-900 dark:text-white mb-2">Setup Google Authenticator</h2>
              <p className="text-sm text-brand-500 dark:text-brand-400 mb-6">
                Scan the QR code below with Google Authenticator or Authy, then enter the 6-digit code.
              </p>
              
              {qrCodeData.qrCode && (
                <div className="flex justify-center mb-6 bg-white p-4 rounded-xl border border-brand-100 dark:border-brand-800 mx-auto w-48 h-48">
                  <img src={qrCodeData.qrCode} alt="2FA QR Code" className="w-full h-full" />
                </div>
              )}

              <div className="mb-6">
                <p className="text-xs text-brand-500 dark:text-brand-400 mb-1">Secret Key (if you can't scan)</p>
                <code className="bg-brand-50 dark:bg-brand-950 px-3 py-1.5 rounded-lg text-brand-900 dark:text-brand-200 font-mono text-sm tracking-widest break-all">
                  {qrCodeData.secret}
                </code>
              </div>

              {twoFaError && (
                <p className="text-red-500 text-sm font-bold mb-4">{twoFaError}</p>
              )}

              <form onSubmit={handleVerify2FA}>
                <input
                  type="text"
                  maxLength="6"
                  required
                  placeholder="000000"
                  className="block w-full px-4 py-3 text-center tracking-[0.5em] text-2xl border border-brand-200 dark:border-brand-800 bg-white dark:bg-brand-950 text-brand-900 dark:text-white rounded-xl focus:ring-brand-900 dark:focus:ring-brand-500 focus:border-brand-900 dark:focus:border-brand-500 transition-colors mb-4"
                  value={verifyCode}
                  onChange={(e) => setVerifyCode(e.target.value.replace(/\D/g, ''))}
                />
                <button
                  type="submit"
                  disabled={isVerifying || verifyCode.length !== 6}
                  className="w-full bg-brand-900 dark:bg-white text-white dark:text-brand-950 font-bold py-3 rounded-xl hover:bg-brand-800 dark:hover:bg-brand-200 transition-colors disabled:opacity-50"
                >
                  {isVerifying ? 'Verifying...' : 'Verify & Enable'}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
