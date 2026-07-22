import { useState } from 'react';
import { ShieldCheck, ArrowRight, Search, Shield, Menu, X } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AboutSection from '../components/AboutSection';
import FeaturesSection from '../components/FeaturesSection';
import FaqSection from '../components/FaqSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import ThemeToggle from '../components/ThemeToggle';
import Hero3D from '../components/Hero3D';

export default function Home() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const userInfo = localStorage.getItem('userInfo');

  // Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="bg-white dark:bg-brand-950 font-sans text-brand-900 dark:text-brand-100 transition-colors duration-200">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full px-6 py-4 md:px-12 lg:px-24 flex items-center justify-between z-50 bg-white dark:bg-brand-950 backdrop-blur-md border-b border-brand-200/50 dark:border-brand-900/50 transition-colors duration-200">
        {/* Left: Logo */}
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => navigate('/')}>
          <div className="bg-[#1e2330] dark:bg-blue-600 p-1.5 rounded text-white">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-tight text-[#1e2330] dark:text-white">TrustDefend</span>
        </div>

        {/* Right: Desktop Links & Buttons */}
        <div className="flex items-center space-x-8">
          <div className="hidden lg:flex items-center space-x-6 text-sm font-medium text-brand-500 dark:text-brand-400">
            <a href="#home" className="hover:text-brand-900 dark:hover:text-white transition-colors">Home</a>
            <a href="#about" className="hover:text-brand-900 dark:hover:text-white transition-colors">About</a>
            <a href="#features" className="hover:text-brand-900 dark:hover:text-white transition-colors">Features</a>
            <a href="#faq" className="hover:text-brand-900 dark:hover:text-white transition-colors">FAQ</a>
            <a href="#contact" className="hover:text-brand-900 dark:hover:text-white transition-colors">Contact</a>
          </div>

          <div className="h-5 w-px bg-brand-200 dark:bg-brand-800"></div>

          <div className="flex items-center space-x-6 relative">
            <ThemeToggle />

            {userInfo ? (
              <button 
                onClick={() => navigate('/dashboard')} 
                className="hidden lg:flex items-center space-x-2 bg-[#1e2330] dark:bg-blue-600 text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-brand-800 dark:hover:bg-blue-700 transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
              >
                <span>Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <>
                <button 
                  onClick={() => navigate('/login')} 
                  className="hidden lg:block text-sm font-medium text-[#1e2330] dark:text-white hover:underline"
                >
                  Login
                </button>
                <button 
                  onClick={() => navigate('/signup')} 
                  className="hidden lg:block bg-[#1e2330] dark:bg-blue-600 text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-brand-800 dark:hover:bg-blue-700 transition-all shadow-sm hover:shadow-md hover:-translate-y-0.5"
                >
                  Get Started
                </button>
              </>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center space-x-4">
          <ThemeToggle />
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-brand-900 dark:text-white p-2">
            {mobileMenuOpen ? <X className="w-6 h-6"/> : <Menu className="w-6 h-6"/>}
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden absolute top-20 left-0 w-full bg-white dark:bg-brand-950 shadow-xl border-b border-brand-200 dark:border-brand-900 z-40 px-6 py-6"
        >
          <div className="flex flex-col space-y-4">
            <a href="#home" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-brand-900 dark:text-white">Home</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-brand-900 dark:text-white">About</a>
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-brand-900 dark:text-white">Features</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-brand-900 dark:text-white">FAQ</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium text-brand-900 dark:text-white">Contact</a>
            <div className="pt-4 border-t border-brand-200 dark:border-brand-900 flex flex-col space-y-4">
              {userInfo ? (
                <button onClick={() => navigate('/dashboard')} className="bg-[#1e2330] dark:bg-blue-600 text-white text-lg font-medium px-5 py-3 rounded-lg w-full text-center flex items-center justify-center space-x-2">
                  <span>Dashboard</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              ) : (
                <>
                  <button onClick={() => navigate('/login')} className="text-lg font-medium text-brand-900 dark:text-white text-left">Login</button>
                  <button onClick={() => navigate('/signup')} className="bg-[#1e2330] dark:bg-blue-600 text-white text-lg font-medium px-5 py-3 rounded-lg w-full text-center">Get Started</button>
                </>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* Hero Section */}
      <main id="home" className="w-full min-h-[100dvh] snap-start mx-auto px-6 md:px-12 lg:px-24 pt-32 pb-16 flex flex-col justify-center items-center relative z-10">
        <div className="max-w-7xl w-full flex flex-col lg:flex-row items-center gap-16">
        
        {/* Left Column: Content */}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } }
          }}
          className="lg:w-1/2 flex flex-col items-start space-y-8"
        >
          <motion.div variants={fadeUp} className="inline-flex items-center px-3 py-1.5 rounded-full bg-brand-100 dark:bg-brand-900 border border-brand-200 dark:border-brand-800 text-xs font-medium text-brand-500 dark:text-brand-300">
            <ShieldCheck className="w-3.5 h-3.5 mr-1.5" />
            Opportunity Verification Platform
          </motion.div>

          <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl lg:text-[64px] font-bold text-[#626871] dark:text-brand-100 leading-[1.1] tracking-tight">
            Detect Risk Before Opportunity Turns Into Loss
          </motion.h1>

          <motion.p variants={fadeUp} className="text-lg text-brand-500 dark:text-brand-400 max-w-lg leading-relaxed">
            Analyze jobs, internships, freelance gigs, scholarships and more. TrustDefend generates a transparent risk report in seconds — so you apply with confidence.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center gap-4 pt-2 w-full">
            <button 
              onClick={() => navigate('/signup')}
              className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-[#1e2330] dark:bg-blue-600 text-white px-6 py-3.5 rounded-lg font-medium hover:bg-brand-800 dark:hover:bg-blue-700 transition-all shadow-md hover:-translate-y-1 hover:shadow-lg"
            >
              <span>Get Started Free</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>

          {/* Statistics */}
          <motion.div variants={fadeUp} className="grid grid-cols-3 md:grid-cols-3 gap-8 pt-8 w-full border-t border-transparent mt-4">
            <div>
              <div className="text-3xl font-bold text-[#1e2330] dark:text-white">11</div>
              <div className="text-xs text-brand-400 mt-1 leading-tight">Risk Analysis<br/>Modules</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#1e2330] dark:text-white">~1m</div>
              <div className="text-xs text-brand-400 mt-1 leading-tight">Average Report<br/>Time</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#1e2330] dark:text-white">100%</div>
              <div className="text-xs text-brand-400 mt-1 leading-tight">Transparent<br/>Scoring</div>
            </div>
          </motion.div>

        </motion.div>

        {/* Right Column: Illustration */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="lg:w-1/2 w-full flex justify-center lg:justify-end relative"
        >
          {/* Subtle glow behind illustration */}
          <motion.div 
            animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-blue-500/20 dark:bg-blue-600/20 blur-[100px] rounded-full z-0 pointer-events-none"
          ></motion.div>
          
          <div className="relative z-10 w-full max-w-md">
            {/* Abstract Shield Base */}
            <motion.svg 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              viewBox="0 0 400 400" className="w-full h-auto drop-shadow-2xl"
            >
              <motion.path
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 2, ease: "easeOut" }}
                d="M200 50 L350 100 L350 250 C350 320 280 370 200 390 C120 370 50 320 50 250 L50 100 Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                className="text-blue-500/30 dark:text-blue-400/30"
              />
              <motion.path
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
                d="M200 60 L340 108 L340 248 C340 312 276 360 200 378 C124 360 60 312 60 248 L60 108 Z"
                className="fill-blue-50 dark:fill-brand-900 stroke-blue-200 dark:stroke-brand-800"
                strokeWidth="2"
              />
            </motion.svg>

            {/* Floating Elements */}
            {/* Floating Document */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute top-1/4 left-[30%] bg-white dark:bg-brand-800 p-5 rounded-xl shadow-2xl border border-gray-100 dark:border-brand-700 w-40 z-20"
            >
              {/* Document Skeleton Lines */}
              <div className="h-2.5 bg-gray-200 dark:bg-brand-600 rounded w-3/4 mb-4"></div>
              <div className="h-2 bg-gray-100 dark:bg-brand-700 rounded w-full mb-3"></div>
              <div className="h-2 bg-gray-100 dark:bg-brand-700 rounded w-5/6 mb-3"></div>
              <div className="h-2 bg-gray-100 dark:bg-brand-700 rounded w-4/6 mb-3"></div>
              <div className="h-2 bg-gray-100 dark:bg-brand-700 rounded w-full"></div>
            </motion.div>

            {/* Magnifying Glass / Scanner */}
            <motion.div
              animate={{ 
                x: [-10, 70, 10, -10],
                y: [0, 30, 60, 0]
              }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="absolute top-[22%] left-[25%] bg-blue-600/90 backdrop-blur-sm text-white p-3 rounded-full shadow-lg shadow-blue-500/50 z-30"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </motion.div>

            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.5, type: "spring" }}
              className="absolute bottom-1/4 left-1/3 bg-green-500 text-white px-4 py-2 rounded-full font-medium text-sm shadow-lg shadow-green-500/30 flex items-center gap-2 z-40"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              Verified Safe
            </motion.div>
          </div>
        </motion.div>
        </div>
      </main>

      <AboutSection />
      <FeaturesSection />
      <FaqSection />
      
      <div className="snap-start min-h-[100dvh] flex flex-col justify-end bg-white dark:bg-brand-950">
        <ContactSection />
        <Footer />
      </div>
    </div>
  );
}
