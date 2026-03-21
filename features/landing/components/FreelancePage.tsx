import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, DollarSign, Clock, ShieldCheck, Briefcase, ChevronRight, Star } from 'lucide-react';

/**
 * FreelancePage — Responsive Strategy:
 * - Mobile: Single-column. Dashboard panel full-width, features below.
 * - Tablet (md): Dashboard starts narrowing. Tab buttons may wrap — using
 *   flex-wrap to handle it gracefully.
 * - Desktop (lg): 7/5 column split, full 600px dashboard card height.
 * - Dashboard height: fixed 600px on lg+, auto (min 400px) on smaller screens.
 * - Heading: text-4xl (mobile) → text-7xl (md+).
 * - Section padding: reduced on mobile.
 */
export default function FreelancePage() {
  const [activeTab, setActiveTab] = useState('assignments');

  const gigs = [
    { id: 1, title: "Statutory Audit - Mfg.", price: "₹45,000", duration: "3 Days", type: "Audit", tags: ["Immediate", "Remote"] },
    { id: 2, title: "GST Reconciliation", price: "₹12,000", duration: "1 Day", type: "Tax", tags: ["Urgent"] },
    { id: 3, title: "Project Financing Report", price: "₹85,000", duration: "1 Week", type: "Finance", tags: ["High Value"] },
    { id: 4, title: "Internal Control Review", price: "₹35,000", duration: "4 Days", type: "Audit", tags: ["Hybrid"] },
  ];

  return (
    <section className="bg-slate-50 py-20 sm:py-32 px-4 sm:px-6 md:px-12 border-t border-slate-200 overflow-hidden">
      <div className="max-w-[1800px] mx-auto">

        {/* Section Header — stack on mobile, row on md+ */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 sm:mb-24 gap-8 sm:gap-10">
          <div>
            <span className="text-emerald-500 uppercase tracking-[0.3em] text-xs font-bold mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Gig Marketplace
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-slate-900 leading-none">
              Your Expertise. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-700">Liquid Assets.</span>
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-base sm:text-xl text-slate-500 font-light leading-relaxed">
              Bypass the agency grind. Access a decentralized network of high-value, verified financial assignments scoped for professionals.
            </p>
          </div>
        </div>

        {/* Main Content Split — single col on mobile, 12-col grid on lg */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">

          {/* Left: Dashboard Visual */}
          <div className="lg:col-span-7 relative group">
            {/* Glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-3xl blur-2xl opacity-50 group-hover:opacity-70 transition-opacity duration-1000" />

            <div className="relative bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xl flex flex-col min-h-[400px] lg:h-[600px]">

              {/* Dashboard Header */}
              <div className="p-4 sm:p-6 border-b border-slate-100 flex items-center justify-between gap-4 bg-white/40 backdrop-blur-md flex-wrap">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 shrink-0">
                    <span className="font-serif font-bold text-emerald-500">CA</span>
                  </div>
                  <div>
                    <h4 className="text-slate-900 font-bold text-sm">Dashboard</h4>
                    <span className="text-[10px] text-emerald-600 uppercase tracking-wider">Live &bull; Connected</span>
                  </div>
                </div>
                {/* Tab buttons — wrap on small screens */}
                <div className="flex flex-wrap gap-2">
                  {['Assignments', 'Invoices', 'Network'].map(tab => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab.toLowerCase())}
                      className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[10px] uppercase font-bold tracking-wider transition-all
                        ${activeTab === tab.toLowerCase() ? 'bg-slate-900 text-white' : 'text-slate-500 hover:text-slate-900'}
                      `}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dashboard Content */}
              <div className="flex-1 p-4 sm:p-6 overflow-y-auto custom-scrollbar relative">
                {/* Stats Row */}
                <div className="grid grid-cols-2 gap-4 mb-6 sm:mb-8">
                  <div className="bg-slate-50 rounded-xl p-4 sm:p-5 border border-slate-100">
                    <span className="text-slate-500 text-[10px] uppercase tracking-wider block mb-2">This Month</span>
                    <span className="text-2xl sm:text-3xl font-serif text-slate-900">₹1.45L</span>
                    <div className="mt-2 text-[10px] text-emerald-600 flex items-center gap-1">
                      <ArrowUpRight className="w-3 h-3" /> +12% vs last month
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-emerald-100 to-white rounded-xl p-4 sm:p-5 border border-emerald-100 relative overflow-hidden">
                    <div className="absolute right-0 top-0 p-16 bg-white/40 blur-3xl rounded-full"></div>
                    <span className="text-slate-500 text-[10px] uppercase tracking-wider block mb-2">Active Gigs</span>
                    <span className="text-2xl sm:text-3xl font-serif text-emerald-600">4</span>
                    <div className="mt-2 text-[10px] text-slate-500">2 Pending Completion</div>
                  </div>
                </div>

                {/* List Header */}
                <div className="flex justify-between items-center mb-4">
                  <h5 className="text-slate-900 text-sm font-bold">New Opportunities</h5>
                  <button className="text-[10px] text-emerald-600 uppercase hover:text-emerald-800 transition-colors">View All</button>
                </div>

                {/* Gig List */}
                <div className="space-y-3">
                  {gigs.map((gig, i) => (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      key={gig.id}
                      className="group/item flex items-center justify-between p-3 sm:p-4 rounded-xl bg-slate-50 border border-slate-100 hover:bg-white hover:border-emerald-200 hover:shadow-lg transition-all cursor-pointer"
                    >
                      <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                        <div className="w-9 sm:w-10 h-9 sm:h-10 rounded-lg bg-white flex items-center justify-center text-slate-400 group-hover/item:text-emerald-600 transition-colors border border-slate-200 shrink-0">
                          <Briefcase className="w-4 sm:w-5 h-4 sm:h-5" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-slate-900 font-medium text-sm mb-1 truncate">{gig.title}</h4>
                          <div className="flex gap-2 flex-wrap">
                            {gig.tags.map(tag => (
                              <span key={tag} className="text-[10px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded">{tag}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="text-right shrink-0 ml-2">
                        <span className="block text-slate-900 font-bold font-serif text-sm">{gig.price}</span>
                        <span className="text-[10px] text-slate-500">{gig.duration}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Feature Highlights */}
          <div className="lg:col-span-5 flex flex-col justify-center mt-4 lg:mt-0">
            <div className="space-y-10 sm:space-y-12">

              <div className="group">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform duration-500 shadow-sm">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-serif text-slate-900 group-hover:text-emerald-500 transition-colors">Zero Scope Creep</h3>
                </div>
                <p className="text-slate-500 leading-relaxed pl-16 border-l border-slate-200 ml-6 group-hover:border-emerald-500/50 transition-colors duration-500 text-sm sm:text-base">
                  Every assignment is pre-vetted with locked deliverables. No endless revisions, no unpaid consulting. Just execution.
                </p>
              </div>

              <div className="group">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform duration-500 shadow-sm">
                    <DollarSign className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-serif text-slate-900 group-hover:text-emerald-500 transition-colors">Escrow Guaranteed</h3>
                </div>
                <p className="text-slate-500 leading-relaxed pl-16 border-l border-slate-200 ml-6 group-hover:border-emerald-500/50 transition-colors duration-500 text-sm sm:text-base">
                  Funds are locked before you start. Payments are released instantly upon milestone completion. No follow-ups needed.
                </p>
              </div>

              <div className="group">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform duration-500 shadow-sm">
                    <Star className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-serif text-slate-900 group-hover:text-emerald-500 transition-colors">Elite Network</h3>
                </div>
                <p className="text-slate-500 leading-relaxed pl-16 border-l border-slate-200 ml-6 group-hover:border-emerald-500/50 transition-colors duration-500 text-sm sm:text-base">
                  Access opportunities restricted to Verified CAs only. High-ticket corporate projects that never hit public job boards.
                </p>
              </div>

              <div className="pt-6 sm:pt-8 pl-16 ml-6">
                <button className="flex items-center gap-3 text-emerald-600 text-sm font-bold uppercase tracking-widest hover:gap-4 transition-all group/btn">
                  Start Earning <ArrowUpRight className="w-4 h-4 text-emerald-500 group-hover/btn:text-emerald-700 transition-colors" />
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}