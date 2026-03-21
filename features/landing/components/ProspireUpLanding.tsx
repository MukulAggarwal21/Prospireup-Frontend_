import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  Users,
  Globe,
  ArrowUpRight,
  CheckCircle,
  Play,
  Menu,
  X,
  ChevronDown,
  FileText,
  Calculator,
  Video,
  Percent,
  FilePlus,
  ArrowUp,
} from 'lucide-react';
import LoginSignupModal from './LoginSignupModal';
// In Next.js, static assets in public/ are referenced by their URL path
const logo = '/assets/logowithoutback.png';

const Section: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-10%" });

  return (
    <div ref={ref} className={`relative ${className}`}>
      <div className={`transition-opacity duration-1000 ${isInView ? 'opacity-100' : 'opacity-0'}`}>
        {children}
      </div>
    </div>
  );
};

interface ProspireUpLandingProps {
  onSignIn?: () => void;
}

const navItems = ['Home', 'About Us', 'Features', 'Journal', 'Tools', 'Contact Us'];

const ProspireUpLanding = ({ onSignIn }: ProspireUpLandingProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Smooth Parallax for Hero Text
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 400]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -200]);

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setShowScrollTop(latest > 500);
      setHasScrolled(latest > 50);
    })
  }, [scrollY]);

  return (
    <div className="bg-white min-h-screen text-slate-800 font-sans selection:bg-[#3b82f6] selection:text-white overflow-x-hidden">

      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[#3b82f6] origin-left z-[100]"
        style={{ scaleX }}
      />

      {/* Navigation: Minimal & Floating */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      >
        <div className={`w-full transition-all duration-300 ${hasScrolled ? 'px-3 md:px-5 py-2 bg-white/72 border-b border-slate-200/70 shadow-[0_10px_24px_-20px_rgba(15,23,42,0.35)] backdrop-blur-xl lg:bg-transparent lg:border-transparent lg:shadow-none lg:backdrop-blur-none' : 'px-3 md:px-5 py-2 bg-transparent border-transparent shadow-none backdrop-blur-none'}`}>
          <div className="flex items-center justify-between">

            {/* Logo */}
            <div className="flex gap-3">
              <img
                src={logo}
                alt="ProspireUp"
                className="h-16 md:h-20 w-auto object-contain"
              />
            </div>
          {/* <div className={`flex gap-3 transition-all duration-300 items-center rounded-xl border ${hasScrolled ? 'h-12 bg-white/80 backdrop-blur-md shadow-md border-slate-100 px-4' : 'h-auto border-transparent px-0'}`}>
              <img
                src={logo}
                alt="ProspireUp"
                className="h-20 w-auto object-contain transition-all duration-300"
              />
            </div> */}

            {/* Desktop Menu */}
            <div className={`hidden lg:flex items-center gap-7 transition-all duration-300 rounded-full ${hasScrolled ? 'px-6 py-2 border border-slate-200/80 bg-white shadow-[0_10px_22px_-18px_rgba(15,23,42,0.35)]' : 'px-6 py-2 border border-transparent bg-transparent shadow-none'}`}>
              {navItems.map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium hover:text-[#3b82f6] transition-colors uppercase tracking-widest text-slate-700">
                  {item}
                </a>
              ))}
            </div>

            {/* Mobile Menu & Actions */}
            <div className="flex items-center gap-4">
              <button
                onClick={onSignIn}
                className={`hidden lg:block px-5 py-1.5 rounded-full border hover:bg-black hover:text-white transition-all duration-300 text-sm font-medium uppercase tracking-wider text-slate-900 ${hasScrolled ? 'border-slate-200/80 bg-white' : 'border-slate-300/70 bg-transparent'}`}
              >
                Sign In
              </button>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`lg:hidden h-10 w-10 rounded-full border flex items-center justify-center text-slate-800 transition-all duration-300 ${hasScrolled ? 'border-slate-200/80 bg-white/65 backdrop-blur-md' : 'border-slate-300/80 bg-transparent backdrop-blur-none'}`}
                aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              >
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {isMenuOpen && (
            <div className="mt-3 lg:hidden rounded-3xl border border-white/80 bg-white/75 backdrop-blur-xl shadow-[0_16px_38px_-30px_rgba(15,23,42,0.38)] px-5 py-4">
              <div className="flex flex-col gap-4">
                {navItems.map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-sm font-medium uppercase tracking-widest text-slate-700 hover:text-[#3b82f6] transition-colors"
                  >
                    {item}
                  </a>
                ))}
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    onSignIn?.();
                  }}
                  className="mt-2 w-full px-6 py-3 rounded-full border border-slate-200 bg-white text-slate-900 hover:bg-black hover:text-white transition-all duration-300 text-sm font-medium uppercase tracking-wider"
                >
                  Sign In
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.nav>

      {/* HERO SECTION: The Statement */}
      <Section className="min-h-screen flex flex-col justify-center px-6 md:px-12 pt-32 relative overflow-hidden">
        {/* Background Imagery */}
        <div className="absolute top-0 right-0 w-[70vw] h-full overflow-hidden select-none pointer-events-none z-0">
          <motion.img
            style={{ scale: 1.2 }}
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
            className="w-full h-full object-cover"
            alt="Architecture"
          />
          {/* Seamless Blending Masks */}
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-white/50 to-white" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white" />
        </div >

        {/* <div className="max-w-[1800px] mx-auto w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 relative">
          <div className="lg:col-span-8">
            <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
              <div className="flex items-center gap-4 mb-6">
                <span className="h-[1px] w-12 bg-[#3b82f6]" />
                <span className="text-[#3b82f6] uppercase tracking-[0.3em] text-xs font-bold">The Gold Standard</span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-6xl md:text-8xl lg:text-[7rem] font-serif leading-[0.9] text-slate-900 mb-8"
            >
              Elite Finance <br />
              <span className="italic font-light text-slate-400">Re-imagined.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="text-xl text-slate-500 max-w-xl leading-relaxed mb-12"
            >
              The definitive ecosystem for Chartered Accountants and Finance Professionals to forge connections, secure premium roles, and dominate the market.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-6"
            >
              <button className="group relative bg-[#3b82f6] text-white px-8 py-4 rounded-none overflow-hidden">
                <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                <span className="relative z-10 group-hover:text-[#3b82f6] transition-colors flex items-center gap-3 font-bold uppercase tracking-wider text-sm">
                  Start Your Legacy <ArrowRight className="w-4 h-4" />
                </span>
              </button>
              <button className="flex items-center gap-3 px-8 py-4 border border-slate-200 hover:bg-slate-50 transition-colors text-sm font-bold uppercase tracking-wider text-slate-900 bg-white/80 backdrop-blur-md shadow-sm">
                <Play className="w-4 h-4 fill-slate-900" />
                Explore Ecosystem
              </button>
            </motion.div>
          </div>


        </div> */}

        {/* <div className="max-w-[1800px] mx-auto w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 relative">
  <div className="lg:col-span-8">
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <div className="flex items-center gap-4 mb-6">
        <span className="h-[1px] w-12 bg-[#3b82f6]" />
        <span className="text-[#3b82f6] uppercase tracking-[0.3em] text-xs font-bold">
          Built for Chartered Accountants
        </span>
      </div>
    </motion.div>

    <motion.h1
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.2 }}
      className="text-6xl md:text-8xl lg:text-[6rem] font-serif leading-[0.9] text-slate-900 mb-8"
    >
      The Professional Home <br />
      <span className="italic font-light text-slate-400">
        for Financial Experts. 
      </span>
    </motion.h1>

    <motion.p
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.4 }}
      className="text-xl text-slate-500 max-w-xl leading-relaxed mb-12"
    >
      Jobs, articleship, and freelancing — unified into one verified ecosystem
      designed exclusively for the CA community to grow careers with clarity,
      credibility, and control.
    </motion.p>

    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.6 }}
      className="flex flex-col sm:flex-row gap-6"
    >
      <button className="group relative bg-[#3b82f6] text-white px-8 py-4 rounded-none overflow-hidden">
        <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
        <span className="relative z-10 group-hover:text-[#3b82f6] transition-colors flex items-center gap-3 font-bold uppercase tracking-wider text-sm">
          Create Your CA Profile <ArrowRight className="w-4 h-4" />
        </span>
      </button>

      <button className="flex items-center gap-3 px-8 py-4 border border-slate-200 hover:bg-slate-50 transition-colors text-sm font-bold uppercase tracking-wider text-slate-900 bg-white/80 backdrop-blur-md shadow-sm">
        <Play className="w-4 h-4 fill-slate-900" />
        Explore Opportunities
      </button>
    </motion.div>
  </div>
</div> */}

        <div className="max-w-[1800px] mx-auto w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 relative">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="h-[1px] w-12 bg-[#3b82f6]" />
                <span className="text-[#3b82f6] uppercase tracking-[0.3em] text-[11px] font-bold">
                  Built for Chartered Accountants
                </span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-5xl md:text-7xl lg:text-[5.25rem] font-serif leading-[1] text-slate-900 mb-8"
            >
              The Professional Home <br />
              <span className="italic font-light text-slate-400">
                for Chartered Accountants.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="text-lg text-slate-500 max-w-xl leading-relaxed mb-12"
            >
              Jobs, articleship, and freelancing — unified into one verified ecosystem
              designed exclusively for the CA community to grow careers with clarity,
              credibility, and control.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-6"
            >
              <button className="group relative bg-[#3b82f6] text-white px-8 py-4 rounded-none overflow-hidden">
                <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                <span className="relative z-10 group-hover:text-[#3b82f6] transition-colors flex items-center gap-3 font-bold uppercase tracking-wider text-sm">
                  Create Your CA Profile <ArrowRight className="w-4 h-4" />
                </span>
              </button>

              <button className="flex items-center gap-3 px-8 py-4 border border-slate-200 hover:bg-slate-50 transition-colors text-sm font-bold uppercase tracking-wider text-slate-900 bg-white/80 backdrop-blur-md shadow-sm">
                <Play className="w-4 h-4 fill-slate-900" />
                Explore Opportunities
              </button>
            </motion.div>
          </div>
        </div>

        {/* Floating Stats Ticker */}
        {/* <div className="absolute bottom-12 right-0 left-0 border-t border-slate-100 bg-white/80 backdrop-blur-sm py-6 overflow-hidden">
          <div className="flex animate-scroll whitespace-nowrap gap-24 px-6">
            {[
              { label: "Active Roles", val: "2,450+" },
              { label: "Total Valuation", val: "$45M+" },
              { label: "Hiring Partners", val: "500+" },
              { label: "Avg. Salary Hike", val: "145%" },
              { label: "Community", val: "50k+" },
              { label: "Active Roles", val: "2,450+" },
              { label: "Total Valuation", val: "$45M+" },
              { label: "Hiring Partners", val: "500+" },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col">
                <span className="text-[10px] uppercase tracking-widest text-slate-400 mb-1">{stat.label}</span>
                <span className="text-2xl font-serif text-slate-900">{stat.val}</span>
              </div>
            ))}
          </div>
        </div> */}
      </Section >

      {/* SECTION 2: The Manifesto (Large Typography) */}
      < Section className="py-32 px-6 md:px-12 border-t border-slate-100 bg-[#FAFAFA]" >
        <div className="max-w-[1800px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-4">
            <span className="text-[#3b82f6] text-sm font-bold uppercase tracking-widest mb-4 block">01 — The Mission</span>
            <h2 className="text-4xl font-serif text-slate-900">Not just a job board. <br /> A career foundry.</h2>
          </div>
          <div className="lg:col-span-8">
            <p className="text-2xl md:text-4xl leading-tight text-slate-500 font-light">
              We built <span className="text-slate-900 font-serif italic">ProspireUp</span> because the standard wasn't high enough.
              In a world of generic platforms, we created a sanctuary for <span className="text-slate-900 border-b border-[#3b82f6]">excellence</span>.
              Whether you are a seasoned CA or an aspiring CMA, this is where your potential meets opportunity.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20">
              {['Verified', 'Encrypted', 'Premium', 'Global'].map((trait) => (
                <div key={trait} className="flex items-center gap-3 text-slate-500">
                  <CheckCircle className="w-5 h-5 text-[#3b82f6]" />
                  <span className="uppercase tracking-wider text-sm">{trait}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section >

      {/* SECTION 3: The Bento Ecosystem */}
      < Section className="py-32 px-6 md:px-12 bg-white" >
        <div className="max-w-[1800px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20">
            <div>
              <span className="text-[#3b82f6] text-sm font-bold uppercase tracking-widest mb-2 block">02 — The Ecosystem</span>
              <h2 className="text-5xl md:text-6xl font-serif text-slate-900">Construct Your Career</h2>
            </div>
            <button className="hidden md:flex items-center gap-2 text-slate-900 hover:text-[#3b82f6] transition-colors uppercase tracking-widest text-sm font-bold mt-8 md:mt-0">
              View All Features <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[400px]">
            {/* Card 1: Large Span */}
            <div className="md:col-span-2 relative group overflow-hidden rounded-2xl bg-white border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent z-10" />
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2600&auto=format&fit=crop"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                alt="Jobs"
              />
              <div className="absolute bottom-8 left-8 z-20">
                <Briefcase className="w-10 h-10 text-[#3b82f6] mb-4" />
                <h3 className="text-3xl font-serif text-slate-900 mb-2">Premium Opportunities</h3>
                <p className="text-slate-700 font-medium max-w-md">Access verified roles from the Big 4 and top Fortune 500 companies, curated specifically for finance professionals.</p>
              </div>
            </div>

            {/* Card 2: Vertical */}
            <div className="relative group overflow-hidden rounded-2xl bg-white border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl transition-all duration-500 p-8 flex flex-col justify-between">
              {/* Image Background */}
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/30 to-transparent z-10" />
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2600&auto=format&fit=crop"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                alt="Freelance"
              />
              <div className="absolute top-0 right-0 p-32 bg-[#3b82f6]/5 blur-[100px] rounded-full z-20" />
              <ArrowUpRight className="w-8 h-8 text-slate-900 self-end opacity-0 group-hover:opacity-100 transition-opacity duration-300 relative z-20" />
              <div className="relative z-20">
                <Globe className="w-10 h-10 text-emerald-600 mb-6" />
                <h3 className="text-2xl font-serif text-slate-900 mb-2">Freelance Hub</h3>
                <p className="text-sm text-slate-700 font-medium">Perform audits, tax filing, and consultation on your terms. Monetize your expertise.</p>
              </div>
            </div>

            {/* Card 3: Standard */}
            <div className="relative group overflow-hidden rounded-2xl bg-white border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl transition-all duration-500 p-8">
              {/* Image Background */}
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/30 to-transparent z-10" />
              <img
                src="https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=2600&auto=format&fit=crop"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                alt="Community"
              />

              <div className="h-full flex flex-col justify-end relative z-20">
                <Users className="w-10 h-10 text-purple-600 mb-6" />
                <h3 className="text-2xl font-serif text-slate-900 mb-2">Peer Network</h3>
                <p className="text-sm text-slate-700 font-medium">Connect with fellow CAs and mentors to share insights and opportunities.</p>
              </div>
            </div>

            {/* Card 4: Standard */}
            <div className="md:col-span-2 relative group overflow-hidden rounded-2xl bg-white border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl transition-all duration-500 flex flex-col md:flex-row items-stretch">

              {/* ================= LEFT SECTION ================= */}
              <div className="relative flex-1 p-10 overflow-hidden h-full flex items-center">

                {/* Background Image (FULL HEIGHT) */}
                <div className="absolute inset-0 z-0">
                  <img
                    src="https://images.unsplash.com/photo-1639322537231-2f206e06af84?q=80&w=2600&auto=format&fit=crop"
                    className="w-full h-full object-cover"
                    alt="Precision Analytics"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/70 to-white/30" />
                </div>

                {/* Left Content */}
                <div className="relative z-10 max-w-md">
                  <h3 className="text-3xl font-serif text-slate-900 mb-4">
                    Precision Tools
                  </h3>
                  <p className="text-slate-700 font-medium mb-6">
                    From Resume Scorers (ATS) to Salary Estimators. We provide the arsenal you need to win.
                  </p>
                  <button className="text-xs font-bold uppercase tracking-widest text-[#3b82f6] hover:text-[#2563eb] transition-colors">
                    Try Tools →
                  </button>
                </div>
              </div>

              {/* ================= RIGHT SECTION ================= */}
              <div className="w-full md:w-1/2 bg-slate-50/50 relative overflow-hidden flex items-center justify-center min-h-[300px]">

                {/* Radar Background */}
                <div className="absolute inset-0 flex items-center justify-center opacity-70">
                  <div className="w-80 h-80 border border-emerald-500/20 rounded-full animate-spin-slow border-t-emerald-500/60" />
                  <div className="absolute w-60 h-60 border border-blue-500/20 rounded-full animate-spin-reverse-slow border-b-blue-500/60" />
                  <div className="absolute w-40 h-40 border border-indigo-500/20 rounded-full" />
                </div>

                {/* Central Hub */}
                <div className="relative z-10 w-20 h-20 bg-white rounded-full border border-blue-100 flex items-center justify-center shadow-2xl shadow-blue-500/20">
                  <Briefcase className="w-8 h-8 text-blue-600" />
                </div>

                {/* ================= ORBIT CONTAINER ================= */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                  className="absolute w-[90%] h-[90%] md:w-[320px] md:h-[320px] rounded-full z-20 pointer-events-none"
                >

                  {/* 1️⃣ ATS Score (TOP) */}
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white border border-blue-50 p-3 rounded-xl flex items-center gap-3 shadow-xl whitespace-nowrap"
                  >
                    <div className="p-2 bg-blue-600 rounded-lg text-white">
                      <FileText size={16} />
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase text-slate-400 font-bold">
                        ATS Score
                      </span>
                      <span className="text-sm font-bold text-slate-900">92/100</span>
                    </div>
                  </motion.div>

                  {/* 2️⃣ Est Salary (TOP RIGHT) */}
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute top-[25%] right-0 translate-x-[20%] bg-white border border-emerald-50 p-3 rounded-xl flex items-center gap-3 shadow-xl whitespace-nowrap"
                  >
                    <div className="p-2 bg-emerald-600 rounded-lg text-white">
                      <Calculator size={16} />
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase text-slate-400 font-bold">
                        Est. Salary
                      </span>
                      <span className="text-sm font-bold text-slate-900">$145k</span>
                    </div>
                  </motion.div>

                  {/* 3️⃣ Mock Interview (BOTTOM RIGHT) */}
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-[15%] right-0 bg-white border border-purple-50 p-3 rounded-xl flex items-center gap-3 shadow-xl whitespace-nowrap"
                  >
                    <div className="p-2 bg-purple-600 rounded-lg text-white">
                      <Video size={16} />
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-slate-900">
                        Mock Interview
                      </span>
                      <span className="text-[9px] text-emerald-600 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                        Live Rec
                      </span>
                    </div>
                  </motion.div>

                  {/* 4️⃣ Tax Saved (BOTTOM LEFT) */}
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-[15%] left-0 bg-white border border-orange-50 p-3 rounded-xl flex items-center gap-3 shadow-xl whitespace-nowrap"
                  >
                    <div className="p-2 bg-orange-500 rounded-lg text-white">
                      <Percent size={16} />
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase text-slate-400 font-bold">
                        Tax Saved
                      </span>
                      <span className="text-sm font-bold text-slate-900">$4,200</span>
                    </div>
                  </motion.div>

                  {/* 5️⃣ Resume AI (TOP LEFT) */}
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute top-[25%] left-0 -translate-x-[20%] bg-white border border-pink-50 p-3 rounded-xl flex items-center gap-3 shadow-xl whitespace-nowrap"
                  >
                    <div className="p-2 bg-pink-500 rounded-lg text-white">
                      <FilePlus size={16} />
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase text-slate-400 font-bold">
                        Resume AI
                      </span>
                      <span className="text-sm font-bold text-slate-900">Formatted</span>
                    </div>
                  </motion.div>

                </motion.div>
              </div>
            </div>


          </div>
        </div>
      </Section >

      {/* SECTION 4: Social Proof / Logos */}
      < Section className="py-24 border-y border-slate-200 bg-[#FAFAFA]" >
        <div className="max-w-[1800px] mx-auto text-center">
          <p className="text-slate-400 uppercase tracking-[0.3em] text-xs font-bold mb-12">Trusted by the industry's best</p>
          <div className="flex flex-wrap justify-center gap-16 md:gap-32 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {['Deloitte', 'PwC', 'KPMG', 'EY', 'GrantThornton', 'BDO'].map(brand => (
              <span key={brand} className="text-3xl md:text-5xl font-serif font-bold text-slate-800 cursor-pointer hover:text-[#3b82f6] transition-colors">{brand}</span>
            ))}
          </div>
        </div>
      </Section >



      {/* Scroll to Top Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{
          opacity: showScrollTop ? 1 : 0,
          scale: showScrollTop ? 1 : 0.8,
          pointerEvents: showScrollTop ? 'auto' : 'none'
        }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 z-[100] w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center border border-slate-100 group"
      >
        <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none" viewBox="0 0 36 36">
          <path
            d="M18 2.0845
              a 15.9155 15.9155 0 0 1 0 31.831
              a 15.9155 15.9155 0 0 1 0 -31.831"
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="3"
          />
          <motion.path
            d="M18 2.0845
              a 15.9155 15.9155 0 0 1 0 31.831
              a 15.9155 15.9155 0 0 1 0 -31.831"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="3"
            style={{ pathLength: scrollYProgress }}
            strokeLinecap="round"
          />
        </svg>
        <ArrowUp className="w-5 h-5 text-slate-700 group-hover:text-blue-600 transition-colors" />
      </motion.button>

    </div >
  );
};

export default ProspireUpLanding;