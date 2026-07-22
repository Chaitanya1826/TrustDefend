import React from 'react';
import { motion } from 'framer-motion';

export default function AboutSection() {
  return (
    <section id="about" className="w-full min-h-[100dvh] snap-start flex flex-col justify-center pt-24 pb-16 bg-[#fafafa] dark:bg-brand-950 border-t border-brand-200 dark:border-brand-900/50">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto px-6 md:px-12 lg:px-24 text-center"
      >
        <div className="text-sm font-bold text-brand-400 dark:text-brand-500 uppercase tracking-widest mb-4">
          About TrustDefend
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-brand-900 dark:text-white mb-8 leading-tight tracking-tight">
          Opportunity fraud is rising. <br className="hidden md:block"/> Your defense shouldn't be a guess.
        </h2>
        <p className="text-lg text-brand-600 dark:text-brand-400 leading-relaxed max-w-3xl mx-auto">
          Every day, students and professionals lose money and personal data to fake recruiters and bogus listings. TrustDefend gives you a structured, transparent way to evaluate any opportunity before you commit — turning gut feeling into a clear, explainable risk report.
        </p>
      </motion.div>
    </section>
  );
}
