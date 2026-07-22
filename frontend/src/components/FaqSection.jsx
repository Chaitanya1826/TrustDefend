import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    question: "What is TrustDefend?",
    answer: "TrustDefend is a platform designed to analyze job offers, internships, and freelance gigs to determine their legitimacy. We use a sophisticated analysis engine to identify red flags and give you a transparent risk score."
  },
  {
    question: "How is the risk score calculated?",
    answer: "Our engine analyzes the opportunity across 7 different modules, including language analysis, urgency detection, payment structures, and company verification. We aggregate these signals to produce a final score from 0 to 100."
  },
  {
    question: "What do the risk levels mean?",
    answer: "Scores under 40 are generally Safe. Scores between 40-70 are Suspicious and require caution. Scores over 70 are High Risk and likely fraudulent."
  },
  {
    question: "Is TrustDefend free to use?",
    answer: "Yes! The core analysis engine and community features are completely free to use to ensure everyone can protect themselves from opportunity fraud."
  },
  {
    question: "Do you store my evidence files?",
    answer: "No. We analyze the text and data you provide to generate the report, but we do not permanently store your raw sensitive evidence files."
  },
  {
    question: "Can TrustDefend guarantee an opportunity is safe?",
    answer: "While we catch the vast majority of scams, no system is perfect. TrustDefend provides an assessment based on known red flags, but you should always exercise your own judgment."
  }
];

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState(null);

  const toggleFaq = (idx) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="w-full min-h-[100dvh] snap-start flex flex-col justify-center py-24 bg-[#fafafa] dark:bg-brand-950 border-b border-brand-100 dark:border-brand-900/50">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto px-6 md:px-12"
      >
        <h2 className="text-4xl font-bold text-center text-brand-900 dark:text-white mb-16">FAQ</h2>
        
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              key={idx} 
              className="border-b border-brand-200 dark:border-brand-900 pb-4 overflow-hidden"
            >
              <button 
                onClick={() => toggleFaq(idx)}
                className="w-full flex items-center justify-between py-4 text-left focus:outline-none"
              >
                <span className="text-lg font-bold text-brand-800 dark:text-brand-200">{faq.question}</span>
                {openIdx === idx ? (
                  <ChevronUp className="w-5 h-5 text-brand-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-brand-400" />
                )}
              </button>
              
              <AnimatePresence>
                {openIdx === idx && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="pb-4 text-brand-500 dark:text-brand-400 leading-relaxed"
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
