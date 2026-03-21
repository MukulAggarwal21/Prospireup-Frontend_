import React from 'react';
import { Linkedin, Instagram, Twitter, Mail, Phone, Clock, ArrowRight } from 'lucide-react';

/**
 * Footer — Responsive Strategy:
 * - Mobile: Single column. Brand → nav columns stack.
 * - Tablet (sm): Nav columns go 2-col.
 * - Desktop (lg): 12-col grid, brand takes 5, nav cols take 7.
 * - Bottom bar: stacks on mobile, row on md+.
 * - Input+button row: remains horizontal (flex), input grows (flex-1).
 * - Section padding reduced on mobile.
 */
export default function Footer() {
  return (
    <footer className="bg-slate-50 text-slate-900 pt-16 sm:pt-24 border-t border-slate-200">
      {/* Main Footer Content */}
      <div className="max-w-[1800px] mx-auto px-4 sm:px-6 md:px-12 pb-12 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 lg:gap-24">

          {/* Left Section — Brand & Newsletter */}
          <div className="lg:col-span-5 space-y-10 sm:space-y-12">
            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-white font-serif font-bold text-2xl italic">P</span>
                </div>
                <span className="text-2xl font-serif font-bold text-slate-900">ProspireUp</span>
              </div>
              <p className="text-slate-500 text-base sm:text-lg font-light leading-relaxed max-w-md">
                The definitive professional ecosystem for Chartered Accountants. Verify your value, find your niche, and lead the future of finance.
              </p>
            </div>

            <div className="pt-6 sm:pt-8 border-t border-slate-200">
              <h3 className="text-xs font-bold uppercase tracking-widest mb-5 sm:mb-6 text-slate-900">Join the Inner Circle</h3>
              {/* Horizontal input row — flex keeps it in one line */}
              <div className="flex gap-0">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="bg-transparent border-b border-slate-300 py-3 sm:py-4 flex-1 min-w-0 focus:outline-none focus:border-slate-900 transition-colors placeholder-slate-400 text-sm"
                />
                <button className="py-3 sm:py-4 border-b border-slate-300 hover:text-[#3b82f6] transition-colors px-2">
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Section — Navigation Grid: 2-col on sm, 3-col on md */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8 sm:gap-12">

            {/* Column 1 */}
            <div>
              <h3 className="text-xs font-bold text-[#3b82f6] mb-6 sm:mb-8 uppercase tracking-widest">Platform</h3>
              <ul className="space-y-3 sm:space-y-4">
                {['Verified Jobs', 'Freelance Projects', 'Articleships', 'Talent Search'].map(link => (
                  <li key={link}>
                    <a href="#" className="text-slate-500 hover:text-slate-900 hover:translate-x-2 transition-all block text-sm">{link}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2 */}
            <div>
              <h3 className="text-xs font-bold text-[#3b82f6] mb-6 sm:mb-8 uppercase tracking-widest">Resources</h3>
              <ul className="space-y-3 sm:space-y-4">
                {['Salary Estimator', 'Resume Scorer', 'Tax Calculator', 'Career Blog'].map(link => (
                  <li key={link}>
                    <a href="#" className="text-slate-500 hover:text-slate-900 hover:translate-x-2 transition-all block text-sm">{link}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3 — spans full width on mobile when only 2 cols are set
                (col-span-2 to avoid orphan on 2-col grid) */}
            <div className="col-span-2 md:col-span-1">
              <h3 className="text-xs font-bold text-[#3b82f6] mb-6 sm:mb-8 uppercase tracking-widest">Connect</h3>
              <ul className="space-y-3 sm:space-y-4">
                <li className="flex items-center gap-3 text-slate-500 text-sm">
                  <Mail className="w-4 h-4 shrink-0" /> info@prospireup.com
                </li>
                <li className="flex items-center gap-3 text-slate-500 text-sm">
                  <Phone className="w-4 h-4 shrink-0" /> +91 844-333-7646
                </li>
                <li className="pt-4 flex gap-4">
                  <Linkedin className="w-5 h-5 text-slate-400 hover:text-slate-900 cursor-pointer transition-colors" />
                  <Twitter className="w-5 h-5 text-slate-400 hover:text-slate-900 cursor-pointer transition-colors" />
                  <Instagram className="w-5 h-5 text-slate-400 hover:text-slate-900 cursor-pointer transition-colors" />
                </li>
              </ul>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Bar — stacks on small screens, row on md+ */}
      <div className="bg-white py-6 sm:py-8 border-t border-slate-200">
        <div className="max-w-[1800px] mx-auto px-4 sm:px-6 md:px-12 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500 uppercase tracking-widest text-center sm:text-left">
          <p>© 2024 ProspireUp Inc.</p>
          <div className="flex gap-6 sm:gap-8">
            <a href="#" className="hover:text-slate-900 transition-colors">Privacy</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Terms</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}