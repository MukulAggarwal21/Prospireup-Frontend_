import React, { useState, useEffect } from 'react';
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from 'framer-motion';
import {
    Briefcase,
    Cpu,
    ShieldCheck,
    TrendingUp,
    Users,
    Building2,
    GraduationCap,
    FileCheck,
    ChevronRight,
    CheckCircle2,
    ArrowRight,
    Calculator,
    FileText,
    Video,
    Lock,
    Search,
    Star,
    CheckCircle,
    Crown,
    Gem,
    Sparkles
} from 'lucide-react';

// --- Seeded random to avoid hydration mismatches ---
function seededRandom(seed: number) {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
}

// --- Components ---

const Navbar = () => (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 transition-all duration-300">
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#3b82f6] flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/30">P</div>
            <span className="text-xl font-bold text-slate-900 font-[Georgia] tracking-tight">ProspireUp</span>
        </div>
        <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="px-5 py-2 text-sm font-bold text-white bg-slate-900 rounded-full hover:bg-[#3b82f6] transition-colors shadow-md hover:shadow-lg"
        >
            Join Waitlist
        </button>
    </nav>
);

const FloatingBackground = dynamic(
    () => import("./FloatingBackground"),
    { ssr: false }
);

const HeroSection = () => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
    const [message, setMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setStatus('error');
            setMessage('Please enter a valid email address.');
            setTimeout(() => {
                setStatus('idle');
                setMessage('');
            }, 3000);
            return;
        }

        setStatus('loading');
        setMessage('');

        try {
            // Import and use the email service
            const { handleWaitlistSignup } = await import('@/services/email.service');
            const result = await handleWaitlistSignup(email);

            if (result.success) {
                setStatus('success');
                setMessage(result.message || 'You\'re on the list! Check your inbox.');
                setEmail(''); // Clear the input

                // Reset after 5 seconds
                setTimeout(() => {
                    setStatus('idle');
                    setMessage('');
                }, 5000);
            } else {
                setStatus('error');
                setMessage(result.message || 'Something went wrong. Please try again.');

                setTimeout(() => {
                    setStatus('idle');
                    setMessage('');
                }, 4000);
            }
        } catch (error) {
            console.error('Waitlist signup error:', error);
            setStatus('error');
            setMessage('Connection error. Please check your internet and try again.');

            setTimeout(() => {
                setStatus('idle');
                setMessage('');
            }, 4000);
        }
    };

    return (
        <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-white">
            {/* Background Ambience - Balanced & Premium */}
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-50/60 via-white to-white" />

            {/* Subtle Golden Glow - Visible but Soft */}
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_30%,_var(--tw-gradient-stops))] from-amber-50/40 via-transparent to-transparent opacity-70" />

            {/* Elegant Floating Orbs - Slower & Softer */}
            <motion.div
                animate={{
                    x: [0, 30, 0],
                    y: [0, -30, 0],
                    opacity: [0.3, 0.5, 0.3]
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute top-[10%] left-[15%] w-[350px] h-[350px] bg-blue-100/30 rounded-full blur-[100px] pointer-events-none"
            />
            <motion.div
                animate={{
                    x: [0, -40, 0],
                    y: [0, 40, 0],
                    opacity: [0.2, 0.4, 0.2]
                }}
                transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2
                }}
                className="absolute bottom-[20%] right-[10%] w-[450px] h-[450px] bg-indigo-50/40 rounded-full blur-[120px] pointer-events-none"
            />
            {/* Client-only Floating Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                <FloatingBackground />
            </div>

            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.15] pointer-events-none mix-blend-overlay"></div>

            <div className="container mx-auto px-4 relative z-10 text-center">

                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="inline-flex items-center gap-2 px-3 py-1 mb-8 rounded-full bg-white/80 backdrop-blur-sm border border-slate-200/60 shadow-[0_2px_10px_rgba(0,0,0,0.02)]"
                >
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                    <span className="text-[11px] font-semibold text-slate-500 tracking-wider uppercase font-sans">Private Access Only</span>
                </motion.div>

                {/* Heading */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="text-4xl md:text-6xl lg:text-7xl font-[Georgia] text-slate-900 leading-[1.15] tracking-tight mb-6"
                >
                    The Ecosystem for <br />
                    <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-600 bg-[length:200%_auto] animate-gradient">
                        Elite Finance Minds
                    </span>
                </motion.h1>

                {/* Subtext */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-base md:text-lg text-slate-500 font-sans max-w-xl mx-auto mb-10 leading-relaxed font-light"
                >
                    A unified platform verified by FRN & CIN. Unlock premium jobs, articleships, and tools designed specifically for CAs, CSs, and CMAs.
                </motion.p>

                {/* Input Form */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="w-full max-w-sm mx-auto"
                >
                    <form onSubmit={handleSubmit} className="relative group">
                        {/* Glow effect under the form */}
                        <div className={`absolute -inset-0.5 rounded-full blur opacity-50 group-hover:opacity-75 transition duration-500 ${status === 'success' ? 'bg-gradient-to-r from-green-100 to-emerald-100' :
                            status === 'error' ? 'bg-gradient-to-r from-red-100 to-rose-100' :
                                'bg-gradient-to-r from-indigo-100 to-blue-100'
                            }`}></div>

                        <div className={`relative flex items-center bg-white rounded-full p-1.5 shadow-xl shadow-indigo-900/5 border transition-colors duration-300 ${status === 'success' ? 'border-green-200' :
                            status === 'error' ? 'border-red-200' :
                                'border-slate-100'
                            }`}>
                            <div className="pl-4 flex items-center pointer-events-none text-slate-400">
                                <FileText size={16} />
                            </div>
                            <input
                                type="email"
                                placeholder="name@firm.com"
                                className="flex-1 bg-transparent px-3 py-3 text-sm font-sans text-slate-900 placeholder:text-slate-400 focus:outline-none disabled:opacity-50"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                disabled={status === 'loading' || status === 'success'}
                            />
                            <button
                                type="submit"
                                disabled={status === 'loading' || status === 'success'}
                                className={`px-6 py-2.5 text-white text-sm font-medium rounded-full transition-all shadow-lg hover:shadow-xl active:scale-95 flex items-center gap-2 disabled:cursor-not-allowed ${status === 'success' ? 'bg-green-500 hover:bg-green-500' :
                                    status === 'error' ? 'bg-red-500 hover:bg-red-600' :
                                        status === 'loading' ? 'bg-slate-700' :
                                            'bg-slate-900 hover:bg-slate-800'
                                    }`}
                            >
                                {status === 'loading' ? (
                                    <>
                                        <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        <span>Joining...</span>
                                    </>
                                ) : status === 'success' ? (
                                    <>
                                        <CheckCircle size={15} />
                                        <span>Joined!</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Join</span>
                                        <ArrowRight size={13} />
                                    </>
                                )}
                            </button>
                        </div>
                    </form>

                    {/* Toast Notification */}
                    <AnimatePresence>
                        {message && (
                            <motion.div
                                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                transition={{ duration: 0.3 }}
                                className={`mt-4 px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-2 ${status === 'success'
                                    ? 'bg-green-50 text-green-700 border border-green-100'
                                    : 'bg-red-50 text-red-700 border border-red-100'
                                    }`}
                            >
                                {status === 'success' ? (
                                    <CheckCircle size={16} className="text-green-500 flex-shrink-0" />
                                ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-red-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                )}
                                <span>{message}</span>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <p className="mt-5 text-[10px] font-sans text-slate-400 font-medium tracking-wide uppercase">
                        Join 2,000+ Verified Professionals
                    </p>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 5, 0] }}
                transition={{ delay: 1, duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <div className="w-[1px] h-8 bg-gradient-to-b from-slate-300 to-transparent" />
            </motion.div>
        </section>
    );
};


const ProblemSolution = () => {
    const problems = [
        { title: "Fragmented Portals", desc: "Juggling 5 different sites for jobs, news, and tools." },
        { title: "Generic Listings", desc: "Irrelevant roles not matched to your qualification." },
        { title: "Zero Verification", desc: "Unverified recruiters and spam job posts." },
    ];

    const solutions = [
        { title: "Unified Ecosystem", desc: "Everything a finance professional needs in one place.", icon: <Cpu className="w-5 h-5 text-white" />, color: "bg-blue-500" },
        { title: "Role-Specific Flows", desc: "Curated paths for CAs, CSs, and CMAs.", icon: <Briefcase className="w-5 h-5 text-white" />, color: "bg-indigo-500" },
        { title: "FRN / CIN Verified", desc: "100% trust with verified corporate access.", icon: <ShieldCheck className="w-5 h-5 text-white" />, color: "bg-emerald-500" },
    ];

    return (
        <section className="py-24 bg-[#FAFAFA] border-y border-slate-100">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-16 items-center">

                    {/* Problem Side */}
                    <div className="relative group">
                        <h3 className="text-3xl font-[Georgia] text-slate-400 mb-8 italic">The Current Chaos</h3>
                        <div className="space-y-4">
                            {problems.map((item, idx) => (
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    key={idx}
                                    className="flex items-start gap-4 p-6 rounded-2xl bg-white border border-slate-100 shadow-sm opacity-70 group-hover:opacity-100 transition-all duration-300"
                                >
                                    <div className="w-2 h-2 mt-2 rounded-full bg-red-400" />
                                    <div>
                                        <h4 className="text-lg font-bold text-slate-700">{item.title}</h4>
                                        <p className="text-slate-500 text-sm mt-1">{item.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Solution Side */}
                    <div>
                        <h3 className="text-3xl font-[Georgia] text-slate-900 mb-8">ProspireUp <span className="text-[#3b82f6] italic">Changes the Game</span></h3>
                        <div className="space-y-4">
                            {solutions.map((item, idx) => (
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 + 0.2 }}
                                    key={idx}
                                    className="flex items-start gap-4 p-6 rounded-2xl bg-white border border-blue-100 shadow-lg shadow-blue-100/50 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-200/50 transition-all duration-300"
                                >
                                    <div className={`p-2.5 rounded-xl shadow-lg ${item.color}`}>
                                        {item.icon}
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-slate-900">{item.title}</h4>
                                        <p className="text-slate-500 text-sm mt-1">{item.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

const FeaturesBento = () => {
    return (
        <section className="py-32 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-20">
                    <span className="text-[#3b82f6] text-sm font-bold uppercase tracking-widest mb-4 block">The Ecosystem</span>
                    <h2 className="text-4xl md:text-6xl font-[Georgia] text-slate-900 mb-6">Built for the <span className="italic text-slate-400">Modern Professional</span></h2>
                    <p className="text-slate-500 max-w-2xl mx-auto text-lg">More than just a job board. A complete career operating system.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(250px,auto)]">
                    {/* Large Card - Jobs */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="md:col-span-2 row-span-2 bg-[#F8FAFC] border border-slate-100 rounded-[2rem] p-10 relative overflow-hidden group hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500"
                    >
                        <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-10 transition-opacity">
                            <Briefcase className="w-64 h-64 text-slate-900" />
                        </div>
                        <div className="relative z-10 h-full flex flex-col justify-end">
                            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-slate-200/50 text-[#3b82f6]">
                                <Briefcase className="w-7 h-7" />
                            </div>
                            <h3 className="text-3xl font-[Georgia] text-slate-900 mb-3">Premium Opportunities</h3>
                            <p className="text-slate-500 max-w-sm text-lg leading-relaxed">Access full-time roles, Articleships, and Industrial Training from top firms. Filter by confirmed FRN/CIN verification.</p>
                        </div>
                    </motion.div>

                    {/* Card - Freelance */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="bg-white border border-slate-100 rounded-[2rem] p-8 hover:border-indigo-100 hover:shadow-xl hover:shadow-indigo-100/50 transition-all duration-300 group"
                    >
                        <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center mb-4 text-indigo-600">
                            <TrendingUp className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">Freelance Execution</h3>
                        <p className="text-slate-500 text-sm">Real-world audit, taxation, and compliance projects with built-in payments.</p>
                    </motion.div>

                    {/* Card - Interviews */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="bg-white border border-slate-100 rounded-[2rem] p-8 hover:border-emerald-100 hover:shadow-xl hover:shadow-emerald-100/50 transition-all duration-300 group"
                    >
                        <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center mb-4 text-emerald-600">
                            <Video className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">Interview & Offers</h3>
                        <p className="text-slate-500 text-sm">Schedule, interview, and accept offers directly within the ecosystem.</p>
                    </motion.div>

                    {/* Wide Card - Tools */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="md:col-span-3 bg-slate-900 rounded-[2rem] p-10 flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden"
                    >
                        <div className="relative z-10 max-w-lg">
                            <div className="flex items-center gap-3 mb-4">
                                <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-indigo-500/30">POWER TOOLS</span>
                            </div>
                            <h3 className="text-3xl font-[Georgia] text-white mb-4">Tools to Accelerate Your Career</h3>
                            <p className="text-slate-400 text-lg">
                                Resume Scorer (ATS), Tax Calculator, Salary Estimator, and Mock Interviews.
                                <span className="text-white block mt-2">Everything you need to be market-ready.</span>
                            </p>
                        </div>

                        {/* Interactive Tools Visual */}
                        <div className="flex gap-4 relative z-10">
                            {[
                                { icon: <FileText className="w-6 h-6" />, label: "Resume Builder", color: "text-blue-400" },
                                { icon: <Calculator className="w-6 h-6" />, label: "Tax Calc", color: "text-emerald-400" },
                                { icon: <Search className="w-6 h-6" />, label: "ATS Scorer", color: "text-purple-400" },
                            ].map((tool, i) => (
                                <div key={i} className="w-28 h-28 rounded-2xl bg-white/10 border border-white/10 flex flex-col items-center justify-center gap-3 backdrop-blur-sm hover:scale-105 hover:bg-white/20 transition-all">
                                    <div className={`${tool.color} bg-white/5 p-2 rounded-xl`}>{tool.icon}</div>
                                    <span className="text-[11px] uppercase tracking-wide text-gray-300 font-bold text-center px-1">{tool.label}</span>
                                </div>
                            ))}
                        </div>

                        {/* Decor */}
                        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-indigo-600/30 rounded-full blur-[100px]" />
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/20 rounded-full blur-[80px]" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

const RoleBasedViews = () => {
    const [activeTab, setActiveTab] = useState(0);
    const roles = [
        {
            name: "For Professionals",
            users: ["Sutdents", "Semi-Qualified", "Members"], // Kept typo as in original request if needed, but fixed here: Students
            features: [
                "Access exclusive Articleship & Industrial training",
                "Freelance opportunities with secure payments",
                "ATS-proof resume builder & scorer",
                "Direct interview scheduling"
            ]
        },
        {
            name: "For Recruiters",
            users: ["CA Firms", "Corporates", "HR"],
            features: [
                "FRN / CIN verified company profile",
                "Unified dashboard for Jobs & Freelance",
                "Automated interview scheduling",
                "Access to pre-vetted finance talent"
            ]
        }
    ];

    return (
        <section className="py-24 bg-[#FAFAFA] relative border-t border-slate-100">
            <div className="max-w-5xl mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-[Georgia] text-slate-900 mb-6">Tailored for Every Role</h2>
                    <div className="inline-flex justify-center p-1.5 bg-white rounded-full border border-slate-200 shadow-sm">
                        {roles.map((role, idx) => (
                            <button
                                key={idx}
                                onClick={() => setActiveTab(idx)}
                                className={`px-8 py-3 rounded-full text-sm font-bold transition-all duration-300 ${activeTab === idx
                                    ? "bg-slate-900 text-white shadow-lg"
                                    : "text-slate-500 hover:text-slate-900 hover:bg-slate-50"
                                    }`}
                            >
                                {role.name}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-[2rem] p-8 md:p-12 relative overflow-hidden shadow-2xl shadow-slate-200/40">
                    <AnimatePresence mode='wait'>
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                            className="grid md:grid-cols-2 gap-12 items-center"
                        >
                            <div className="space-y-8">
                                <div>
                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {roles[activeTab].users.map((u, i) => (
                                            <span key={i} className="px-4 py-1.5 rounded-full bg-blue-50 text-[#3b82f6] text-xs font-bold border border-blue-100 uppercase tracking-wider">{u === "Sutdents" ? "Students" : u}</span>
                                        ))}
                                    </div>
                                    <h3 className="text-4xl font-[Georgia] text-slate-900 mb-4">
                                        {activeTab === 0 ? "Accelerate Your Career" : "Hire with Confidence"}
                                    </h3>
                                    <p className="text-slate-500 text-lg leading-relaxed">
                                        {activeTab === 0
                                            ? "Stop searching on generic portals. Build your profile, get skilled, and land the opportunities you deserve."
                                            : "Find the specific talent you need without the noise. Dedicated workflows for firms and industry leaders."
                                        }
                                    </p>
                                </div>
                                <ul className="space-y-4">
                                    {roles[activeTab].features.map((feature, i) => (
                                        <li key={i} className="flex items-center gap-4 text-slate-700 font-medium">
                                            <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                                                <CheckCircle2 className="w-4 h-4 text-green-600" />
                                            </div>
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="relative">
                                {/* Abstract UI Representation - Light Mode */}
                                <div className="aspect-[4/3] rounded-2xl bg-slate-50 border border-slate-200 p-6 flex flex-col gap-4 shadow-inner relative overflow-hidden">
                                    <div className="absolute inset-0 bg-grid-slate-200/[0.4] [mask-image:linear-gradient(to_bottom,white,transparent)]" />

                                    {/* Mock UI Elements */}
                                    <div className="w-full h-12 bg-white rounded-xl shadow-sm border border-slate-100 animate-pulse" />
                                    <div className="flex gap-4">
                                        <div className="w-1/3 h-32 bg-white rounded-xl shadow-sm border border-slate-100" />
                                        <div className="w-2/3 h-32 bg-white rounded-xl shadow-sm border border-slate-100" />
                                    </div>
                                    <div className="space-y-3 mt-auto">
                                        <div className="w-full h-3 bg-slate-200 rounded-full" />
                                        <div className="w-2/3 h-3 bg-slate-200 rounded-full" />
                                    </div>

                                    {/* Floating Badge */}
                                    <div className="absolute -bottom-4 -right-4 bg-slate-900 text-white px-5 py-4 rounded-2xl shadow-2xl flex items-center gap-3 font-bold z-10">
                                        <ShieldCheck className="w-6 h-6 text-[#3b82f6]" />
                                        {activeTab === 0 ? "Verified Offers" : "Verified Talent"}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
};

const TrustSection = () => (
    <section className="py-20 border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
            <h3 className="text-slate-400 text-xs font-bold tracking-[0.2em] uppercase mb-12">Verification Powering The Ecosystem</h3>
            <div className="grid md:grid-cols-3 gap-12 text-center">
                <div className="p-8 rounded-3xl bg-[#FAFAFA] border border-slate-50 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 group">
                    <div className="mx-auto w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-slate-900 mb-6 border border-slate-100 shadow-md group-hover:scale-110 transition-transform">
                        <Building2 className="w-8 h-8 text-blue-600" />
                    </div>
                    <h4 className="text-xl font-bold text-slate-900 mb-3">FRN / CIN Verified</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">Every firm and corporate is verified against official records before posting.</p>
                </div>
                <div className="p-8 rounded-3xl bg-[#FAFAFA] border border-slate-50 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 group">
                    <div className="mx-auto w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-slate-900 mb-6 border border-slate-100 shadow-md group-hover:scale-110 transition-transform">
                        <Lock className="w-8 h-8 text-indigo-600" />
                    </div>
                    <h4 className="text-xl font-bold text-slate-900 mb-3">Role-Based Access</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">Strict permission controls ensure students and partners see what's relevant.</p>
                </div>
                <div className="p-8 rounded-3xl bg-[#FAFAFA] border border-slate-50 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 group">
                    <div className="mx-auto w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-slate-900 mb-6 border border-slate-100 shadow-md group-hover:scale-110 transition-transform">
                        <FileCheck className="w-8 h-8 text-emerald-600" />
                    </div>
                    <h4 className="text-xl font-bold text-slate-900 mb-3">Audit-Ready Payments</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">Freelance work tracks approvals, payments, and invoices automatically.</p>
                </div>
            </div>
        </div>
    </section>
);

const FooterWaitlist = () => {
    return (
        <section className="py-32 relative overflow-hidden flex items-center justify-center flex-col text-center bg-slate-50 border-t border-slate-100">
            {/* Background Gradients */}
            <div className="absolute inset-0 bg-white" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-gradient-to-b from-blue-50/50 to-transparent rounded-full blur-[100px] pointer-events-none" />

            <div className="relative z-10 max-w-3xl px-6">
                <Star className="w-12 h-12 text-[#3b82f6] mx-auto mb-8 fill-[#3b82f6]" />
                <h2 className="text-5xl md:text-7xl font-[Georgia] text-slate-900 mb-8 tracking-tight">
                    Your Future in Finance <br /> <span className="italic text-slate-400">Starts Here.</span>
                </h2>
                <p className="text-xl text-slate-500 mb-12 max-w-xl mx-auto">
                    Be the first to experience the platform built for your ambition.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                    <button
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="px-10 py-5 bg-[#3b82f6] text-white font-bold text-lg rounded-full hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/40 hover:-translate-y-1"
                    >
                        Join Waitlist Now
                    </button>
                    <span className="text-slate-400 text-sm font-bold uppercase tracking-widest">Launching Soon</span>
                </div>
            </div>
        </section>
    );
};

export default function WaitlistPage() {
    return (
        <div className="min-h-screen bg-white text-slate-900 font-[Georgia] selection:bg-blue-100 selection:text-blue-900">
            <Navbar />
            <main>
                <HeroSection />
                <TrustSection />
                <ProblemSolution />
                <FeaturesBento />
                <RoleBasedViews />
                <FooterWaitlist />
            </main>
            <footer className="py-8 bg-white border-t border-slate-100 text-center text-slate-400 text-sm font-medium">
                <div className="flex items-center justify-center gap-2 mb-2">
                    <span className="font-bold text-slate-900">ProspireUp</span>
                    <span className="w-1 h-1 bg-slate-300 rounded-full" />
                    <span>© 2026</span>
                </div>
                <p>Designed for Finance Professionals</p>
            </footer>
        </div>
    );
}
