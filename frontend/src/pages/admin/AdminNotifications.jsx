import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import { Bell, AlertTriangle, ShieldCheck, CheckCircle, Info, ChevronRight, X, ExternalLink, Send } from 'lucide-react';

export default function AdminNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedNotification, setSelectedNotification] = useState(null);
  const [showBroadcastModal, setShowBroadcastModal] = useState(false);
  const [broadcastForm, setBroadcastForm] = useState({ title: '', message: '', type: 'alert', targetRole: 'All' });
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const res = await api.get('/notifications?type=admin');
      setNotifications(res.data);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleNotificationClick = async (notification) => {
    setSelectedNotification(notification);

    if (!notification.isRead) {
      try {
        await api.put(`/notifications/${notification._id}/read`);
        setNotifications(prev => prev.map(n => n._id === notification._id ? { ...n, isRead: true } : n));
      } catch (error) {
        console.error('Error marking as read:', error);
      }
    }
  };

  const markAllAsRead = async () => {
    try {
      const res = await api.put('/notifications/read-all?type=admin');
      setNotifications(res.data);
    } catch (error) {
      console.error('Error marking all as read:', error);
    }
  };

  const handleBroadcastSubmit = async (e) => {
    e.preventDefault();
    try {
      setIsBroadcasting(true);
      await api.post('/notifications/broadcast', broadcastForm);
      setShowBroadcastModal(false);
      setBroadcastForm({ title: '', message: '', type: 'alert', targetRole: 'All' });
      // Show success somehow, maybe refetch so they see it if target is All/Admin
      fetchNotifications();
    } catch (error) {
      console.error('Error broadcasting notification:', error);
    } finally {
      setIsBroadcasting(false);
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'alert':
        return <AlertTriangle className="w-6 h-6 text-red-500" />;
      case 'milestone':
        return <ShieldCheck className="w-6 h-6 text-green-500" />;
      case 'admin':
        return <Info className="w-6 h-6 text-blue-500" />;
      case 'community':
        return <AlertTriangle className="w-6 h-6 text-yellow-500" />;
      default:
        return <Bell className="w-6 h-6 text-brand-500" />;
    }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-brand-900 dark:text-white flex items-center">
            <Bell className="w-8 h-8 mr-3 text-brand-500" />
            Notifications
            {unreadCount > 0 && (
              <span className="ml-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                {unreadCount} new
              </span>
            )}
          </h1>
          <p className="text-brand-500 dark:text-brand-400 mt-2 font-medium">
            Stay updated on alerts, milestones, and platform news.
          </p>
        </div>
        
        <div className="flex items-center flex-wrap gap-3">
          {unreadCount > 0 && (
            <button 
              onClick={markAllAsRead}
              className="flex items-center text-sm font-bold text-brand-600 dark:text-brand-400 hover:text-brand-900 dark:hover:text-white transition-colors bg-brand-50 dark:bg-brand-900 px-4 py-2 rounded-lg"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Mark all as read
            </button>
          )}
          <button 
            onClick={() => setShowBroadcastModal(true)}
            className="flex items-center text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20 transition-colors px-4 py-2 rounded-lg"
          >
            <Send className="w-4 h-4 mr-2" />
            Broadcast Notification
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-brand-950 rounded-2xl shadow-xl border border-brand-200 dark:border-brand-900 overflow-hidden">
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center">
            <div className="w-12 h-12 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin"></div>
            <p className="mt-4 text-brand-500 font-medium">Loading notifications...</p>
          </div>
        ) : notifications.length === 0 ? (
          <div className="py-20 text-center px-4">
            <div className="w-20 h-20 bg-brand-50 dark:bg-brand-900 rounded-full flex items-center justify-center mx-auto mb-6">
              <Bell className="w-10 h-10 text-brand-300 dark:text-brand-600" />
            </div>
            <h3 className="text-xl font-bold text-brand-900 dark:text-white mb-2">You're all caught up!</h3>
            <p className="text-brand-500 dark:text-brand-400">There are no new notifications to show right now.</p>
          </div>
        ) : (
          <div className="divide-y divide-brand-100 dark:divide-brand-900">
            {notifications.map((notification) => (
              <div 
                key={notification._id}
                onClick={() => handleNotificationClick(notification)}
                className={`p-6 transition-all cursor-pointer hover:bg-brand-50 dark:hover:bg-brand-900/50 flex items-start ${
                  !notification.isRead ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''
                }`}
              >
                <div className="mr-4 mt-1 bg-white dark:bg-brand-900 p-2 rounded-full shadow-sm border border-brand-100 dark:border-brand-800">
                  {getIcon(notification.type)}
                </div>
                
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className={`font-bold text-lg ${!notification.isRead ? 'text-brand-900 dark:text-white' : 'text-brand-700 dark:text-brand-300'}`}>
                      {notification.title}
                    </h4>
                    <span className="text-xs font-medium text-brand-400 whitespace-nowrap ml-4">
                      {new Date(notification.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className={`text-sm ${!notification.isRead ? 'text-brand-700 dark:text-brand-200 font-medium' : 'text-brand-500 dark:text-brand-400'}`}>
                    {notification.message}
                  </p>
                </div>

                {!notification.isRead && (
                  <div className="ml-4 flex-shrink-0 flex flex-col items-center justify-center self-center">
                    <div className="w-2.5 h-2.5 bg-blue-500 rounded-full mb-2"></div>
                  </div>
                )}
                
                {notification.link && (
                  <div className="ml-2 flex-shrink-0 self-center text-brand-300 dark:text-brand-600">
                    <ChevronRight className="w-5 h-5" />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Notification Modal */}
      {selectedNotification && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-brand-900 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-in-up border border-brand-200 dark:border-brand-800">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-brand-50 dark:bg-brand-800 p-2 rounded-full">
                    {getIcon(selectedNotification.type)}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-brand-900 dark:text-white">
                      {selectedNotification.title}
                    </h3>
                    <p className="text-xs text-brand-500 dark:text-brand-400 font-medium mt-1">
                      {new Date(selectedNotification.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedNotification(null)}
                  className="text-brand-400 hover:text-brand-600 dark:hover:text-brand-300 transition-colors bg-brand-50 hover:bg-brand-100 dark:bg-brand-800 dark:hover:bg-brand-700 p-1.5 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="mt-6 mb-8 text-brand-700 dark:text-brand-300 leading-relaxed whitespace-pre-wrap">
                {selectedNotification.message}
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-brand-100 dark:border-brand-800">
                <button 
                  onClick={() => setSelectedNotification(null)}
                  className="px-4 py-2 font-bold text-brand-600 dark:text-brand-300 hover:bg-brand-50 dark:hover:bg-brand-800 rounded-lg transition-colors"
                >
                  Close
                </button>
                {selectedNotification.link && (
                  <button 
                    onClick={() => {
                      navigate(selectedNotification.link);
                      setSelectedNotification(null);
                    }}
                    className="flex items-center px-5 py-2 font-bold text-white bg-brand-600 hover:bg-brand-700 dark:bg-brand-500 dark:hover:bg-brand-600 rounded-lg transition-colors"
                  >
                    View Details
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Broadcast Modal */}
      {showBroadcastModal && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-brand-900 rounded-2xl shadow-2xl w-full max-w-xl overflow-hidden animate-fade-in-up border border-brand-200 dark:border-brand-800">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-brand-900 dark:text-white flex items-center">
                  <Send className="w-6 h-6 mr-3 text-blue-500" />
                  Broadcast Notification
                </h3>
                <button 
                  onClick={() => setShowBroadcastModal(false)}
                  className="text-brand-400 hover:text-brand-600 dark:hover:text-brand-300 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <form onSubmit={handleBroadcastSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-brand-700 dark:text-brand-300 mb-1">Target Audience</label>
                  <select 
                    value={broadcastForm.targetRole}
                    onChange={(e) => setBroadcastForm({...broadcastForm, targetRole: e.target.value})}
                    className="w-full px-4 py-2 bg-brand-50 dark:bg-brand-950 border border-brand-200 dark:border-brand-800 rounded-lg text-brand-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="All">All Users & Admins</option>
                    <option value="Admin">Admins & Super Admins Only</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-brand-700 dark:text-brand-300 mb-1">Notification Type</label>
                  <select 
                    value={broadcastForm.type}
                    onChange={(e) => setBroadcastForm({...broadcastForm, type: e.target.value})}
                    className="w-full px-4 py-2 bg-brand-50 dark:bg-brand-950 border border-brand-200 dark:border-brand-800 rounded-lg text-brand-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="alert">Alert (Red Warning)</option>
                    <option value="milestone">Milestone (Green Check)</option>
                    <option value="admin">System/Info (Blue Info)</option>
                    <option value="community">Community (Yellow Warning)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-brand-700 dark:text-brand-300 mb-1">Title</label>
                  <input 
                    type="text" 
                    required
                    value={broadcastForm.title}
                    onChange={(e) => setBroadcastForm({...broadcastForm, title: e.target.value})}
                    className="w-full px-4 py-2 bg-brand-50 dark:bg-brand-950 border border-brand-200 dark:border-brand-800 rounded-lg text-brand-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                    placeholder="E.g., System Update Scheduled"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-brand-700 dark:text-brand-300 mb-1">Message</label>
                  <textarea 
                    required
                    rows="4"
                    value={broadcastForm.message}
                    onChange={(e) => setBroadcastForm({...broadcastForm, message: e.target.value})}
                    className="w-full px-4 py-2 bg-brand-50 dark:bg-brand-950 border border-brand-200 dark:border-brand-800 rounded-lg text-brand-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter the notification details here..."
                  />
                </div>

                <div className="flex justify-end space-x-3 pt-4 border-t border-brand-100 dark:border-brand-800 mt-6">
                  <button 
                    type="button"
                    onClick={() => setShowBroadcastModal(false)}
                    className="px-5 py-2.5 font-bold text-brand-600 dark:text-brand-300 hover:bg-brand-50 dark:hover:bg-brand-800 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    disabled={isBroadcasting}
                    className="flex items-center px-5 py-2.5 font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors disabled:opacity-50"
                  >
                    {isBroadcasting ? (
                      <span className="flex items-center">
                        <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin mr-2"></div>
                        Broadcasting...
                      </span>
                    ) : (
                      <span className="flex items-center">
                        <Send className="w-4 h-4 mr-2" />
                        Send Broadcast
                      </span>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
