import { useState, useEffect } from 'react';
import { Globe, Search, ShieldCheck, ArrowLeft, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ThemeToggle from '../components/ThemeToggle';
import api from '../api/axios';

export default function Community() {
  const [scams, setScams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRisk, setFilterRisk] = useState('All');
  const navigate = useNavigate();

  useEffect(() => {
    fetchCommunityScams();
  }, []);

  const fetchCommunityScams = async () => {
    try {
      const { data } = await api.get('/verifications/community');
      setScams(data);
    } catch (error) {
      console.error('Error fetching community scams:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredScams = scams.filter(scam => 
    (scam.companyName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    scam.jobDescription.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (filterRisk === 'All' || (filterRisk === 'High Risk' ? scam.riskScore > 70 : scam.riskScore <= 70))
  );

  return (
    <div className="min-h-screen bg-brand-50 dark:bg-brand-950 text-brand-900 dark:text-brand-100 font-sans transition-colors duration-200">


      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 px-4 py-1.5 rounded-full text-sm font-bold mb-6">
            <Globe className="w-4 h-4" />
            <span>Community Wall of Shame</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-brand-900 dark:text-white mb-6 tracking-tight leading-tight">
            Protecting Each Other <br /> From Fake Jobs
          </h1>
          <p className="text-lg text-brand-600 dark:text-brand-400">
            Browse real, verified scams submitted by the TrustDefend community. 
            If you see a company listed here with a high risk score, run the other way.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4 mb-10">
          <div className="flex-1 relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-brand-400 dark:text-brand-500" />
            </div>
            <input
              type="text"
              className="block w-full pl-11 pr-4 py-4 bg-white dark:bg-brand-950 border border-brand-200 dark:border-brand-900 rounded-2xl text-brand-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-900/20 dark:focus:ring-brand-500/20 transition-all font-medium shadow-sm"
              placeholder="Search for a company, email, or scam type..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex space-x-2">
            {['All', 'High Risk', 'Medium Risk'].map(filter => (
              <button
                key={filter}
                onClick={() => setFilterRisk(filter)}
                className={`px-6 py-4 rounded-2xl font-bold text-sm transition-all shadow-sm flex items-center justify-center ${
                  filterRisk === filter 
                  ? 'bg-brand-900 dark:bg-white text-white dark:text-brand-950' 
                  : 'bg-white dark:bg-brand-950 border border-brand-200 dark:border-brand-900 text-brand-600 dark:text-brand-300 hover:bg-brand-50 dark:hover:bg-brand-800'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="w-12 h-12 border-4 border-brand-200 dark:border-brand-900 border-t-slate-900 dark:border-t-white rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredScams.map((scam) => (
              <div 
                key={scam._id} 
                onClick={() => navigate(`/report/${scam._id}`, { state: { result: scam, isReadOnly: true } })}
                className="bg-white dark:bg-brand-950 rounded-2xl border border-brand-200 dark:border-brand-900 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col group cursor-pointer"
              >
                <div className="p-6 border-b border-brand-100 dark:border-brand-900 flex-1">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-bold text-xl text-brand-900 dark:text-white line-clamp-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {scam.companyName}
                    </h3>
                    <div className={`px-3 py-1 rounded-full text-xs font-bold border ${
                      scam.riskScore > 70 ? 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 border-red-200 dark:border-red-900' : 
                      'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400 border-yellow-200 dark:border-yellow-900'
                    }`}>
                      Score: {scam.riskScore}
                    </div>
                  </div>
                  <p className="text-brand-500 dark:text-brand-400 text-sm mb-4 line-clamp-3">
                    {scam.explanation}
                  </p>
                  
                  {scam.redFlags && scam.redFlags.length > 0 && (
                    <div className="mt-4 bg-brand-50 dark:bg-brand-900/50 p-4 rounded-2xl border border-brand-100 dark:border-brand-800/50">
                      <h4 className="font-bold text-brand-900 dark:text-brand-200 text-sm mb-2 flex items-center">
                        <AlertTriangle className="w-4 h-4 mr-2 text-red-500" /> Key Red Flags
                      </h4>
                      <ul className="space-y-1">
                        {scam.redFlags?.slice(0, 2).map((flag, i) => (
                          <li key={i} className="text-sm text-brand-600 dark:text-brand-400 flex items-start">
                            <span className="text-brand-400 dark:text-brand-500 mr-2 mt-0.5">•</span>
                            <span className="line-clamp-1">{flag}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                <div className="bg-brand-50 dark:bg-brand-950 px-6 py-4 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 rounded-full bg-brand-200 dark:bg-brand-900 flex items-center justify-center text-xs font-bold text-brand-600 dark:text-brand-400">
                      {scam.user?.name?.charAt(0) || '?'}
                    </div>
                    <span className="text-xs font-medium text-brand-500 dark:text-brand-400">Found by {scam.user?.name || 'Anonymous'}</span>
                  </div>
                  <span className="text-xs text-brand-400">{new Date(scam.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
            
            {filteredScams.length === 0 && !loading && (
              <div className="col-span-full py-20 text-center">
                <ShieldCheck className="w-16 h-16 text-brand-200 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-brand-700 mb-2">No scams found</h3>
                <p className="text-brand-500">Try a different search term or check back later.</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
