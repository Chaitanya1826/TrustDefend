import React, { useState } from 'react';
import { Mail, MessageSquare, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../api/axios';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', msg: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', msg: '' });

    try {
      // Assuming subject + message is combined or just mapping to our backend
      const fullMessage = `Subject: ${formData.subject}\n\n${formData.message}`;
      await api.post('/contact', {
        name: formData.name,
        email: formData.email,
        message: fullMessage
      });
      setStatus({ type: 'success', msg: 'Message sent successfully! We will get back to you.' });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setStatus({ type: 'error', msg: 'Failed to send message. Please try again later.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="w-full py-24 bg-white dark:bg-brand-950 border-t border-brand-100 dark:border-brand-900/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 flex flex-col md:flex-row gap-16">
        
        {/* Left Info */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="md:w-1/3"
        >
          <h2 className="text-4xl font-bold text-brand-900 dark:text-white mb-4">Get in touch</h2>
          <p className="text-brand-500 dark:text-brand-400 mb-12">
            Have a question or want to report a suspicious opportunity? We'd love to hear from you.
          </p>

          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="bg-brand-100 dark:bg-brand-900 p-3 rounded-lg">
                <Mail className="w-5 h-5 text-brand-600 dark:text-brand-300" />
              </div>
              <div>
                <h4 className="font-bold text-brand-900 dark:text-white">Email</h4>
                <p className="text-brand-500 dark:text-brand-400 text-sm">trustdefendnoreply@gmail.com</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-brand-100 dark:bg-brand-900 p-3 rounded-lg">
                <MessageSquare className="w-5 h-5 text-brand-600 dark:text-brand-300" />
              </div>
              <div>
                <h4 className="font-bold text-brand-900 dark:text-white">Feedback</h4>
                <p className="text-brand-500 dark:text-brand-400 text-sm">Tell us what to build next.</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-brand-100 dark:bg-brand-900 p-3 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-brand-600 dark:text-brand-300" />
              </div>
              <div>
                <h4 className="font-bold text-brand-900 dark:text-white">Report a scam</h4>
                <p className="text-brand-500 dark:text-brand-400 text-sm">Flag a suspicious opportunity.</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Form */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="md:w-2/3"
        >
          <div className="bg-white dark:bg-brand-900 border border-brand-200 dark:border-brand-800 rounded-3xl p-8 shadow-sm">
            {status.msg && (
              <div className={`mb-6 p-4 rounded-xl text-sm font-bold ${status.type === 'error' ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
                {status.msg}
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-brand-700 dark:text-brand-300 mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-brand-200 dark:border-brand-800 bg-white dark:bg-brand-950 text-brand-900 dark:text-white focus:ring-2 focus:ring-[#1e2330] dark:focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-brand-700 dark:text-brand-300 mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-brand-200 dark:border-brand-800 bg-white dark:bg-brand-950 text-brand-900 dark:text-white focus:ring-2 focus:ring-[#1e2330] dark:focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-brand-700 dark:text-brand-300 mb-2">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="What is this about?"
                  className="w-full px-4 py-3 rounded-xl border border-brand-200 dark:border-brand-800 bg-white dark:bg-brand-950 text-brand-900 dark:text-white focus:ring-2 focus:ring-[#1e2330] dark:focus:ring-blue-500 focus:border-transparent transition-all outline-none placeholder:text-brand-400 dark:placeholder:text-brand-500"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-brand-700 dark:text-brand-300 mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-brand-200 dark:border-brand-800 bg-white dark:bg-brand-950 text-brand-900 dark:text-white focus:ring-2 focus:ring-[#1e2330] dark:focus:ring-blue-500 focus:border-transparent transition-all outline-none resize-y"
                ></textarea>
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="bg-[#1e2330] dark:bg-blue-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-brand-800 dark:hover:bg-blue-700 transition-colors disabled:opacity-70"
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
