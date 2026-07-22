import React, { useState, useEffect } from 'react';
import { PlusSquare, AlertTriangle, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';
import api from '../api/axios';

export default function Feedback() {
  const [category, setCategory] = useState('Feature Request');
  const [priority, setPriority] = useState('Medium');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [expandedId, setExpandedId] = useState(null);
  
  // Ticketing Logic
  const [replyText, setReplyText] = useState('');
  const [replyingTo, setReplyingTo] = useState(null);

  const categories = ['Feature Request', 'Bug Report', 'UI/UX Issue', 'General Feedback'];
  const priorities = ['Low', 'Medium', 'High'];

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const fetchSubmissions = async () => {
    try {
      setFetching(true);
      const res = await api.get('/feedback');
      setSubmissions(res.data);
    } catch (err) {
      console.error('Error fetching submissions:', err);
    } finally {
      setFetching(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!category || !priority || !subject || !message) {
      setError('Please fill in all fields.');
      return;
    }

    try {
      setLoading(true);
      setError('');
      setSuccessMsg('');
      const res = await api.post('/feedback', { category, priority, subject, message });
      
      // Prepend to submissions
      setSubmissions([res.data.feedback, ...submissions]);
      
      // Reset form
      setSubject('');
      setMessage('');
      setCategory('Feature Request');
      setPriority('Medium');
      
      setSuccessMsg('Feedback submitted successfully!');
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit feedback. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReply = async (e, id) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    try {
      setReplyingTo(id);
      const res = await api.post(`/feedback/${id}/reply`, { message: replyText });
      setSubmissions(prev => prev.map(sub => sub._id === id ? res.data.feedback : sub));
      setReplyText('');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to reply');
    } finally {
      setReplyingTo(null);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 sm:px-6 font-sans">
      
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Feedback</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2 text-lg">
          Request a feature, report a bug, or share your thoughts.
        </p>
      </div>

      {error && (
        <div className="mb-6 bg-red-50 text-red-600 p-4 rounded-xl text-sm font-semibold border border-red-100 flex items-center shadow-sm">
          <AlertTriangle className="w-5 h-5 mr-2 flex-shrink-0" />
          {error}
        </div>
      )}

      {successMsg && (
        <div className="mb-6 bg-green-50 text-green-600 p-4 rounded-xl text-sm font-semibold border border-green-100 flex items-center shadow-sm transition-all duration-300">
          <CheckCircle className="w-5 h-5 mr-2 flex-shrink-0" />
          {successMsg}
        </div>
      )}

      {/* Main Feedback Form */}
      <div className="bg-white dark:bg-brand-900 rounded-xl border border-gray-200 dark:border-brand-800 p-6 sm:p-8 mb-8 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Category Dropdown */}
            <div>
              <label className="block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-2">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-3 bg-white dark:bg-brand-950 border border-gray-200 dark:border-brand-700 rounded-xl text-gray-700 dark:text-gray-300 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2224%22%20height%3D%2224%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20stroke%3D%22%239CA3AF%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%2F%3E%3C%2Fsvg%3E')] bg-[length:20px] bg-[right_12px_center] bg-no-repeat"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Priority Dropdown */}
            <div>
              <label className="block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-2">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full px-4 py-3 bg-white dark:bg-brand-950 border border-gray-200 dark:border-brand-700 rounded-xl text-gray-700 dark:text-gray-300 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2224%22%20height%3D%2224%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20stroke%3D%22%239CA3AF%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%2F%3E%3C%2Fsvg%3E')] bg-[length:20px] bg-[right_12px_center] bg-no-repeat"
              >
                {priorities.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Subject */}
          <div>
            <label className="block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-2">
              Subject
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Short summary"
              className="w-full px-4 py-3 bg-white dark:bg-brand-950 border border-gray-200 dark:border-brand-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-semibold text-gray-800 dark:text-gray-200 mb-2">
              Message
            </label>
            <textarea
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Describe your request or issue in detail"
              className="w-full px-4 py-3 bg-white dark:bg-brand-950 border border-gray-200 dark:border-brand-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 resize-y"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="flex items-center px-6 py-2.5 font-semibold text-white bg-[#1a2332] dark:bg-brand-500 hover:bg-[#2a3441] dark:hover:bg-brand-600 rounded-lg transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
            >
              <PlusSquare className="w-5 h-5 mr-2" />
              {loading ? 'Submitting...' : 'Submit feedback'}
            </button>
          </div>
        </form>
      </div>

      {/* Submissions List */}
      <div className="bg-white dark:bg-brand-900 rounded-xl border border-gray-200 dark:border-brand-800 p-6 sm:p-8 shadow-sm">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Your submissions</h2>
        
        {fetching ? (
          <p className="text-gray-500 dark:text-gray-400">Loading submissions...</p>
        ) : submissions.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-base">
            You haven't submitted any feedback yet.
          </p>
        ) : (
          <div className="space-y-4">
            {submissions.map((sub) => (
              <div 
                key={sub._id} 
                className="p-4 border border-gray-100 dark:border-brand-800 rounded-lg flex flex-col justify-between items-start transition-colors hover:bg-gray-50 dark:hover:bg-brand-800/50 cursor-pointer"
                onClick={() => {
                  setExpandedId(expandedId === sub._id ? null : sub._id);
                  setReplyText('');
                }}
              >
                <div className="flex w-full justify-between items-start sm:items-center flex-col sm:flex-row">
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white flex items-center">
                      {sub.subject}
                      {expandedId === sub._id ? (
                        <ChevronUp className="w-4 h-4 ml-2 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-4 h-4 ml-2 text-gray-400" />
                      )}
                    </h3>
                    <div className="flex flex-wrap items-center text-sm text-gray-500 dark:text-gray-400 mt-1 gap-2">
                      <span className="bg-gray-100 dark:bg-brand-800 px-2 py-0.5 rounded text-xs">{sub.category}</span>
                      <span className={`px-2 py-0.5 rounded text-xs ${
                        sub.priority === 'High' ? 'bg-red-100 text-red-700 dark:bg-red-900/30' : 
                        sub.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30' : 
                        'bg-green-100 text-green-700 dark:bg-green-900/30'
                      }`}>
                        {sub.priority} Priority
                      </span>
                      <span>{new Date(sub.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="mt-2 sm:mt-0 flex items-center">
                    {sub.category === 'General Feedback' ? (
                      <div className="flex items-center gap-1.5 px-2 py-1 bg-gray-100 dark:bg-brand-800 rounded-lg">
                        <CheckCircle className="w-3 h-3 text-brand-500" />
                        <span className="text-xs font-bold text-gray-700 dark:text-gray-300">Logged</span>
                      </div>
                    ) : (
                      <span className={`px-2 py-1 rounded-lg text-xs font-bold ${
                        sub.status === 'Resolved' ? 'bg-green-100 text-green-700 dark:bg-green-900/30' :
                        sub.status === 'In Progress' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30' :
                        'bg-gray-100 text-gray-700 dark:bg-gray-800'
                      }`}>
                        {sub.status || 'New'}
                      </span>
                    )}
                  </div>
                </div>
                
                {/* Expandable Message Content */}
                {expandedId === sub._id && (
                  <div className="mt-4 w-full border-t border-gray-100 dark:border-brand-800 pt-4 cursor-default" onClick={e => e.stopPropagation()}>
                    <div className="space-y-4 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
                      <div className="bg-gray-50 dark:bg-brand-950 p-4 rounded-xl rounded-tl-sm max-w-[85%] border border-gray-100 dark:border-brand-800">
                        <p className="text-sm font-semibold mb-1 text-gray-900 dark:text-white">You</p>
                        <p className="text-gray-700 dark:text-gray-300 text-sm whitespace-pre-wrap">
                          {sub.message}
                        </p>
                        <p className="text-xs text-gray-400 mt-2">{new Date(sub.createdAt).toLocaleString()}</p>
                      </div>

                      {sub.replies && sub.replies.map((reply, idx) => (
                        <div key={idx} className={`flex flex-col ${reply.from === 'User' ? 'items-start' : 'items-end'}`}>
                          <div className={`p-4 rounded-xl max-w-[85%] border ${
                            reply.from === 'User'
                            ? 'bg-gray-50 dark:bg-brand-950 text-gray-700 dark:text-gray-300 rounded-tl-sm border-gray-100 dark:border-brand-800'
                            : 'bg-brand-600 text-white rounded-tr-sm border-brand-700'
                          }`}>
                            <p className="text-sm font-semibold mb-1 opacity-90">{reply.from === 'User' ? 'You' : 'Support Team'}</p>
                            <p className="text-sm whitespace-pre-wrap">{reply.message}</p>
                            <p className="text-xs mt-2 opacity-70">{new Date(reply.createdAt).toLocaleString()}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {sub.category !== 'General Feedback' && (
                      <form onSubmit={(e) => handleReply(e, sub._id)} className="mt-4 flex gap-2">
                        <input
                          type="text"
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          placeholder="Reply to this ticket..."
                          className="flex-grow text-sm px-4 py-2 bg-white dark:bg-brand-950 border border-gray-200 dark:border-brand-700 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                        />
                        <button
                          type="submit"
                          disabled={replyingTo === sub._id || !replyText.trim()}
                          className="px-4 py-2 bg-[#1a2332] dark:bg-brand-500 hover:bg-[#2a3441] dark:hover:bg-brand-600 text-white rounded-xl font-medium transition-colors disabled:opacity-50"
                        >
                          {replyingTo === sub._id ? '...' : 'Reply'}
                        </button>
                      </form>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
