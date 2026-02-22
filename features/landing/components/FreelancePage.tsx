import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, DollarSign, Clock, ShieldCheck, Briefcase, ChevronRight, Star } from 'lucide-react';

export default function FreelancePage() {
  const [activeTab, setActiveTab] = useState('assignments');

  const gigs = [
    { id: 1, title: "Statutory Audit - Mfg.", price: "₹45,000", duration: "3 Days", type: "Audit", tags: ["Immediate", "Remote"] },
    { id: 2, title: "GST Reconciliation", price: "₹12,000", duration: "1 Day", type: "Tax", tags: ["Urgent"] },
    { id: 3, title: "Project Financing Report", price: "₹85,000", duration: "1 Week", type: "Finance", tags: ["High Value"] },
    { id: 4, title: "Internal Control Review", price: "₹35,000", duration: "4 Days", type: "Audit", tags: ["Hybrid"] },
  ];

  return (
    <section className="bg-slate-50 py-32 px-6 md:px-12 border-t border-slate-200 overflow-hidden">
      <div className="max-w-[1800px] mx-auto">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-10">
          <div>
            <span className="text-emerald-500 uppercase tracking-[0.3em] text-xs font-bold mb-4 block flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Gig Marketplace
            </span>
            <h2 className="text-5xl md:text-7xl font-serif text-slate-900 leading-none">
              Your Expertise. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-700">Liquid Assets.</span>
            </h2>
          </div>
          <div className="max-w-md text-right md:text-left">
            <p className="text-xl text-slate-500 font-light leading-relaxed">
              Bypass the agency grind. Access a decentralized network of high-value, verified financial assignments scoped for professionals.
            </p>
          </div>
        </div>

        {/* Main Content Split */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">

          {/* Left: Interactive Dashboard Visual */}
          <div className="lg:col-span-7 relative group">
            {/* Background Gradients */}
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-3xl blur-2xl opacity-50 group-hover:opacity-70 transition-opacity duration-1000" />

            <div className="relative bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xl h-[600px] flex flex-col">

              {/* Dashboard Header */}
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white/40 backdrop-blur-md">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                    <span className="font-serif font-bold text-emerald-500">CA</span>
                  </div>
                  <div>
                    <h4 className="text-slate-900 font-bold text-sm">Dashboard</h4>
                    <span className="text-[10px] text-emerald-600 uppercase tracking-wider">Live &bull; Connected</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  {['Assignments', 'Invoices', 'Network'].map(tab => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab.toLowerCase())}
                      className={`px-4 py-2 rounded-full text-[10px] uppercase font-bold tracking-wider transition-all
                                                ${activeTab === tab.toLowerCase() ? 'bg-slate-900 text-white' : 'text-slate-500 hover:text-slate-900'}
                                            `}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dashboard Content Area */}
              <div className="flex-1 p-6 overflow-y-auto custom-scrollbar relative">
                {/* Stats Row */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-slate-50 rounded-xl p-5 border border-slate-100">
                    <span className="text-slate-500 text-[10px] uppercase tracking-wider block mb-2">This Month</span>
                    <span className="text-3xl font-serif text-slate-900">₹1.45L</span>
                    <div className="mt-2 text-[10px] text-emerald-600 flex items-center gap-1">
                      <ArrowUpRight className="w-3 h-3" /> +12% vs last month
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-emerald-100 to-white rounded-xl p-5 border border-emerald-100 relative overflow-hidden">
                    <div className="absolute right-0 top-0 p-16 bg-white/40 blur-3xl rounded-full"></div>
                    <span className="text-slate-500 text-[10px] uppercase tracking-wider block mb-2">Active Gigs</span>
                    <span className="text-3xl font-serif text-emerald-600">4</span>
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
                      className="group/item flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100 hover:bg-white hover:border-emerald-200 hover:shadow-lg transition-all cursor-pointer"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-slate-400 group-hover/item:text-emerald-600 transition-colors border border-slate-200">
                          <Briefcase className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="text-slate-900 font-medium text-sm mb-1">{gig.title}</h4>
                          <div className="flex gap-2">
                            {gig.tags.map(tag => (
                              <span key={tag} className="text-[10px] text-slate-500 bg-slate-100 px-2 py-0.5 rounded">{tag}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="block text-slate-900 font-bold font-serif">{gig.price}</span>
                        <span className="text-[10px] text-slate-500">{gig.duration}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Right: Feature Highlights */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="space-y-12">

              <div className="group">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform duration-500 shadow-sm">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-serif text-slate-900 group-hover:text-emerald-500 transition-colors">Zero Scope Creep</h3>
                </div>
                <p className="text-slate-500 leading-relaxed pl-16 border-l border-slate-200 ml-6 group-hover:border-emerald-500/50 transition-colors duration-500">
                  Every assignment is pre-vetted with locked deliverables. No endless revisions, no unpaid consulting. Just execution.
                </p>
              </div>

              <div className="group">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform duration-500 shadow-sm">
                    <DollarSign className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-serif text-slate-900 group-hover:text-emerald-500 transition-colors">Escrow Guaranteed</h3>
                </div>
                <p className="text-slate-500 leading-relaxed pl-16 border-l border-slate-200 ml-6 group-hover:border-emerald-500/50 transition-colors duration-500">
                  Funds are locked before you start. Payments are released instantly upon milestone completion. No follow-ups needed.
                </p>
              </div>

              <div className="group">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform duration-500 shadow-sm">
                    <Star className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-serif text-slate-900 group-hover:text-emerald-500 transition-colors">Elite Network</h3>
                </div>
                <p className="text-slate-500 leading-relaxed pl-16 border-l border-slate-200 ml-6 group-hover:border-emerald-500/50 transition-colors duration-500">
                  Access opportunities restricted to Verified CAs only. High-ticket corporate projects that never hit public job boards.
                </p>
              </div>

              <div className="pt-8 pl-16 ml-6">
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