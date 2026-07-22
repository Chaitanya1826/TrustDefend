import React from 'react';
import { Scan, FileText, Bell, Lock, Bot, Zap, Globe, BarChart2 } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: <Scan className="w-6 h-6 text-brand-600 dark:text-brand-300" />,
    title: "Rule-Based Risk Engine",
    description: "Advanced analysis modules score every opportunity from 0-100 with a clear breakdown of potential threats."
  },
  {
    icon: <FileText className="w-6 h-6 text-brand-600 dark:text-brand-300" />,
    title: "Transparent Reports",
    description: "Every report shows risk level, confidence, specific red flags, and concrete actionable recommendations."
  },
  {
    icon: <Globe className="w-6 h-6 text-blue-600 dark:text-blue-400" />,
    title: "Community Wall of Shame",
    description: "Browse verified scams published by other users to stay updated on the latest fraudulent companies."
  },
  {
    icon: <Bot className="w-6 h-6 text-brand-600 dark:text-brand-300" />,
    title: "TrustDefend Assistant",
    description: "An AI chat assistant that explains your scores, reports, red flags, and gives personalized safety tips."
  },
  {
    icon: <Lock className="w-6 h-6 text-brand-600 dark:text-brand-300" />,
    title: "Secure by Design",
    description: "JWT authentication, protected routes, and strict database access control keep your personal data private."
  },
  {
    icon: <BarChart2 className="w-6 h-6 text-brand-600 dark:text-brand-300" />,
    title: "User Impact Tracking",
    description: "Track your personal statistics, see how many scams you've caught, and view your average risk scores."
  },
  {
    icon: <Bell className="w-6 h-6 text-brand-600 dark:text-brand-300" />,
    title: "Smart Notifications",
    description: "Get alerted instantly when a verification completes or when a high-risk result is identified."
  },
  {
    icon: <Zap className="w-6 h-6 text-brand-600 dark:text-brand-300" />,
    title: "Fast & Reliable",
    description: "Comprehensive risk reports generate in under ten seconds so you can make decisions with confidence."
  }
];

export default function FeaturesSection() {
  return (
    <section id="features" className="w-full min-h-[100dvh] snap-start flex flex-col justify-center py-24 bg-white dark:bg-brand-950 border-y border-brand-100 dark:border-brand-900/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="text-sm font-bold text-brand-400 dark:text-brand-500 uppercase tracking-widest mb-4">
            Features
          </div>
          <h3 className="text-4xl font-bold text-brand-900 dark:text-white">
            Everything you need to verify with<br/>confidence
          </h3>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } }
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {features.map((feature, idx) => (
            <motion.div 
              key={idx} 
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
              }}
              className="bg-white dark:bg-brand-900 border border-brand-200 dark:border-brand-800 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-default"
            >
              <div className="w-12 h-12 bg-brand-50 dark:bg-brand-800 rounded-xl flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h4 className="text-lg font-bold text-brand-900 dark:text-white mb-2">{feature.title}</h4>
              <p className="text-sm text-brand-500 dark:text-brand-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
