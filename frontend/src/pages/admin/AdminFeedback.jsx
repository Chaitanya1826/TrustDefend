import React, { useState, useEffect } from 'react';
import { MessageSquare, Send, CheckCircle, Clock, AlertCircle, Filter, Plus, UserCircle } from 'lucide-react';
import api from '../../api/axios';

export default function AdminFeedback() {
  const [feedback, setFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expandedId, setExpandedId] = useState(null);
  
  // Filters
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');

  // Admin Notes
  const [newNoteText, setNewNoteText] = useState('');
  const [addingNoteId, setAddingNoteId] = useState(null);

  // Admin Replies
  const [newReplyText, setNewReplyText] = useState('');
  const [addingReplyId, setAddingReplyId] = useState(null);


  useEffect(() => {
    fetchFeedback();
  }, []);

  const fetchFeedback = async () => {
    try {
      const { data } = await api.get('/admin/feedback');
      setFeedback(data);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch feedback');
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await api.put(`/admin/feedback/${id}/status`, { status: newStatus });
      setFeedback(prev => prev.map(f => f._id === id ? { ...f, status: newStatus } : f));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update status');
    }
  };

  const handleAddNote = async (e, id) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;
    
    setAddingNoteId(id);
    try {
      const { data } = await api.post(`/admin/feedback/${id}/notes`, { text: newNoteText });
      setFeedback(prev => prev.map(f => f._id === id ? data.feedback : f));
      setNewNoteText('');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add note');
    } finally {
      setAddingNoteId(null);
    }
  };

  const handleAddReply = async (e, id) => {
    e.preventDefault();
    if (!newReplyText.trim()) return;

    try {
      setAddingReplyId(id);
      const { data } = await api.post(`/admin/feedback/${id}/reply`, { message: newReplyText });
      setFeedback(prev => prev.map(f => f._id === id ? data.feedback : f));
      setNewReplyText('');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add reply');
    } finally {
      setAddingReplyId(null);
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'Resolved': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'In Progress': return <Clock className="w-4 h-4 text-orange-500" />;
      default: return <AlertCircle className="w-4 h-4 text-blue-500" />;
    }
  };

  const filteredFeedback = feedback.filter(item => {
    if (statusFilter !== 'All' && item.status !== statusFilter) return false;
    if (priorityFilter !== 'All' && item.priority !== priorityFilter) return false;
    return true;
  });

  return (
    <div className="space-y-6 font-sans">
      <div className="bg-white dark:bg-brand-900 rounded-2xl shadow-sm border border-brand-100 dark:border-brand-800 overflow-hidden">
        <div className="p-6 border-b border-brand-100 dark:border-brand-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-brand-900 dark:text-white flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-brand-500" />
            User Feedback Queue
          </h2>
          
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="flex items-center gap-2 text-brand-600 dark:text-brand-400">
              <Filter className="w-4 h-4" />
              <span className="text-sm font-medium">Filter:</span>
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="text-sm px-3 py-1.5 rounded-lg border border-brand-200 dark:border-brand-700 bg-brand-50 dark:bg-brand-800/50 text-brand-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
            >
              <option value="All">All Statuses</option>
              <option value="New">New</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="text-sm px-3 py-1.5 rounded-lg border border-brand-200 dark:border-brand-700 bg-brand-50 dark:bg-brand-800/50 text-brand-900 dark:text-white focus:ring-2 focus:ring-brand-500 outline-none"
            >
              <option value="All">All Priorities</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="p-6 text-center text-brand-500">Loading feedback...</div>
        ) : error ? (
          <div className="p-6 text-center text-red-500">{error}</div>
        ) : filteredFeedback.length === 0 ? (
          <div className="p-6 text-center text-brand-500">No feedback matches your filters.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-brand-600 dark:text-brand-400">
              <thead className="bg-brand-50 dark:bg-brand-800/50 text-brand-700 dark:text-brand-300">
                <tr>
                  <th className="px-6 py-4 font-medium">User</th>
                  <th className="px-6 py-4 font-medium">Details</th>
                  <th className="px-6 py-4 font-medium">Message</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-100 dark:divide-brand-800">
                {filteredFeedback.map((item) => (
                  <React.Fragment key={item._id}>
                  <tr 
                    className="hover:bg-brand-50/50 dark:hover:bg-brand-800/20 cursor-pointer"
                    onClick={() => {
                      setExpandedId(expandedId === item._id ? null : item._id);
                      setNewNoteText('');
                      setNewReplyText('');
                    }}
                  >
                    <td className="px-6 py-4">
                      <div className="font-medium text-brand-900 dark:text-white">{item.user?.name || 'Unknown'}</div>
                      <div className="text-xs text-brand-500">{item.user?.email}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-brand-900 dark:text-white">{item.subject}</div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="px-2 py-0.5 rounded text-xs bg-brand-100 dark:bg-brand-800 text-brand-700 dark:text-brand-300">{item.category}</span>
                        <span className={`px-2 py-0.5 rounded text-xs ${
                          item.priority === 'High' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                          item.priority === 'Medium' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' :
                          'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                        }`}>{item.priority}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 max-w-md">
                      <p className="truncate">{item.message}</p>
                      <div className="text-xs text-brand-400 mt-1">{new Date(item.createdAt).toLocaleDateString()}</div>
                    </td>
                    <td className="px-6 py-4">
                      {item.category === 'General Feedback' ? (
                        <div className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-brand-400" />
                          <span className="text-sm font-medium text-brand-500 dark:text-brand-400">Logged</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          {getStatusIcon(item.status)}
                          <select
                            value={item.status}
                            onChange={(e) => {
                              e.stopPropagation();
                              handleStatusChange(item._id, e.target.value);
                            }}
                            onClick={(e) => e.stopPropagation()}
                            className={`text-sm rounded-lg border-brand-200 dark:border-brand-700 bg-transparent focus:ring-0 cursor-pointer ${
                              item.status === 'Resolved' ? 'text-green-600 dark:text-green-400 font-medium' :
                              item.status === 'In Progress' ? 'text-orange-600 dark:text-orange-400 font-medium' :
                              'text-brand-700 dark:text-brand-300 font-medium'
                            }`}
                          >
                            <option value="New" className="text-brand-900">New</option>
                            <option value="In Progress" className="text-brand-900">In Progress</option>
                            <option value="Resolved" className="text-brand-900">Resolved</option>
                          </select>
                        </div>
                      )}
                    </td>
                  </tr>
                  
                  {expandedId === item._id && (
                    <tr className="bg-brand-50/30 dark:bg-brand-800/10">
                      <td colSpan="4" className="px-6 py-6 border-t border-brand-100 dark:border-brand-800">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                          
                          {/* Full Message & Conversation Thread Section */}
                          <div className="lg:col-span-2 flex flex-col h-full">
                            <h4 className="text-sm font-semibold text-brand-900 dark:text-white mb-3">Conversation Thread:</h4>
                            
                            <div className="bg-white dark:bg-brand-900 flex-grow rounded-xl border border-brand-100 dark:border-brand-800 shadow-sm overflow-hidden flex flex-col">
                              <div className="p-5 flex-grow overflow-y-auto max-h-96 custom-scrollbar space-y-4">
                                {/* Original Message */}
                                <div className="flex flex-col items-start">
                                  <div className="bg-brand-50 dark:bg-brand-800/50 p-4 rounded-2xl rounded-tl-sm max-w-[85%] border border-brand-100 dark:border-brand-700/50">
                                    <p className="text-sm text-brand-900 dark:text-white font-medium mb-1">{item.user?.name || 'User'} (Original Ticket)</p>
                                    <p className="text-sm text-brand-700 dark:text-brand-300 whitespace-pre-wrap">{item.message}</p>
                                    <p className="text-xs text-brand-400 mt-2">{new Date(item.createdAt).toLocaleString()}</p>
                                  </div>
                                </div>

                                {/* Replies */}
                                {item.replies && item.replies.map((reply, idx) => (
                                  <div key={idx} className={`flex flex-col ${reply.from === 'Admin' ? 'items-end' : 'items-start'}`}>
                                    <div className={`p-4 rounded-2xl max-w-[85%] border ${
                                      reply.from === 'Admin' 
                                      ? 'bg-brand-600 text-white rounded-tr-sm border-brand-700' 
                                      : 'bg-brand-50 dark:bg-brand-800/50 text-brand-900 dark:text-white rounded-tl-sm border-brand-100 dark:border-brand-700/50'
                                    }`}>
                                      <p className="text-sm font-medium mb-1 opacity-90">
                                        {reply.from === 'Admin' ? (reply.user?.name || 'Admin') : (item.user?.name || 'User')}
                                      </p>
                                      <p className="text-sm whitespace-pre-wrap">{reply.message}</p>
                                      <p className="text-xs mt-2 opacity-70">{new Date(reply.createdAt).toLocaleString()}</p>
                                    </div>
                                  </div>
                                ))}
                              </div>

                              {/* Reply Input Form */}
                              <div className="p-4 border-t border-brand-100 dark:border-brand-800 bg-brand-50/50 dark:bg-brand-900">
                                <form onSubmit={(e) => handleAddReply(e, item._id)} className="flex gap-2">
                                  <input
                                    type="text"
                                    value={newReplyText}
                                    onChange={(e) => setNewReplyText(e.target.value)}
                                    placeholder="Type your reply to the user..."
                                    className="flex-grow text-sm px-4 py-2 bg-white dark:bg-brand-950 border border-brand-200 dark:border-brand-700 rounded-xl text-brand-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                                  />
                                  <button
                                    type="submit"
                                    disabled={addingReplyId === item._id || !newReplyText.trim()}
                                    className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl font-medium transition-colors disabled:opacity-50 flex items-center justify-center"
                                  >
                                    {addingReplyId === item._id ? '...' : <Send className="w-4 h-4" />}
                                  </button>
                                </form>
                              </div>
                            </div>
                          </div>

                          {/* Internal Notes Section */}
                          <div className="lg:col-span-1 border-l border-brand-200 dark:border-brand-700 pl-6">
                            <h4 className="text-sm font-semibold text-brand-900 dark:text-white mb-3 flex items-center gap-2">
                              <MessageSquare className="w-4 h-4 text-brand-400" />
                              Internal Notes
                            </h4>
                            
                            <div className="space-y-4 mb-4 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                              {item.adminNotes && item.adminNotes.length > 0 ? (
                                item.adminNotes.map((note, idx) => (
                                  <div key={idx} className="bg-white dark:bg-brand-900 p-3 rounded-lg border border-brand-100 dark:border-brand-800 text-sm">
                                    <p className="text-brand-700 dark:text-brand-300 mb-2">{note.text}</p>
                                    <div className="flex items-center justify-between text-xs text-brand-500">
                                      <span className="flex items-center gap-1">
                                        <UserCircle className="w-3 h-3" />
                                        {note.addedBy?.name || 'Admin'}
                                      </span>
                                      <span>{new Date(note.createdAt).toLocaleDateString()}</span>
                                    </div>
                                  </div>
                                ))
                              ) : (
                                <p className="text-xs text-brand-400 italic">No internal notes yet.</p>
                              )}
                            </div>

                            <form onSubmit={(e) => handleAddNote(e, item._id)} className="mt-auto">
                              <textarea
                                value={newNoteText}
                                onChange={(e) => setNewNoteText(e.target.value)}
                                placeholder="Add a private note..."
                                rows="2"
                                className="w-full text-sm px-3 py-2 bg-white dark:bg-brand-900 border border-brand-200 dark:border-brand-800 rounded-lg text-brand-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 resize-none mb-2"
                              ></textarea>
                              <button
                                type="submit"
                                disabled={addingNoteId === item._id || !newNoteText.trim()}
                                className="w-full flex items-center justify-center gap-1 px-3 py-1.5 bg-brand-100 hover:bg-brand-200 dark:bg-brand-800 dark:hover:bg-brand-700 text-brand-700 dark:text-brand-300 rounded-lg font-medium transition-colors text-sm disabled:opacity-50"
                              >
                                {addingNoteId === item._id ? 'Saving...' : (
                                  <>
                                    <Plus className="w-4 h-4" />
                                    Add Note
                                  </>
                                )}
                              </button>
                            </form>
                          </div>

                        </div>
                      </td>
                    </tr>
                  )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
