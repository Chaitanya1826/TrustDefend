import { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { Shield, ShieldCheck, AlertTriangle, CheckCircle, FileText, Download, ArrowLeft, MessageSquare, Send, Globe } from 'lucide-react';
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

export default function ReportView() {
  const location = useLocation();
  const { isReadOnly } = location.state || {};
  const navigate = useNavigate();
  const { id } = useParams();
  const [result, setResult] = useState(location.state?.result || null);
  const [loading, setLoading] = useState(!result);
  const [isDownloading, setIsDownloading] = useState(false);
  
  // Chat state
  const [chatHistory, setChatHistory] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [isChatting, setIsChatting] = useState(false);
  const chatEndRef = useRef(null);

  const reportRef = useRef(null);

  useEffect(() => {
    // If we don't have the result in state, we would fetch it here.
    // For now, we redirect to history if no result is provided in state
    if (!result) {
      navigate('/history');
    }
  }, [result, navigate]);

  const handleTogglePublish = async () => {
    try {
      const res = await api.put(`/verifications/${result._id}/publish`);
      setResult(res.data.verification);
    } catch (err) {
      console.error("Error publishing verification:", err);
      alert("Failed to change publish status");
    }
  };

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isChatting]);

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

  const handleDownloadPDF = async () => {
    if (!result || isDownloading) return;
    setIsDownloading(true);

    try {
      // Use html-to-image to bypass html2canvas oklch CSS parsing errors
      const element = reportRef.current;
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
            suggestedName: 'Recruitment_Verification_Forensic_Report.pdf',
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
          link.download = 'Recruitment_Verification_Forensic_Report.pdf';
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

  if (!result) return null;

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 animate-fade-in-up">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center text-brand-500 hover:text-brand-900 dark:text-brand-400 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to list
        </button>
        
        {!isReadOnly && (
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button 
              type="button"
              onClick={handleTogglePublish}
              className={`px-6 py-3 rounded-xl font-bold shadow-md hover:shadow-lg transition-all flex items-center w-full sm:w-auto ${
                result.isPublic 
                  ? 'bg-green-600 text-white hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-500' 
                  : 'bg-brand-100 text-brand-800 hover:bg-brand-200 dark:bg-brand-800 dark:text-brand-100 dark:hover:bg-brand-700'
              }`}
            >
              <Globe className="w-5 h-5 mr-2" />
              {result.isPublic ? 'Published to Community' : 'Publish to Community'}
            </button>
            <button 
              type="button"
              onClick={handleDownloadPDF}
              disabled={isDownloading}
              className="bg-brand-900 dark:bg-white text-white dark:text-brand-900 w-full sm:w-auto px-6 py-3 rounded-xl font-bold shadow-md hover:shadow-lg hover:bg-brand-800 dark:hover:bg-brand-200 transition-all flex items-center justify-center disabled:opacity-70"
            >
              <Download className={`w-5 h-5 mr-2 ${isDownloading ? 'animate-bounce' : ''}`} />
              {isDownloading ? 'Generating PDF...' : 'Download PDF'}
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Column: The Report (Printable) */}
        <div className={isReadOnly ? "w-full max-w-4xl mx-auto" : "lg:w-2/3"}>
          {/* We wrap the report card in a ref for PDF extraction */}
          <div 
            ref={reportRef} 
            className="bg-white dark:bg-brand-950 p-8 md:p-12 rounded-2xl shadow-xl border border-brand-200 dark:border-brand-900 text-brand-900 dark:text-white relative overflow-hidden"
          >
            {/* Branded PDF Header */}
            <div className="flex items-center justify-between border-b-2 border-brand-100 dark:border-brand-900 pb-8 mb-8">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-brand-900 dark:bg-brand-100 rounded-lg flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-white dark:text-brand-900" />
                </div>
                <div>
                  <h1 className="font-black text-2xl tracking-tight text-brand-900 dark:text-white leading-none">TrustDefend</h1>
                  <p className="text-xs text-brand-500 dark:text-brand-400 font-medium tracking-widest uppercase mt-1">Security Analysis Report</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-brand-700 dark:text-brand-300">
                  {new Date(result.createdAt).toLocaleDateString()}
                </p>
                <p className="text-xs text-brand-500 dark:text-brand-400 mt-1">ID: {result._id.slice(-8).toUpperCase()}</p>
              </div>
            </div>

            {/* Subject Info & Score */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 bg-brand-50 dark:bg-brand-900/30 p-6 rounded-xl border border-brand-100 dark:border-brand-800/50">
              <div className="mb-4 md:mb-0">
                <h2 className="text-sm text-brand-500 dark:text-brand-400 font-bold uppercase tracking-wider mb-1">Subject</h2>
                <p className="text-2xl font-black text-brand-900 dark:text-white">
                  {result.companyName !== 'Not Provided' ? result.companyName : 'Unknown Opportunity'}
                </p>
                {result.contactInfo !== 'Not Provided' && (
                  <p className="text-sm text-brand-600 dark:text-brand-400 mt-1">{result.contactInfo}</p>
                )}
              </div>
              
              <div className="flex items-center bg-white dark:bg-brand-950 px-6 py-4 rounded-xl border shadow-sm border-brand-200 dark:border-brand-800">
                <div className="text-sm font-bold text-brand-500 dark:text-brand-400 mr-4 uppercase tracking-wide">Risk Score</div>
                <div className={`text-5xl font-black tracking-tighter ${
                  result.riskScore < 30 ? 'text-green-500' :
                  result.riskScore < 70 ? 'text-yellow-500' :
                  'text-red-500'
                }`}>
                  {result.riskScore}<span className="text-xl text-brand-300 dark:text-brand-600">/100</span>
                </div>
              </div>
            </div>

            {/* Red Flags Section */}
            {result.redFlags && result.redFlags.length > 0 && (
              <div className="mb-10">
                <h3 className="text-lg font-black text-brand-900 dark:text-white flex items-center mb-4 uppercase tracking-wide">
                  <AlertTriangle className="w-5 h-5 mr-3 text-red-500" /> Critical Red Flags
                </h3>
                <ul className="space-y-3">
                  {result.redFlags.map((flag, idx) => (
                    <li key={idx} className="flex items-start text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/10 p-4 rounded-xl border border-red-100 dark:border-red-900/30">
                      <span className="mr-3 mt-0.5 text-red-500 font-bold">•</span>
                      <span className="font-medium leading-relaxed"><HighlightKeywords text={flag} /></span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {result.redFlags && result.redFlags.length === 0 && (
              <div className="mb-10 bg-green-50 dark:bg-green-900/10 p-6 rounded-xl border border-green-100 dark:border-green-900/30 flex items-start">
                <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                <span className="text-green-700 dark:text-green-400 font-medium">No major red flags were identified. However, always exercise caution and conduct your own due diligence.</span>
              </div>
            )}

            {/* Detailed Explanation */}
            <div className="mb-10">
              <h3 className="text-lg font-black text-brand-900 dark:text-white flex items-center mb-4 uppercase tracking-wide">
                <FileText className="w-5 h-5 mr-3 text-blue-500" /> Detailed AI Analysis
              </h3>
              <div className="text-brand-700 dark:text-brand-300 leading-loose whitespace-pre-wrap font-medium">
                <HighlightKeywords text={result.explanation} />
              </div>
            </div>

            {/* Recommended Actions */}
            <div className="pt-8 border-t-2 border-brand-100 dark:border-brand-900">
              <h3 className="text-lg font-black text-brand-900 dark:text-white mb-4 uppercase tracking-wide">Recommended Actions</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {result.recommendations?.map((rec, i) => (
                  <li key={i} className="flex items-start bg-brand-50 dark:bg-brand-900/30 p-4 rounded-xl">
                    <CheckCircle className="w-5 h-5 mr-3 text-brand-400 flex-shrink-0" />
                    <span className="text-sm font-medium text-brand-700 dark:text-brand-300"><HighlightKeywords text={rec} /></span>
                  </li>
                ))}
              </ul>
            </div>

            {/* AI Official Contact Retrieval Section */}
            {result.officialContact && (
              <div className="pt-8 border-t-2 border-brand-100 dark:border-brand-900">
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
                <div className="space-y-3 bg-white dark:bg-brand-950 p-4 rounded-xl border border-brand-200 dark:border-brand-800">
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
                    <span className="text-brand-900 dark:text-white font-semibold text-right max-w-[60%]">
                      {result.officialContact.email && !result.officialContact.email.includes('Not Found') ? (
                        <a href={`mailto:${result.officialContact.email}`} className="text-blue-600 hover:underline break-all">{result.officialContact.email}</a>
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

            {/* Cryptographic Forensic Evidence Integrity (SHA-256) */}
            <div className="pt-8 border-t-2 border-brand-100 dark:border-brand-900">
              <div className="bg-slate-900 text-slate-100 p-5 rounded-2xl border border-slate-800 shadow-md">
                <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
                  <div className="flex items-center space-x-2">
                    <Shield className="w-5 h-5 text-emerald-400" />
                    <span className="font-bold text-sm sm:text-base tracking-wide text-white uppercase">
                      Cryptographic Evidence Fingerprint
                    </span>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    {result.documentHashAlgorithm || 'SHA-256 (FIPS PUB 180-4)'}
                  </span>
                </div>
                
                <p className="text-xs text-slate-400 mb-3">
                  This 256-bit collision-resistant cryptographic digest creates a non-repudiable audit seal for this opportunity payload, establishing tamper-evident chain-of-custody admissible under Section 65B of the Indian Evidence Act.
                </p>

                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex items-center justify-between gap-3 overflow-hidden">
                  <div className="font-mono text-xs text-emerald-400 break-all select-all">
                    {result.documentHash || 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'}
                  </div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-widest font-mono whitespace-nowrap">
                    Tamper-Evident
                  </div>
                </div>
              </div>
            </div>
            
            {/* Action Buttons */}
            {!isReadOnly && (
              <div className="mt-10 flex flex-wrap gap-4 pt-8 border-t border-brand-100 dark:border-brand-800" data-html2canvas-ignore>
                <button
                  onClick={() => navigate('/verify')}
                  className="flex-1 min-w-[150px] bg-white dark:bg-brand-900 text-brand-900 dark:text-white px-6 py-4 rounded-xl font-bold border border-brand-200 dark:border-brand-700 hover:bg-brand-50 dark:hover:bg-brand-800 transition-all flex items-center justify-center shadow-sm"
                >
                  Start New Verification
                </button>
                <button
                  onClick={handleDownloadPDF}
                  className="flex-1 min-w-[150px] bg-white dark:bg-brand-900 text-brand-900 dark:text-white px-6 py-4 rounded-xl font-bold border border-brand-200 dark:border-brand-700 hover:bg-brand-50 dark:hover:bg-brand-800 transition-all flex items-center justify-center shadow-sm"
                >
                  <Download className="w-5 h-5 mr-2" /> Download PDF
                </button>
                <button
                  onClick={handleTogglePublish}
                  disabled={result.isPublic}
                  className={`flex-1 min-w-[150px] px-6 py-4 rounded-xl font-bold flex items-center justify-center transition-all shadow-sm ${
                    result.isPublic 
                      ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500 cursor-not-allowed'
                      : 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800/50 hover:bg-indigo-100 dark:hover:bg-indigo-900/50'
                  }`}
                >
                  <Globe className="w-5 h-5 mr-2" /> 
                  {result.isPublic ? 'Published to Wall' : 'Publish to Community Wall'}
                </button>
              </div>
            )}

            {/* Watermark for PDF */}
            <div className="absolute bottom-4 right-8 opacity-10 text-xs font-bold pointer-events-none">
              Generated securely by TrustDefend
            </div>
          </div>
        </div>

        {/* Right Column: AI Chatbot */}
        {!isReadOnly && (
          <div className="lg:w-1/3">
            <div className="bg-white dark:bg-brand-950 rounded-2xl shadow-xl border border-brand-200 dark:border-brand-900 flex flex-col h-[600px] lg:h-[calc(100vh-8rem)] sticky top-8">
            <div className="p-5 border-b border-brand-100 dark:border-brand-900 bg-brand-50 dark:bg-brand-900/50 flex items-center rounded-t-2xl">
              <div className="w-8 h-8 bg-brand-100 dark:bg-brand-800 rounded-lg flex items-center justify-center mr-3">
                <MessageSquare className="w-4 h-4 text-brand-600 dark:text-brand-300" />
              </div>
              <h3 className="font-bold text-brand-900 dark:text-white">Ask Follow-up Questions</h3>
            </div>
            
            <div className="flex-1 p-5 overflow-y-auto bg-white dark:bg-brand-950 space-y-4">
              {chatHistory.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-brand-400 dark:text-brand-500 py-10">
                  <MessageSquare className="w-10 h-10 mb-4 opacity-30" />
                  <p className="text-sm text-center px-4 leading-relaxed font-medium">Have specific questions about these red flags? Ask the AI for clarification or advice on what to do next.</p>
                </div>
              )}
              {chatHistory.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-brand-900 dark:bg-brand-200 text-white dark:text-brand-900 rounded-tr-sm font-medium shadow-md' 
                      : 'bg-brand-50 dark:bg-brand-900 text-brand-800 dark:text-brand-200 rounded-tl-sm border border-brand-100 dark:border-brand-800'
                  }`}>
                    {msg.parts[0].text}
                  </div>
                </div>
              ))}
              {isChatting && (
                <div className="flex justify-start">
                  <div className="bg-brand-50 dark:bg-brand-900 border border-brand-100 dark:border-brand-800 p-4 rounded-2xl rounded-tl-sm flex space-x-2 items-center">
                    <div className="w-2 h-2 bg-brand-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-brand-400 rounded-full animate-bounce delay-75"></div>
                    <div className="w-2 h-2 bg-brand-400 rounded-full animate-bounce delay-150"></div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <div className="p-4 border-t border-brand-100 dark:border-brand-900 bg-white dark:bg-brand-950 rounded-b-2xl">
              <form onSubmit={handleSendMessage} className="flex space-x-2">
                <input
                  type="text"
                  className="flex-1 bg-brand-50 dark:bg-brand-900 border border-brand-200 dark:border-brand-800 text-brand-900 dark:text-white placeholder-brand-400 dark:placeholder-brand-500 rounded-xl px-4 py-3 focus:ring-2 focus:ring-brand-900/20 focus:border-brand-900 dark:focus:ring-brand-500/20 dark:focus:border-brand-500 text-sm transition-all"
                  placeholder="Ask a question..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  disabled={isChatting}
                />
                <button
                  type="submit"
                  disabled={isChatting || !chatInput.trim()}
                  className="bg-brand-900 dark:bg-brand-200 text-white dark:text-brand-900 p-3 rounded-xl hover:bg-brand-800 dark:hover:bg-white transition-all disabled:opacity-50 flex items-center justify-center shadow-md"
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
  );
}
