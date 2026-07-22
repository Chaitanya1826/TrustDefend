import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ShieldCheck, Search, FileText, AlertTriangle, CheckCircle, Activity, MessageSquare, Send, Globe, Download, Layers, User, Upload, ClipboardCheck, ArrowRight, ArrowLeft, ChevronDown } from 'lucide-react';
import ThemeToggle from '../components/ThemeToggle';
import { jsPDF } from 'jspdf';
import { toJpeg } from 'html-to-image';
import api from '../api/axios';

const HighlightKeywords = ({ text }) => {
  if (!text) return null;
  const keywords = ['scam', 'fake', 'urgent', 'fee', 'fees', 'deposit', 'telegram', 'whatsapp', 'suspicious', 'fraud', 'unrealistic', 'danger', 'warning', 'risk', 'red flag'];
  const regex = new RegExp(`\\b(${keywords.join('|')})\\b`, 'gi');
  const parts = text.split(regex);
  
  return (
    <span>
      {parts.map((part, i) => 
        keywords.includes(part.toLowerCase()) 
          ? <span key={i} className="bg-yellow-200 dark:bg-yellow-900/50 text-yellow-900 dark:text-yellow-200 font-bold px-1 rounded">{part}</span> 
          : part
      )}
    </span>
  );
};

export default function Verify() {
  const [userInfo, setUserInfo] = useState(null);
  
  // --- WIZARD STATE ---
  const [step, setStep] = useState(1);
  
  // Step 1: Opportunity
  const [opportunityType, setOpportunityType] = useState('Job');
  const [driveType, setDriveType] = useState('Off-Campus');
  const [roleTitle, setRoleTitle] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [locationStr, setLocationStr] = useState('');
  const [salary, setSalary] = useState('');
  
  // Step 2: Platform
  const [platform, setPlatform] = useState('');
  const [listingUrl, setListingUrl] = useState('');
  const [applyMethod, setApplyMethod] = useState('');
  
  // Step 3: Recruiter
  const [recruiterName, setRecruiterName] = useState('');
  const [recruiterEmail, setRecruiterEmail] = useState('');
  const [recruiterPhone, setRecruiterPhone] = useState('');
  const [contactMethod, setContactMethod] = useState('');
  
  // Step 4: Evidence
  const [evidenceFiles, setEvidenceFiles] = useState(null);
  const [fileData, setFileData] = useState(null);
  const [fileMimeType, setFileMimeType] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setEvidenceFiles(file.name);
      setFileMimeType(file.type);
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result.split(',')[1];
        setFileData(base64String);
      };
      reader.readAsDataURL(file);
    }
  };
  
  // --- EXISTING STATE ---
  const [loading, setLoading] = useState(false);
  const loadingMessages = [
    "Initializing 11-Point Verification Engine...",
    "Scanning description for manipulation...",
    "Matching salary with industry standards...",
    "Verifying recruiter domain age...",
    "Executing local NLP Knowledge Distillation...",
    "Cross-referencing live web data...",
    "Querying threat intelligence blacklist...",
    "Finalizing mathematical risk score..."
  ];
  const [loadingTextIndex, setLoadingTextIndex] = useState(0);
  
  useEffect(() => {
    let interval;
    if (loading) {
      interval = setInterval(() => {
        setLoadingTextIndex((prev) => (prev + 1) % loadingMessages.length);
      }, 2500); // Change text every 2.5 seconds
    } else {
      setLoadingTextIndex(0);
    }
    return () => clearInterval(interval);
  }, [loading]);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [history, setHistory] = useState([]);
  const [isDownloading, setIsDownloading] = useState(false);
  
  // Chat state
  const [chatHistory, setChatHistory] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [isChatting, setIsChatting] = useState(false);
  const chatEndRef = useRef(null);
  
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state?.result) {
      setResult(location.state.result);
      setCompanyName(location.state.result.companyName !== 'Not Provided' ? location.state.result.companyName : '');
      setJobDescription(location.state.result.jobDescription !== 'Not Provided' ? location.state.result.jobDescription : '');
    } else {
      // Reset the wizard if navigating to /verify without a specific result (e.g. clicking Sidebar link)
      setResult(null);
      setStep(1);
    }
  }, [location.state, location.pathname]);

  const fetchHistory = async () => {
    try {
      const res = await api.get('/verifications');
      setHistory(res.data);
    } catch (err) {
      console.error("Failed to fetch history:", err);
    }
  };

  useEffect(() => {
    const user = localStorage.getItem('userInfo');
    if (!user) {
      navigate('/login');
    } else {
      setUserInfo(JSON.parse(user));
      fetchHistory();
    }
  }, [navigate]);

  const handleVerify = async () => {
    if (!jobDescription.trim() && !companyName.trim() && !roleTitle.trim()) {
      setError('Please provide at least a job description, role, or company name.');
      return;
    }
    
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await api.post('/verifications/analyze', {
        opportunityType,
        driveType,
        roleTitle,
        companyName,
        jobDescription,
        location: locationStr, // Send as location to match backend schema plan
        salary,
        platform,
        listingUrl,
        applyMethod,
        recruiterName,
        recruiterEmail,
        recruiterPhone,
        contactMethod,
        fileData,
        fileMimeType
      });
      setResult(response.data);
      setChatHistory([]);
      fetchHistory();
    } catch (err) {
      setError(err.response?.data?.message || 'Error analyzing opportunity. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!chatInput.trim() || !result || isChatting) return;

    const userMsg = { role: 'user', parts: [{ text: chatInput }] };
    const newHistory = [...chatHistory, userMsg];
    
    setChatHistory(newHistory);
    setChatInput('');
    setIsChatting(true);

    try {
      const res = await api.post(`/verifications/${result._id}/chat`, {
        message: chatInput,
        chatHistory: chatHistory
      });

      const botMsg = { role: 'model', parts: [{ text: res.data.reply }] };
      setChatHistory([...newHistory, botMsg]);
    } catch (err) {
      console.error("Chat Error:", err);
      setChatHistory([...newHistory, { role: 'model', parts: [{ text: "Sorry, I couldn't process your request." }] }]);
    } finally {
      setIsChatting(false);
    }
  };

  // Auto-scroll chat to bottom
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatHistory, isChatting]);

  const handleDownloadPDF = async () => {
    if (!result || isDownloading) return;
    setIsDownloading(true);

    try {
      // Use html-to-image to capture the exact UI (including highlights)
      const element = document.getElementById('verify-report-content');
      const imgData = await toJpeg(element, { 
        quality: 1.0, 
        pixelRatio: 2,
        filter: (node) => !(node.hasAttribute && node.hasAttribute('data-html2canvas-ignore'))
      });
      
      const pdfWidth = 210; // A4 width in mm
      const pdfHeight = (element.offsetHeight * pdfWidth) / element.offsetWidth;
      
      // Create a single continuous page PDF that exactly fits the content
      const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: [pdfWidth, pdfHeight] });
      
      doc.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);

      const blob = doc.output('blob');
      
      try {
        if (window.showSaveFilePicker) {
          const handle = await window.showSaveFilePicker({
            suggestedName: 'TrustDefend_Report.pdf',
            types: [{
              description: 'PDF Document',
              accept: {'application/pdf': ['.pdf']},
            }],
          });
          const writable = await handle.createWritable();
          await writable.write(blob);
          await writable.close();
        } else {
          // Fallback for browsers without File System Access API
          const url = window.URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = 'TrustDefend_Report.pdf';
          document.body.appendChild(link);
          link.click();
          setTimeout(() => {
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
          }, 1000);
        }
      } catch (err) {
        // Ignore user cancellation
        if (err.name !== 'AbortError') {
          console.error("Save file error:", err);
        }
      }
    } catch (error) {
      console.error("Error generating PDF", error);
      alert("Error generating PDF: " + (error.message || error.toString()));
    } finally {
      setIsDownloading(false);
    }
  };

  const handlePublish = async (id) => {
    try {
      const res = await api.put(`/verifications/${id}/publish`);
      setResult(res.data.verification);
      setHistory(history.map(item => item._id === id ? res.data.verification : item));
    } catch (error) {
      console.error("Failed to publish", error);
    }
  };

  const truncateText = (text, maxLength) => {
    if (!text) return "None";
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + "...";
  };

  const steps = [
    { num: 1, label: 'Opportunity', icon: Layers },
    { num: 2, label: 'Platform', icon: Globe },
    { num: 3, label: 'Recruiter', icon: User },
    { num: 4, label: 'Evidence', icon: Upload },
    { num: 5, label: 'Review', icon: ClipboardCheck },
  ];

  if (!userInfo) return null;

  return (
    <div className="w-full transition-colors duration-200 min-h-screen pb-20">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {!result && !loading && (
          <div className="mb-10 text-center md:text-left">
            <h1 className="text-3xl md:text-4xl font-black text-brand-900 dark:text-white mb-2">Verify an Opportunity</h1>
            <p className="text-brand-500 dark:text-brand-400 text-lg">Complete the steps to generate a risk report.</p>
          </div>
        )}

        {!result && !loading && (
          <>
            {/* Stepper Progress Bar */}
            <div className="flex justify-between items-center mb-8">
              {steps.map((s, index) => {
                const Icon = s.icon;
                const isActive = step === s.num;
                const isCompleted = step > s.num;
                return (
                  <div key={s.num} className="flex-1 flex flex-col items-center relative group">
                    {/* Connecting Segment */}
                    {index < steps.length - 1 && (
                      <div 
                        className={`absolute top-6 left-[50%] h-[2px] hidden sm:block transition-colors ${
                          step > s.num ? 'bg-brand-900 dark:bg-white' : 'bg-brand-200 dark:bg-brand-800'
                        }`} 
                        style={{ marginLeft: '32px', width: 'calc(100% - 64px)' }}
                      ></div>
                    )}
                    
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all relative z-10 ${
                      isCompleted ? 'border-brand-900 dark:border-white bg-brand-900 dark:bg-white text-white dark:text-brand-900' :
                      isActive ? 'border-brand-900 dark:border-white bg-white dark:bg-brand-950 text-brand-900 dark:text-white' :
                      'border-brand-200 dark:border-brand-800 bg-white dark:bg-brand-950 text-brand-400 dark:text-brand-600'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={`text-xs font-bold mt-2 hidden sm:block ${
                      isActive || isCompleted ? 'text-brand-900 dark:text-white' : 'text-brand-400 dark:text-brand-500'
                    }`}>{s.label}</span>
                  </div>
                );
              })}
            </div>

            {/* Wizard Card */}
            <div className="bg-white dark:bg-brand-950 rounded-3xl shadow-sm border border-brand-200 dark:border-brand-900 p-6 md:p-10 animate-fade-in-up">
              
              {/* STEP 1: Opportunity */}
              {step === 1 && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <label className="block text-sm font-bold text-brand-700 dark:text-brand-300 mb-2">Opportunity type</label>
                    <div className="relative">
                      <select 
                        className="w-full appearance-none px-4 py-3 bg-white dark:bg-brand-900 border border-brand-200 dark:border-brand-800 text-brand-900 dark:text-white rounded-xl focus:ring-2 focus:ring-brand-900/20 focus:border-brand-900 outline-none transition-all cursor-pointer"
                        value={opportunityType}
                        onChange={(e) => setOpportunityType(e.target.value)}
                      >
                        <option value="Job">Job</option>
                        <option value="Internship">Internship</option>
                        <option value="Freelance Work">Freelance Work</option>
                        <option value="Remote Work">Remote Work</option>

                        <option value="Part-time Job">Part-time Job</option>
                        <option value="Other">Other</option>
                      </select>
                      <ChevronDown className="absolute right-4 top-3.5 w-5 h-5 text-brand-400 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-brand-700 dark:text-brand-300 mb-2">Drive Type *</label>
                    <div className="relative">
                      <select 
                        className="w-full appearance-none px-4 py-3 bg-white dark:bg-brand-900 border border-brand-200 dark:border-brand-800 text-brand-900 dark:text-white rounded-xl focus:ring-2 focus:ring-brand-900/20 focus:border-brand-900 outline-none transition-all cursor-pointer"
                        value={driveType}
                        onChange={(e) => setDriveType(e.target.value)}
                      >
                        <option value="Off-Campus">Off-Campus (Public Listing)</option>
                        <option value="On-Campus">On-Campus (University Drive)</option>
                      </select>
                      <ChevronDown className="absolute right-4 top-3.5 w-5 h-5 text-brand-400 pointer-events-none" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-brand-700 dark:text-brand-300 mb-2">Role / opportunity title *</label>
                    <input type="text" placeholder="e.g. Remote Data Entry Specialist" value={roleTitle} onChange={(e) => setRoleTitle(e.target.value)}
                      className="w-full px-4 py-3 bg-white dark:bg-brand-900 border border-brand-200 dark:border-brand-800 text-brand-900 dark:text-white rounded-xl outline-none focus:ring-2 focus:ring-brand-900/20 focus:border-brand-900 transition-all" />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-brand-700 dark:text-brand-300 mb-2">Company / organization *</label>
                    <input type="text" placeholder="e.g. Acme Corp" value={companyName} onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full px-4 py-3 bg-white dark:bg-brand-900 border border-brand-200 dark:border-brand-800 text-brand-900 dark:text-white rounded-xl outline-none focus:ring-2 focus:ring-brand-900/20 focus:border-brand-900 transition-all" />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-brand-700 dark:text-brand-300 mb-2">Description *</label>
                    <textarea rows={5} placeholder="Paste the opportunity description here..." value={jobDescription} onChange={(e) => setJobDescription(e.target.value)}
                      className="w-full px-4 py-3 bg-white dark:bg-brand-900 border border-brand-200 dark:border-brand-800 text-brand-900 dark:text-white rounded-xl outline-none focus:ring-2 focus:ring-brand-900/20 focus:border-brand-900 transition-all resize-y" />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-brand-700 dark:text-brand-300 mb-2">Location *</label>
                    <input type="text" placeholder="e.g. Remote / Bangalore" value={locationStr} onChange={(e) => setLocationStr(e.target.value)}
                      className="w-full px-4 py-3 bg-white dark:bg-brand-900 border border-brand-200 dark:border-brand-800 text-brand-900 dark:text-white rounded-xl outline-none focus:ring-2 focus:ring-brand-900/20 focus:border-brand-900 transition-all" />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-brand-700 dark:text-brand-300 mb-2">Salary / compensation *</label>
                    <input type="text" placeholder="e.g. ₹50,000 per month" value={salary} onChange={(e) => setSalary(e.target.value)}
                      className="w-full px-4 py-3 bg-white dark:bg-brand-900 border border-brand-200 dark:border-brand-800 text-brand-900 dark:text-white rounded-xl outline-none focus:ring-2 focus:ring-brand-900/20 focus:border-brand-900 transition-all" />
                  </div>
                </div>
              )}

              {/* STEP 2: Platform */}
              {step === 2 && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <label className="block text-sm font-bold text-brand-700 dark:text-brand-300 mb-2">Platform / source *</label>
                    <input type="text" placeholder="e.g. LinkedIn, Instagram, WhatsApp group" value={platform} onChange={(e) => setPlatform(e.target.value)}
                      className="w-full px-4 py-3 bg-white dark:bg-brand-900 border border-brand-200 dark:border-brand-800 text-brand-900 dark:text-white rounded-xl outline-none focus:ring-2 focus:ring-brand-900/20 focus:border-brand-900 transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-brand-700 dark:text-brand-300 mb-2">Listing URL *</label>
                    <input type="text" placeholder="https://..." value={listingUrl} onChange={(e) => setListingUrl(e.target.value)}
                      className="w-full px-4 py-3 bg-white dark:bg-brand-900 border border-brand-200 dark:border-brand-800 text-brand-900 dark:text-white rounded-xl outline-none focus:ring-2 focus:ring-brand-900/20 focus:border-brand-900 transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-brand-700 dark:text-brand-300 mb-2">How do you apply?</label>
                    <input type="text" placeholder="e.g. Online form, email, WhatsApp" value={applyMethod} onChange={(e) => setApplyMethod(e.target.value)}
                      className="w-full px-4 py-3 bg-white dark:bg-brand-900 border border-brand-200 dark:border-brand-800 text-brand-900 dark:text-white rounded-xl outline-none focus:ring-2 focus:ring-brand-900/20 focus:border-brand-900 transition-all" />
                  </div>
                </div>
              )}

              {/* STEP 3: Recruiter */}
              {step === 3 && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <label className="block text-sm font-bold text-brand-700 dark:text-brand-300 mb-2">Recruiter name</label>
                    <input type="text" placeholder="e.g. John Smith" value={recruiterName} onChange={(e) => setRecruiterName(e.target.value)}
                      className="w-full px-4 py-3 bg-white dark:bg-brand-900 border border-brand-200 dark:border-brand-800 text-brand-900 dark:text-white rounded-xl outline-none focus:ring-2 focus:ring-brand-900/20 focus:border-brand-900 transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-brand-700 dark:text-brand-300 mb-2">Recruiter email *</label>
                    <input type="email" placeholder="recruiter@company.com" value={recruiterEmail} onChange={(e) => setRecruiterEmail(e.target.value)}
                      className="w-full px-4 py-3 bg-white dark:bg-brand-900 border border-brand-200 dark:border-brand-800 text-brand-900 dark:text-white rounded-xl outline-none focus:ring-2 focus:ring-brand-900/20 focus:border-brand-900 transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-brand-700 dark:text-brand-300 mb-2">Recruiter phone</label>
                    <input type="text" placeholder="Optional" value={recruiterPhone} onChange={(e) => setRecruiterPhone(e.target.value)}
                      className="w-full px-4 py-3 bg-white dark:bg-brand-900 border border-brand-200 dark:border-brand-800 text-brand-900 dark:text-white rounded-xl outline-none focus:ring-2 focus:ring-brand-900/20 focus:border-brand-900 transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-brand-700 dark:text-brand-300 mb-2">Preferred contact method</label>
                    <input type="text" placeholder="e.g. Email, WhatsApp, Telegram" value={contactMethod} onChange={(e) => setContactMethod(e.target.value)}
                      className="w-full px-4 py-3 bg-white dark:bg-brand-900 border border-brand-200 dark:border-brand-800 text-brand-900 dark:text-white rounded-xl outline-none focus:ring-2 focus:ring-brand-900/20 focus:border-brand-900 transition-all" />
                  </div>
                </div>
              )}

              {/* STEP 4: Evidence */}
              {step === 4 && (
                <div className="space-y-6 animate-fade-in">
                  <label className="border-2 border-dashed border-brand-200 dark:border-brand-800 rounded-2xl p-12 text-center cursor-pointer hover:bg-brand-50 dark:hover:bg-brand-900/50 transition-colors block relative">
                    <input type="file" className="hidden" accept="image/png, image/jpeg, application/pdf" onChange={handleFileChange} />
                    <Upload className="w-8 h-8 mx-auto text-brand-400 dark:text-brand-500 mb-4" />
                    <h3 className="text-lg font-bold text-brand-900 dark:text-white mb-1">
                      {evidenceFiles ? evidenceFiles : 'Click to upload evidence (Optional)'}
                    </h3>
                    <p className="text-brand-500 dark:text-brand-400 text-sm">PDF, PNG, JPG • AI OCR will extract text automatically</p>
                  </label>
                </div>
              )}

              {/* STEP 5: Review */}
              {step === 5 && (
                <div className="space-y-8 animate-fade-in">
                  <h2 className="text-xl font-bold text-brand-900 dark:text-white border-b border-brand-100 dark:border-brand-900 pb-2">Review & submit</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8">
                    <div>
                      <span className="block text-xs font-bold text-brand-400 uppercase tracking-wider mb-1">Type</span>
                      <span className="text-brand-900 dark:text-white font-medium">{opportunityType || 'None'}</span>
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-brand-400 uppercase tracking-wider mb-1">Title</span>
                      <span className="text-brand-900 dark:text-white font-medium">{roleTitle || 'None'}</span>
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-brand-400 uppercase tracking-wider mb-1">Company</span>
                      <span className="text-brand-900 dark:text-white font-medium">{companyName || 'None'}</span>
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-brand-400 uppercase tracking-wider mb-1">Location</span>
                      <span className="text-brand-900 dark:text-white font-medium">{locationStr || 'None'}</span>
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-brand-400 uppercase tracking-wider mb-1">Salary</span>
                      <span className="text-brand-900 dark:text-white font-medium">{salary || 'None'}</span>
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-brand-400 uppercase tracking-wider mb-1">Platform</span>
                      <span className="text-brand-900 dark:text-white font-medium">{platform || 'None'}</span>
                    </div>
                    <div className="md:col-span-2">
                      <span className="block text-xs font-bold text-brand-400 uppercase tracking-wider mb-1">Listing URL</span>
                      <span className="text-brand-900 dark:text-white font-medium break-all">{listingUrl || 'None'}</span>
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-brand-400 uppercase tracking-wider mb-1">Recruiter Name</span>
                      <span className="text-brand-900 dark:text-white font-medium">{recruiterName || 'None'}</span>
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-brand-400 uppercase tracking-wider mb-1">Recruiter Email</span>
                      <span className="text-brand-900 dark:text-white font-medium">{recruiterEmail || 'None'}</span>
                    </div>
                    <div className="md:col-span-2">
                      <span className="block text-xs font-bold text-brand-400 uppercase tracking-wider mb-1">Description snippet</span>
                      <span className="text-brand-900 dark:text-brand-200 text-sm bg-brand-50 dark:bg-brand-900/50 p-3 rounded-lg block">
                        {truncateText(jobDescription, 120)}
                      </span>
                    </div>
                  </div>

                  <div className="bg-brand-50 dark:bg-brand-900/30 p-4 rounded-xl text-center">
                    <p className="text-brand-500 dark:text-brand-400 text-sm font-medium">Your report will be generated instantly using TrustDefend's AI risk engine.</p>
                  </div>

                  {error && (
                    <div className="p-4 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 rounded-xl text-sm font-medium border border-red-100 dark:border-red-900/30 flex items-start">
                      <AlertTriangle className="w-5 h-5 mr-2 flex-shrink-0" />
                      {error}
                    </div>
                  )}
                </div>
              )}

              {/* Wizard Navigation */}
              <div className="mt-10 pt-6 border-t border-brand-100 dark:border-brand-900 flex justify-between items-center">
                {step > 1 ? (
                  <button onClick={() => setStep(step - 1)} className="flex items-center font-bold text-brand-500 hover:text-brand-900 dark:text-brand-400 dark:hover:text-white transition-colors px-4 py-2">
                    <ArrowLeft className="w-5 h-5 mr-2" /> Back
                  </button>
                ) : <div></div>}

                {step < 5 ? (
                  <button 
                    onClick={() => {
                      if (step === 1 && (!roleTitle.trim() || !companyName.trim() || !jobDescription.trim() || !locationStr.trim() || !salary.trim())) return;
                      if (step === 2 && (!platform.trim() || !listingUrl.trim())) return;
                      if (step === 3 && (!recruiterEmail.trim())) return;
                      setStep(step + 1);
                    }} 
                    disabled={
                      (step === 1 && (!roleTitle.trim() || !companyName.trim() || !jobDescription.trim() || !locationStr.trim() || !salary.trim())) ||
                      (step === 2 && (!platform.trim() || !listingUrl.trim())) ||
                      (step === 3 && (!recruiterEmail.trim()))
                    }
                    className="bg-brand-900 dark:bg-white text-white dark:text-brand-900 px-6 py-3 rounded-xl font-bold hover:bg-brand-800 dark:hover:bg-brand-200 transition-all flex items-center shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next <ArrowRight className="w-5 h-5 ml-2" />
                  </button>
                ) : (
                  <button onClick={handleVerify} className="bg-brand-900 dark:bg-white text-white dark:text-brand-900 px-6 py-3 rounded-xl font-bold hover:bg-brand-800 dark:hover:bg-brand-200 transition-all flex items-center shadow-md">
                    <ShieldCheck className="w-5 h-5 mr-2" /> Generate Report
                  </button>
                )}
              </div>

            </div>
          </>
        )}

        {/* --- LOADING AND RESULT SCREEN --- */}
        {(loading || result) && (
          <div className="animate-fade-in">
            {/* Split layout exactly as it was originally for the result, or center it. We'll use the original split layout. */}
            <div className="flex flex-col lg:flex-row gap-8">
              
              {/* Result Column (Centered if no chat, otherwise left/right) */}
              <div className="lg:w-2/3 mx-auto space-y-6">
                {loading && (
                  <div className="h-full bg-white dark:bg-brand-950 border border-brand-200 dark:border-brand-900 rounded-3xl flex flex-col items-center justify-center p-12 text-center min-h-[400px] shadow-sm transition-colors">
                    <div className="w-16 h-16 border-4 border-brand-200 dark:border-brand-800 border-t-brand-900 dark:border-t-white rounded-full animate-spin mb-6"></div>
                    <h3 className="text-xl font-bold text-brand-800 dark:text-white animate-pulse">
                      {loadingMessages[loadingTextIndex]}
                    </h3>
                    <p className="text-brand-500 dark:text-brand-400 mt-2">Running TrustDefend hybrid-AI matrix...</p>
                  </div>
                )}

                {result && !loading && (
                  <div id="verify-report-content" className="bg-white dark:bg-brand-950 p-6 md:p-8 rounded-3xl shadow-xl border border-brand-200 dark:border-brand-900 transition-colors relative">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 border-b border-brand-100 dark:border-brand-900 pb-6">
                      <div>
                        <h2 className="text-2xl font-black text-brand-900 dark:text-white flex items-center">
                          Analysis Complete
                        </h2>
                        <p className="text-brand-500 dark:text-brand-400 text-sm mt-1">Generated by TrustDefend AI</p>
                      </div>
                      <div className="mt-4 md:mt-0 flex items-center bg-brand-50 dark:bg-brand-900 px-4 py-2 rounded-xl border border-brand-100 dark:border-brand-800">
                        <div className="text-sm font-bold text-brand-500 dark:text-brand-400 mr-3 uppercase tracking-wide">Risk Score</div>
                        <div className={`text-4xl font-black ${
                          result.riskScore < 30 ? 'text-green-500' :
                          result.riskScore < 70 ? 'text-yellow-500' :
                          'text-red-500'
                        }`}>
                          {result.riskScore}<span className="text-lg text-brand-400 dark:text-brand-500">/100</span>
                        </div>
                      </div>
                    </div>

                    {result.redFlags && result.redFlags.length > 0 && (
                      <div className="mb-6">
                        <h3 className="font-bold text-brand-800 dark:text-brand-200 flex items-center mb-3">
                          <AlertTriangle className="w-4 h-4 mr-2 text-red-500" /> Red Flags Identified
                        </h3>
                        <ul className="space-y-2">
                          {result.redFlags.map((flag, idx) => (
                            <li key={idx} className="flex items-start text-sm bg-red-50 dark:bg-red-900/10 text-red-700 dark:text-red-400 p-3 rounded-lg border border-red-100 dark:border-red-900/30">
                              <span className="mr-2 mt-0.5">•</span>
                              <HighlightKeywords text={flag} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    
                    {result.redFlags && result.redFlags.length === 0 && (
                      <div className="mb-6 bg-green-50 dark:bg-green-900/10 p-4 rounded-xl border border-green-100 dark:border-green-900/30 flex items-center">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
                        <span className="text-green-700 dark:text-green-400 font-medium text-sm">No major red flags were identified. However, always exercise caution.</span>
                      </div>
                    )}

                    <div className="mb-6">
                      <h3 className="font-bold text-brand-800 dark:text-brand-200 flex items-center mb-3">
                        <FileText className="w-4 h-4 mr-2 text-blue-500" /> Detailed Explanation
                      </h3>
                      <div className="bg-brand-50 dark:bg-brand-900/50 p-4 rounded-xl border border-brand-100 dark:border-brand-800/50 text-brand-700 dark:text-brand-300 text-sm leading-relaxed whitespace-pre-wrap">
                        <HighlightKeywords text={result.explanation} />
                      </div>
                    </div>

                    <div className="mb-8">
                      <h3 className="font-bold text-brand-800 dark:text-brand-200 mb-3">Recommended Actions</h3>
                      <ul className="space-y-2">
                        {result.recommendations?.map((rec, i) => (
                          <li key={i} className="flex items-start">
                            <CheckCircle className="w-4 h-4 mr-2 mt-0.5 text-brand-400 flex-shrink-0" />
                            <span className="text-sm text-brand-600 dark:text-brand-400"><HighlightKeywords text={rec} /></span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* AI Official Contact Retrieval Section */}
                    {result.officialContact && (
                      <div className="pt-8 border-t-2 border-brand-100 dark:border-brand-900 mb-8">
                        <h3 className="text-lg font-black text-brand-900 dark:text-white flex items-center mb-4 uppercase tracking-wide">
                          <Globe className="w-5 h-5 mr-3 text-indigo-500" /> Official Contact Information
                        </h3>
                        <div className={`p-4 rounded-lg border mb-4 ${result.riskScore >= 70 ? 'bg-red-50 dark:bg-red-900/10 border-red-200 dark:border-red-800' : 'bg-indigo-50 dark:bg-indigo-900/10 border-indigo-100 dark:border-indigo-800'}`}>
                          <p className={`text-sm font-medium ${result.riskScore >= 70 ? 'text-red-800 dark:text-red-300' : 'text-indigo-800 dark:text-indigo-300'}`}>
                            {result.riskScore >= 70 
                              ? "As we have detected this opportunity as high-risk or a potential scam, below are the official company reach-out contact details. Please use these to confirm the legitimacy of the offer directly with the real company." 
                              : "Our AI has retrieved the verified public contact details for this company. You can use these details to contact the company directly for any clarifications."}
                          </p>
                        </div>
                        <div className="space-y-3 bg-brand-50 dark:bg-brand-900/50 p-4 rounded-xl border border-brand-200 dark:border-brand-800">
                          <div className="flex justify-between items-center py-2 border-b border-brand-100 dark:border-brand-800">
                            <span className="text-brand-500 dark:text-brand-400 font-bold uppercase tracking-wider text-xs">Website</span>
                            <span className="text-brand-900 dark:text-white font-semibold text-right max-w-[60%] truncate">
                              {result.officialContact.website && !result.officialContact.website.includes('Not Found') ? (
                                <a href={result.officialContact.website.startsWith('http') ? result.officialContact.website : `https://${result.officialContact.website}`} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                                  {result.officialContact.website}
                                </a>
                              ) : 'Not Found'}
                            </span>
                          </div>
                          <div className="flex justify-between items-center py-2 border-b border-brand-100 dark:border-brand-800">
                            <span className="text-brand-500 dark:text-brand-400 font-bold uppercase tracking-wider text-xs">Email</span>
                            <span className="text-brand-900 dark:text-white font-semibold text-right max-w-[60%] truncate">
                              {result.officialContact.email && !result.officialContact.email.includes('Not Found') ? (
                                <a href={`mailto:${result.officialContact.email}`} className="text-blue-600 hover:underline">{result.officialContact.email}</a>
                              ) : 'Not Found'}
                            </span>
                          </div>
                          <div className="flex justify-between items-center py-2">
                            <span className="text-brand-500 dark:text-brand-400 font-bold uppercase tracking-wider text-xs">Phone</span>
                            <span className="text-brand-900 dark:text-white font-semibold text-right max-w-[60%]">
                              {result.officialContact.phone && !result.officialContact.phone.includes('Not Found') ? (
                                <a href={`tel:${result.officialContact.phone}`} className="text-blue-600 hover:underline">{result.officialContact.phone}</a>
                              ) : 'Not Found'}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    <div data-html2canvas-ignore className="mt-8 pt-6 border-t border-brand-100 dark:border-brand-900 flex justify-between items-center">
                      <button 
                        onClick={() => { setResult(null); setStep(1); }}
                        className="text-brand-500 hover:text-brand-900 dark:text-brand-400 dark:hover:text-white font-bold text-sm transition-colors"
                      >
                        Start New Verification
                      </button>
                      <div className="flex space-x-3">
                        <button 
                          type="button"
                          onClick={handleDownloadPDF}
                          disabled={isDownloading}
                          className="flex items-center space-x-2 px-4 py-2.5 rounded-xl font-bold text-sm transition-all bg-white dark:bg-brand-900 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-800 hover:bg-brand-50 dark:hover:bg-brand-800 disabled:opacity-50"
                        >
                          <Download className={`w-4 h-4 ${isDownloading ? 'animate-bounce' : ''}`} />
                          <span>{isDownloading ? 'Generating...' : 'Download PDF'}</span>
                        </button>
                        {result._id && (
                          <button 
                            onClick={() => handlePublish(result._id)}
                            className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl font-bold text-sm transition-all ${
                              result.isPublic 
                              ? 'bg-brand-100 dark:bg-brand-900 text-brand-700 dark:text-brand-300 hover:bg-brand-200 dark:hover:bg-brand-700' 
                              : 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/40 border border-blue-200 dark:border-blue-900/50'
                            }`}
                          >
                            <Globe className="w-4 h-4" />
                            <span>{result.isPublic ? 'Remove from Community Wall' : 'Publish to Community Wall'}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Column */}
              {result && !loading && (
                <div className="lg:w-1/3">
                  <div className="bg-white dark:bg-brand-950 rounded-3xl shadow-xl border border-brand-200 dark:border-brand-900 animate-fade-in flex flex-col overflow-hidden max-h-[600px] h-full sticky top-8 transition-colors">
                    <div className="p-4 border-b border-brand-100 dark:border-brand-900 bg-brand-50 dark:bg-brand-900/50 flex items-center">
                      <MessageSquare className="w-5 h-5 text-brand-500 mr-2" />
                      <h3 className="font-bold text-brand-800 dark:text-brand-200">Ask Follow-up Questions</h3>
                    </div>
                    
                    <div className="flex-1 p-4 overflow-y-auto bg-white dark:bg-brand-950 space-y-4 min-h-[300px]">
                      {chatHistory.length === 0 && (
                        <div className="h-full flex flex-col items-center justify-center text-brand-400 dark:text-brand-500 py-10">
                          <MessageSquare className="w-8 h-8 mb-2 opacity-50" />
                          <p className="text-sm text-center">Ask about specific red flags or what to do next.</p>
                        </div>
                      )}
                      {chatHistory.map((msg, idx) => (
                        <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                          <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                            msg.role === 'user' 
                              ? 'bg-brand-900 dark:bg-white text-white dark:text-brand-900 rounded-tr-sm font-medium' 
                              : 'bg-brand-50 dark:bg-brand-900 text-brand-800 dark:text-brand-200 rounded-tl-sm'
                          }`}>
                            {msg.parts[0].text}
                          </div>
                        </div>
                      ))}
                      {isChatting && (
                        <div className="flex justify-start">
                          <div className="bg-brand-50 dark:bg-brand-900 text-brand-800 dark:text-brand-200 p-3 rounded-2xl rounded-tl-sm text-sm flex space-x-1 items-center">
                            <div className="w-2 h-2 bg-brand-400 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-brand-400 rounded-full animate-bounce delay-75"></div>
                            <div className="w-2 h-2 bg-brand-400 rounded-full animate-bounce delay-150"></div>
                          </div>
                        </div>
                      )}
                      <div ref={chatEndRef} />
                    </div>

                    <div className="p-4 bg-white dark:bg-brand-950 border-t border-brand-100 dark:border-brand-900">
                      <form onSubmit={handleSendMessage} className="flex space-x-2">
                        <input
                          type="text"
                          className="flex-1 min-w-0 bg-brand-50 dark:bg-brand-900 border border-brand-200 dark:border-brand-800 text-brand-900 dark:text-white placeholder-brand-400 dark:placeholder-brand-500 rounded-xl px-4 py-2 focus:ring-2 focus:ring-brand-900/20 focus:border-brand-900 outline-none text-sm transition-all"
                          placeholder="Type your message..."
                          value={chatInput}
                          onChange={(e) => setChatInput(e.target.value)}
                          disabled={isChatting}
                        />
                        <button
                          type="submit"
                          disabled={isChatting || !chatInput.trim()}
                          className="bg-brand-900 dark:bg-white text-white dark:text-brand-950 p-2 md:px-4 rounded-xl hover:bg-brand-800 dark:hover:bg-brand-200 transition-all disabled:opacity-50 flex items-center justify-center flex-shrink-0"
                        >
                          <Send className="w-5 h-5" />
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
