import React from 'react';
import { ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full py-16 border-t border-brand-200 dark:border-brand-900/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="bg-[#1e2330] dark:bg-blue-600 p-1.5 rounded text-white">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="font-bold text-xl tracking-tight text-[#1e2330] dark:text-white">TrustDefend</span>
            </div>
            <p className="text-sm text-brand-500 dark:text-brand-400 max-w-sm leading-relaxed">
              TrustDefend helps you analyze career opportunities and detect risk before opportunity turns into loss.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-brand-900 dark:text-white mb-6">Company</h4>
            <ul className="space-y-4">
              <li><a href="#about" className="text-sm text-brand-500 dark:text-brand-400 hover:text-brand-900 dark:hover:text-white transition-colors">About Us</a></li>
              <li><a href="#contact" className="text-sm text-brand-500 dark:text-brand-400 hover:text-brand-900 dark:hover:text-white transition-colors">Contact</a></li>
              <li><a href="#features" className="text-sm text-brand-500 dark:text-brand-400 hover:text-brand-900 dark:hover:text-white transition-colors">Features</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-brand-900 dark:text-white mb-6">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm text-brand-500 dark:text-brand-400 hover:text-brand-900 dark:hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-sm text-brand-500 dark:text-brand-400 hover:text-brand-900 dark:hover:text-white transition-colors">Terms & Conditions</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-brand-200 dark:border-brand-900 flex flex-col md:flex-row items-center justify-between">
          <p className="text-sm text-brand-500 dark:text-brand-400 mb-4 md:mb-0">
            © 2026 TrustDefend. All rights reserved.
          </p>
          <p className="text-sm text-brand-500 dark:text-brand-400">
            Detect Risk Before Opportunity Turns Into Loss.
          </p>
        </div>

      </div>
    </footer>
  );
}
