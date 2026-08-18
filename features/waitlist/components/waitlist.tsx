import React, { useState } from 'react';
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from 'framer-motion';
import Image from "next/image";
import {
    Briefcase, Cpu, ShieldCheck, TrendingUp,
    Building2, FileCheck, CheckCircle2, ArrowRight,
    Calculator, FileText, Video, Lock, Search,
    CheckCircle, Sparkles, Users, Crown
} from 'lucide-react';

const FloatingBackground = dynamic(() => import("./FloatingBackground"), { ssr: false });

const accent = "#3b82f6";
const accentDark = "#2563eb";

// ━━━━━━━━━━━━━━━ NAVBAR ━━━━━━━━━━━━━━━
const Navbar = () => (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 sm:px-8 md:px-16 py-4 sm:py-5 bg-[#fafbff]/80 backdrop-blur-2xl">
        <div className="flex items-center gap-3"> <span className="text-lg sm:text-xl font-semibold tracking-tight" style={{ color: '#1a1a2e', fontFamily: 'Georgia, serif' }}> Prospire<span style={{ color: accent }}>Up</span> </span> </div>
        <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="px-4 sm:px-6 py-2 sm:py-2.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.15em] sm:tracking-[0.2em] rounded-full border-2 transition-all duration-300 hover:-translate-y-0.5 active:scale-95"
            style={{ borderColor: accent, color: accent }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = accent; e.currentTarget.style.color = '#fff'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = accent; }}
        >
            Join Waitlist
        </button>
    </nav>
);

// ━━━━━━━━━━━━━━━ HERO ━━━━━━━━━━━━━━━
const HeroSection = () => {
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState('idle');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setStatus('error'); setMessage('Please enter a valid email address.');
            setTimeout(() => { setStatus('idle'); setMessage(''); }, 3000); return;
        }
        setStatus('loading'); setMessage('');
        try {
            const { handleWaitlistSignup } = await import('@/features/blog/api/email.api');
            const result = await handleWaitlistSignup(email);
            if (result.success) {
                setStatus('success'); setMessage(result.message || 'Welcome to the list.'); setEmail('');
                setTimeout(() => { setStatus('idle'); setMessage(''); }, 5000);
            } else {
                setStatus('error'); setMessage(result.message || 'Something went wrong.');
                setTimeout(() => { setStatus('idle'); setMessage(''); }, 4000);
            }
        } catch {
            setStatus('error'); setMessage('Connection error. Please try again.');
            setTimeout(() => { setStatus('idle'); setMessage(''); }, 4000);
        }
    };

    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden" style={{ background: '#fafbff' }}>
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                <FloatingBackground />
            </div>

            {/* Thin decorative line */}
            <div className="absolute top-[72px] left-0 right-0 h-px" style={{ background: `linear-gradient(to right, transparent, ${accent}18, transparent)` }} />

            <div className="relative z-10 text-center px-5 sm:px-6 max-w-3xl mx-auto pt-24 sm:pt-28">
                {/* Minimal badge */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="inline-flex items-center gap-2 mb-8 sm:mb-12"
                >
                    <div className="w-px h-4" style={{ background: accent }} />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.35em]" style={{ color: accent }}>
                        Exclusive Invitation
                    </span>
                    <div className="w-px h-4" style={{ background: accent }} />
                </motion.div>

                {/* Heading */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.1 }}
                    className="leading-[1.1] mb-6 sm:mb-8"
                    style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                >
                    <span className="block text-[2.5rem] sm:text-5xl md:text-7xl lg:text-[4.5rem] font-normal" style={{ color: '#1a1a2e' }}>
                        The Premier
                    </span>
                    <span className="block text-[2.5rem] sm:text-5xl md:text-7xl lg:text-[4.5rem] font-normal italic mt-1 sm:mt-2" style={{ color: accent }}>
                        Finance Ecosystem
                    </span>
                </motion.h1>

                {/* Separator */}
                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="w-16 h-px mx-auto mb-8"
                    style={{ background: accent, transformOrigin: 'center' }}
                />

                {/* Subtext */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-sm sm:text-base md:text-lg max-w-lg mx-auto mb-10 sm:mb-14 leading-relaxed px-2 sm:px-0"
                    style={{ color: '#6b6b7b' }}
                >
                    A verified platform for CAs, CSs & CMAs — where premium opportunities
                    meet the professionals who deserve them.
                </motion.p>

                {/* Email Form */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="w-full max-w-sm mx-auto"
                >
                    <form onSubmit={handleSubmit}>
                        <div className="flex flex-col gap-3">
                            <input
                                type="email" placeholder="Your email address"
                                className="w-full px-5 py-4 text-sm text-center rounded-none border-b-2 bg-transparent focus:outline-none transition-colors duration-300 placeholder:tracking-wide"
                                style={{
                                    color: '#1a1a2e',
                                    borderColor: status === 'error' ? '#dc2626' : status === 'success' ? '#16a34a' : '#d4d4d8',
                                    letterSpacing: '0.05em',
                                }}
                                onFocus={(e) => { if (status === 'idle') e.currentTarget.style.borderColor = accent; }}
                                onBlur={(e) => { if (status === 'idle') e.currentTarget.style.borderColor = '#d4d4d8'; }}
                                value={email} onChange={(e) => setEmail(e.target.value)} required
                                disabled={status === 'loading' || status === 'success'}
                            />
                            <button type="submit" disabled={status === 'loading' || status === 'success'}
                                className="w-full py-4 text-xs font-bold uppercase tracking-[0.25em] rounded-none transition-all duration-300 flex items-center justify-center gap-3 disabled:cursor-not-allowed hover:opacity-90 active:scale-[0.98]"
                                style={{
                                    background: status === 'success' ? '#16a34a' : status === 'error' ? '#dc2626' : accent,
                                    color: '#fff',
                                }}
                            >
                                {status === 'loading' ? (
                                    <><svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg> Joining...</>
                                ) : status === 'success' ? (
                                    <><CheckCircle size={14} /> Welcome Aboard</>
                                ) : (
                                    <>Request Early Access <ArrowRight size={14} /></>
                                )}
                            </button>
                        </div>
                    </form>
                    <AnimatePresence>
                        {message && (
                            <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }}
                                className="mt-4 text-xs font-medium text-center tracking-wide"
                                style={{ color: status === 'success' ? '#16a34a' : '#dc2626' }}
                            >
                                {message}
                            </motion.p>
                        )}
                    </AnimatePresence>

                    <p className="mt-8 text-[10px] uppercase tracking-[0.3em] font-medium" style={{ color: '#b0b0b8' }}>
                        2,000+ professionals · FRN verified · Free access
                    </p>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.4, y: [0, 5, 0] }} transition={{ delay: 2, duration: 3, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
            >
                <div className="w-px h-12" style={{ background: `linear-gradient(to bottom, ${accent}, transparent)` }} />
            </motion.div>
        </section>
    );
};

// ━━━━━━━━━━━━━━━ MARQUEE ━━━━━━━━━━━━━━━
const MarqueeStrip = () => {
    const items = ["FRN Verified", "CIN Verified", "Premium Jobs", "Articleships", "Freelance Projects", "Career Tools", "Mock Interviews", "Resume Scorer"];
    return (
        <div className="py-6 overflow-hidden border-y" style={{ borderColor: '#e8eaf0', background: '#f4f5fb' }}>
            <div className="flex animate-[marquee_30s_linear_infinite] w-max">
                {[...items, ...items].map((item, i) => (
                    <span key={i} className="flex items-center gap-6 px-6">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.25em]" style={{ color: '#9a9aa8' }}>{item}</span>
                        <span className="w-1 h-1 rounded-full" style={{ background: accent }} />
                    </span>
                ))}
            </div>
        </div>
    );
};

// ━━━━━━━━━━━━━━━ PHILOSOPHY ━━━━━━━━━━━━━━━
const PhilosophySection = () => {
    const pillars = [
        { number: "01", title: "Verification", desc: "Every firm and corporate verified against FRN & CIN government records. Zero spam, zero fraud.", icon: <ShieldCheck className="w-5 h-5" /> },
        { number: "02", title: "Precision", desc: "Curated opportunities tailored for CAs, CSs, and CMAs — not generic job & Freelance listings.", icon: <Briefcase className="w-5 h-5" /> },
        { number: "03", title: "Excellence", desc: "Premium tools, secure payments, and professional workflows built for elite standards.", icon: <Crown className="w-5 h-5" /> },
    ];

    return (
        <section className="py-16 sm:py-28 md:py-36" style={{ background: '#fafbff' }}>
            <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-16">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12 sm:mb-20">
                    <div className="flex items-center gap-3 mb-4 sm:mb-6">
                        <div className="w-8 h-px" style={{ background: accent }} />
                        <span className="text-[10px] font-semibold uppercase tracking-[0.3em]" style={{ color: accent }}>Our Philosophy</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-5xl leading-[1.15]" style={{ fontFamily: 'Georgia, serif', color: '#1a1a2e' }}>
                        Built on three pillars of
                        <span className="italic" style={{ color: accent }}> uncompromising</span> quality.
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border" style={{ borderColor: '#e4e6ee' }}>
                    {pillars.map((p, idx) => (
                        <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.12 }}
                            className={`p-8 sm:p-10 md:p-12 group transition-colors duration-500 hover:bg-[#f0f2fb] border-b md:border-b-0 last:border-b-0 ${idx < 2 ? 'md:border-r' : ''}`}
                            style={{ borderColor: '#e4e6ee' }}
                        >
                            <span className="text-[10px] font-bold tracking-[0.2em] block mb-8" style={{ color: accent }}>{p.number}</span>
                            <div className="mb-6" style={{ color: accent }}>{p.icon}</div>
                            <h3 className="text-xl font-semibold mb-4" style={{ color: '#1a1a2e', fontFamily: 'Georgia, serif' }}>{p.title}</h3>
                            <p className="text-sm leading-relaxed" style={{ color: '#7a7a8a' }}>{p.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// ━━━━━━━━━━━━━━━ FEATURES ━━━━━━━━━━━━━━━
const FeaturesSection = () => {
    const features = [
        { title: "Premium Opportunities", desc: "Full-time roles, Articleships & Industrial Training from verified firms and corporates.", icon: <Briefcase className="w-6 h-6" />, span: "md:col-span-2" },
        { title: "Freelance Execution", desc: "Real-world audit, taxation & compliance projects with built-in secure payment tracking.", icon: <TrendingUp className="w-6 h-6" />, span: "" },
        { title: "Interview & Offers", desc: "Schedule interviews, receive offers, and manage your career pipeline seamlessly.", icon: <Video className="w-6 h-6" />, span: "" },
        { title: "Career Power Tools", desc: "Resume Scorer, Tax Calculator, Resume Builder, Salary Estimator &     Mock Interviews — all included.", icon: <Sparkles className="w-6 h-6" />, span: "md:col-span-2" },
    ];

    return (
        <section className="py-16 sm:py-28 md:py-36" style={{ background: '#f4f5fb' }}>
            <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-16">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12 sm:mb-20">
                    <div className="flex items-center gap-3 mb-4 sm:mb-6">
                        <div className="w-8 h-px" style={{ background: accent }} />
                        <span className="text-[10px] font-semibold uppercase tracking-[0.3em]" style={{ color: accent }}>The Ecosystem</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-5xl leading-[1.15] max-w-2xl" style={{ fontFamily: 'Georgia, serif', color: '#1a1a2e' }}>
                        Every tool a finance professional
                        <span className="italic" style={{ color: accent }}> actually</span> needs.
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
                    {features.map((f, idx) => (
                        <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }}
                            className={`${f.span} p-7 sm:p-10 rounded-sm transition-all duration-500 group border hover:-translate-y-0.5`}
                            style={{ background: '#fafbff', borderColor: '#e4e6ee' }}
                            onMouseEnter={(e) => { e.currentTarget.style.borderColor = `${accent}40`; }}
                            onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#e4e6ee'; }}
                        >
                            <div className="mb-6 transition-transform duration-300 group-hover:scale-110" style={{ color: accent }}>{f.icon}</div>
                            <h3 className="text-lg font-semibold mb-3" style={{ color: '#1a1a2e', fontFamily: 'Georgia, serif' }}>{f.title}</h3>
                            <p className="text-sm leading-relaxed" style={{ color: '#7a7a8a' }}>{f.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// ━━━━━━━━━━━━━━━ COMPARISON ━━━━━━━━━━━━━━━
const ComparisonSection = () => {
    const before = [
        "Scattered across 5+ job portals",
        "Unverified recruiters and listings",
        "Generic roles for all professions",
        "No career tools or resources",
    ];
    const after = [
        "One unified verified platform",
        "FRN & CIN government verification",
        "Curated for CAs, CSs & CMAs only",
        "Resume scorer, tax calc & more",
    ];

    return (
        <section className="py-16 sm:py-28 md:py-36" style={{ background: '#fafbff' }}>
            <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-16">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12 sm:mb-20 text-center">
                    <h2 className="text-2xl sm:text-3xl md:text-5xl leading-[1.15]" style={{ fontFamily: 'Georgia, serif', color: '#1a1a2e' }}>
                        A quiet <span className="italic" style={{ color: accent }}>revolution.</span>
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border" style={{ borderColor: '#e4e6ee' }}>
                    <div className="p-8 sm:p-10 md:p-14 border-b md:border-b-0 md:border-r" style={{ borderColor: '#e4e6ee' }}>
                        <span className="text-[10px] font-bold uppercase tracking-[0.3em] block mb-8" style={{ color: '#b0b0b8' }}>Before ProspireUp</span>
                        <ul className="space-y-5">
                            {before.map((item, i) => (
                                <motion.li key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                                    className="flex items-start gap-4"
                                >
                                    <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: '#d0d0d8' }} />
                                    <span className="text-sm leading-relaxed" style={{ color: '#9a9aa8' }}>{item}</span>
                                </motion.li>
                            ))}
                        </ul>
                    </div>

                    <div className="p-8 sm:p-10 md:p-14" style={{ background: '#f4f5fb' }}>
                        <span className="text-[10px] font-bold uppercase tracking-[0.3em] block mb-8" style={{ color: accent }}>With ProspireUp</span>
                        <ul className="space-y-5">
                            {after.map((item, i) => (
                                <motion.li key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08 + 0.15 }}
                                    className="flex items-start gap-4"
                                >
                                    <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: accent }} />
                                    <span className="text-sm leading-relaxed font-medium" style={{ color: '#1a1a2e' }}>{item}</span>
                                </motion.li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

// ━━━━━━━━━━━━━━━ ROLE TABS ━━━━━━━━━━━━━━━
const RoleSection = () => {
    const [tab, setTab] = useState(0);
    const roles = [
        {
            label: "Professionals", tags: ["Students", "Semi-Qualified", "Members"],
            heading: "Your career, elevated.", subtext: "Access verified articleships, freelance assignments, and career tools designed specifically for Finance students, semi-qualified professionals, and members.",
            features: ["Verified Articleship & Industrial training", "Freelance assignments with secure payment tracking", "ATS-optimized resume builder & profile scoring ", "Direct interview scheduling with firms and Companies" , "Professional profile with verified credentials"]
        },
        {
            label: "Recruiters", tags: ["CA Firms", "Corporates", "HR Teams"],
            heading: "Trusted talent for finance teams", subtext: "Discover pre-vetted CA professionals through a platform built on verification, transparency, and professional trust.",
            features: ["FRN / CIN verified company profile", "Unified dashboard for jobs & freelance", "Automated interview scheduling", "Access to pre-vetted finance talent"]
        }
    ];

    return (
        <section className="py-16 sm:py-28 md:py-36" style={{ background: '#f4f5fb' }}>
            <div className="max-w-5xl mx-auto px-5 sm:px-8 md:px-16">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10 sm:mb-14">
                    <div className="flex items-center gap-3 mb-4 sm:mb-6">
                        <div className="w-8 h-px" style={{ background: accent }} />
                        <span className="text-[10px] font-semibold uppercase tracking-[0.3em]" style={{ color: accent }}>Tailored Experience</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl" style={{ fontFamily: 'Georgia, serif', color: '#1a1a2e' }}>
                        Designed for <span className="italic" style={{ color: accent }}>every</span> role.
                    </h2>
                </motion.div>

                {/* Tabs */}
                <div className="flex gap-0 mb-8 sm:mb-12 border-b" style={{ borderColor: '#e4e6ee' }}>
                    {roles.map((r, i) => (
                        <button key={i} onClick={() => setTab(i)}
                            className="pb-3 sm:pb-4 px-4 sm:px-6 text-[10px] sm:text-xs font-bold uppercase tracking-[0.15em] sm:tracking-[0.2em] transition-all duration-300 border-b-2 -mb-px"
                            style={{
                                borderColor: tab === i ? accent : 'transparent',
                                color: tab === i ? '#1a1a2e' : '#b0b0b8',
                            }}
                        >{r.label}</button>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start"
                    >
                        <div>
                            <div className="flex flex-wrap gap-2 mb-6">
                                {roles[tab].tags.map((t, i) => (
                                    <span key={i} className="px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] border rounded-sm"
                                        style={{ borderColor: `${accent}40`, color: accent }}
                                    >{t}</span>
                                ))}
                            </div>
                            <h3 className="text-xl sm:text-2xl md:text-3xl mb-4 sm:mb-5" style={{ fontFamily: 'Georgia, serif', color: '#1a1a2e' }}>{roles[tab].heading}</h3>
                            <p className="text-sm leading-relaxed mb-8 sm:mb-10" style={{ color: '#7a7a8a' }}>{roles[tab].subtext}</p>
                            <ul className="space-y-4">
                                {roles[tab].features.map((f, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: accent }} />
                                        <span className="text-sm font-medium" style={{ color: '#1a1a2e' }}>{f}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Dashboard UI Preview — Elevated Design */}
                        <div className="rounded-xl overflow-hidden max-w-md mx-auto md:max-w-none" style={{ background: '#ffffff', boxShadow: '0 8px 40px rgba(59,130,246,0.08), 0 1px 3px rgba(0,0,0,0.06)' }}>
                            {/* Window chrome — frosted top bar */}
                            <div className="flex items-center gap-2 px-4 py-2.5" style={{ background: 'linear-gradient(135deg, #f8faff 0%, #eef2ff 100%)', borderBottom: '1px solid #e8ecf4' }}>
                                <div className="flex items-center gap-1.5">
                                    <div className="w-[9px] h-[9px] rounded-full" style={{ background: '#ff6059' }} />
                                    <div className="w-[9px] h-[9px] rounded-full" style={{ background: '#ffbd2e' }} />
                                    <div className="w-[9px] h-[9px] rounded-full" style={{ background: '#28c940' }} />
                                </div>
                                <div className="flex-1 flex justify-center">
                                    <div className="flex items-center gap-1.5 px-4 py-1 rounded-md" style={{ background: 'rgba(255,255,255,0.7)', border: '1px solid #e4e8f0' }}>
                                        <Lock className="w-2.5 h-2.5" style={{ color: '#16a34a' }} />
                                        <span className="text-[9px] font-medium" style={{ color: '#6b7280', fontFamily: 'system-ui' }}>prospireup.com/dashboard</span>
                                    </div>
                                </div>
                                <div className="w-[42px]" />
                            </div>

                            <div className="flex" style={{ minHeight: '300px' }}>
                                {/* Mini sidebar — dark professional (hidden on very small screens) */}
                                <div className="hidden sm:flex w-[52px] flex-col items-center py-4 gap-1 shrink-0" style={{ background: 'linear-gradient(180deg, #1a1a2e 0%, #1e1e3a 100%)' }}>
                                    <div className="w-7 h-7 rounded-lg flex items-center justify-center mb-2" style={{ background: `linear-gradient(135deg, ${accent}, ${accentDark})`, boxShadow: `0 2px 8px ${accent}40` }}>
                                        <span className="text-[9px] font-bold text-white" style={{ fontFamily: 'Georgia, serif' }}>P</span>
                                    </div>
                                    <div className="w-6 h-px my-1.5" style={{ background: 'rgba(255,255,255,0.08)' }} />
                                    {(tab === 0
                                        ? [Briefcase, FileText, Video, Search, Calculator]
                                        : [Building2, Users, FileCheck, Video, TrendingUp]
                                    ).map((Icon, i) => (
                                        <div key={i} className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200"
                                            style={{
                                                background: i === 0 ? 'rgba(59,130,246,0.15)' : 'transparent',
                                                border: i === 0 ? '1px solid rgba(59,130,246,0.25)' : '1px solid transparent',
                                            }}>
                                            <Icon className="w-3.5 h-3.5" style={{ color: i === 0 ? '#93bbfc' : 'rgba(255,255,255,0.25)' }} />
                                        </div>
                                    ))}
                                    <div className="mt-auto mb-1">
                                        <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
                                            <span className="text-[7px] font-bold" style={{ color: 'rgba(255,255,255,0.4)' }}>?</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Main content area */}
                                <div className="flex-1 p-3 sm:p-4" style={{ background: '#f9fafb' }}>
                                    {tab === 0 ? (
                                        /* ── Professional Dashboard ── */
                                        <div className="space-y-3">
                                            {/* Top bar with greeting & notification */}
                                            <div className="flex items-center justify-between mb-1">
                                                <div>
                                                    <div className="text-[11px] font-bold" style={{ color: '#1a1a2e' }}>Hello, Priya <span className="inline-block animate-pulse">👋</span></div>
                                                    <div className="text-[8px] mt-0.5" style={{ color: '#9ca3af' }}>Here&apos;s your career overview</div>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <div className="relative w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: '#fff', border: '1px solid #e5e7eb' }}>
                                                        <Search className="w-3 h-3" style={{ color: '#9ca3af' }} />
                                                    </div>
                                                    <div className="relative w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: '#fff', border: '1px solid #e5e7eb' }}>
                                                        <div className="w-[5px] h-[5px] rounded-full absolute top-1 right-1.5" style={{ background: '#ef4444' }} />
                                                        <svg className="w-3 h-3" style={{ color: '#6b7280' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Stat cards — elevated */}
                                            <div className="grid grid-cols-3 gap-2">
                                                {[
                                                    { label: 'Active Jobs', value: '24', change: '+3', icon: Briefcase, color: accent, bg: 'linear-gradient(135deg, #eff6ff, #dbeafe)' },
                                                    { label: 'Freelance', value: '8', change: '+2', icon: TrendingUp, color: '#8b5cf6', bg: 'linear-gradient(135deg, #f5f3ff, #ede9fe)' },
                                                    { label: 'Interviews', value: '3', change: 'Today', icon: Video, color: '#10b981', bg: 'linear-gradient(135deg, #ecfdf5, #d1fae5)' },
                                                ].map((stat, i) => (
                                                    <div key={i} className="rounded-lg p-2.5 relative overflow-hidden" style={{ background: stat.bg, border: `1px solid ${stat.color}15` }}>
                                                        <div className="flex items-center justify-between mb-2">
                                                            <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: `${stat.color}18` }}>
                                                                <stat.icon className="w-3 h-3" style={{ color: stat.color }} />
                                                            </div>
                                                            <span className="text-[7px] font-bold px-1.5 py-0.5 rounded-full" style={{ background: `${stat.color}15`, color: stat.color }}>{stat.change}</span>
                                                        </div>
                                                        <div className="text-[13px] font-bold" style={{ color: '#1a1a2e' }}>{stat.value}</div>
                                                        <div className="text-[7px] font-semibold mt-0.5" style={{ color: '#6b7280' }}>{stat.label}</div>
                                                    </div>
                                                ))}
                                            </div>

                                            {/* Main content grid */}
                                            <div className="flex gap-2">
                                                {/* Job listing card — featured */}
                                                <div className="flex-[1.2] rounded-lg p-3 relative" style={{ background: '#fff', border: '1px solid #e5e7eb', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
                                                    <div className="flex items-center justify-between mb-2.5">
                                                        <span className="text-[8px] font-bold uppercase tracking-wider" style={{ color: '#9ca3af' }}>Featured Role</span>
                                                        <span className="text-[7px] font-semibold px-1.5 py-0.5 rounded-full" style={{ background: '#dbeafe', color: accent }}>New</span>
                                                    </div>
                                                    <div className="flex items-start gap-2">
                                                        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'linear-gradient(135deg, #1a1a2e, #2d3282)' }}>
                                                            <Building2 className="w-4 h-4 text-white" />
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <div className="text-[10px] font-bold" style={{ color: '#1a1a2e' }}>Tax Consultant</div>
                                                            <div className="text-[8px] mt-0.5" style={{ color: '#9ca3af' }}>Deloitte · Mumbai</div>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-2 mt-2.5">
                                                        <span className="text-[7px] font-bold px-2 py-0.5 rounded-full" style={{ background: `${accent}10`, color: accent }}>₹18–24 LPA</span>
                                                        <span className="text-[7px] font-medium px-2 py-0.5 rounded-full" style={{ background: '#f3f4f6', color: '#6b7280' }}>Full-time</span>
                                                    </div>
                                                    {/* Mini apply button */}
                                                    <div className="mt-3 w-full py-1.5 rounded-md text-center text-[8px] font-bold text-white" style={{ background: `linear-gradient(135deg, ${accent}, ${accentDark})` }}>
                                                        Apply Now →
                                                    </div>
                                                </div>

                                                {/* Right column — resume + interview */}
                                                <div className="flex-1 flex flex-col gap-2">
                                                    {/* Resume score — circular */}
                                                    <div className="rounded-lg p-2.5 flex items-center gap-2.5" style={{ background: '#fff', border: '1px solid #e5e7eb', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
                                                        <div className="relative w-10 h-10 shrink-0">
                                                            <svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36">
                                                                <circle cx="18" cy="18" r="14" fill="none" stroke="#f3f4f6" strokeWidth="2.5" />
                                                                <circle cx="18" cy="18" r="14" fill="none" stroke="url(#scoreGrad)" strokeWidth="2.5"
                                                                    strokeDasharray="88" strokeDashoffset="19" strokeLinecap="round" />
                                                                <defs><linearGradient id="scoreGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor={accent} /><stop offset="100%" stopColor="#8b5cf6" /></linearGradient></defs>
                                                            </svg>
                                                            <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold" style={{ color: accent }}>78</span>
                                                        </div>
                                                        <div>
                                                            <div className="text-[9px] font-bold" style={{ color: '#1a1a2e' }}>Resume Score</div>
                                                            <div className="text-[7px]" style={{ color: '#10b981' }}>✓ ATS Optimized</div>
                                                        </div>
                                                    </div>
                                                    {/* Next interview */}
                                                    <div className="rounded-lg p-2.5 flex-1" style={{ background: '#fff', border: '1px solid #e5e7eb', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
                                                        <div className="flex items-center gap-1.5 mb-2">
                                                            <div className="w-4 h-4 rounded flex items-center justify-center" style={{ background: '#fef3c7' }}>
                                                                <Video className="w-2.5 h-2.5" style={{ color: '#f59e0b' }} />
                                                            </div>
                                                            <span className="text-[8px] font-bold" style={{ color: '#1a1a2e' }}>Interview</span>
                                                        </div>
                                                        <div className="text-[9px] font-bold" style={{ color: '#1a1a2e' }}>Tomorrow</div>
                                                        <div className="text-[8px]" style={{ color: '#6b7280' }}>2:30 PM · Grant Thornton</div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Bottom bar — activity sparkline */}
                                            <div className="rounded-lg p-3 flex items-center gap-3" style={{ background: '#fff', border: '1px solid #e5e7eb', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
                                                <div className="flex-1">
                                                    <div className="text-[8px] font-bold mb-1.5" style={{ color: '#6b7280' }}>Application Activity</div>
                                                    {/* Mini bar chart */}
                                                    <div className="flex items-end gap-[3px] h-[22px]">
                                                        {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 50].map((h, i) => (
                                                            <div key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: i >= 9 ? `linear-gradient(to top, ${accent}, ${accent}90)` : '#e5e7eb', transition: 'height 0.3s' }} />
                                                        ))}
                                                    </div>
                                                </div>
                                                <div className="text-right shrink-0 pl-3" style={{ borderLeft: '1px solid #f3f4f6' }}>
                                                    <div className="text-[12px] font-bold" style={{ color: '#1a1a2e' }}>47</div>
                                                    <div className="text-[7px] font-semibold" style={{ color: '#10b981' }}>↑ 12% this week</div>
                                                </div>
                                            </div>

                                            {/* Verified trust bar */}
                                            <div className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ background: 'linear-gradient(135deg, #eff6ff, #f0fdf4)', border: '1px solid #dbeafe' }}>
                                                <ShieldCheck className="w-3.5 h-3.5" style={{ color: accent }} />
                                                <span className="text-[8px] font-bold" style={{ color: '#1a1a2e' }}>All Opportunities Verified</span>
                                                <span className="text-[7px] ml-auto font-semibold" style={{ color: '#6b7280' }}>FRN & CIN ✓</span>
                                            </div>
                                        </div>
                                    ) : (
                                        /* ── Recruiter Dashboard ── */
                                        <div className="space-y-3">
                                            {/* Top bar */}
                                            <div className="flex items-center justify-between mb-1">
                                                <div>
                                                    <div className="text-[11px] font-bold" style={{ color: '#1a1a2e' }}>Welcome back, HR Team</div>
                                                    <div className="text-[8px] mt-0.5" style={{ color: '#9ca3af' }}>Manage your talent pipeline</div>
                                                </div>
                                                <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg" style={{ background: 'linear-gradient(135deg, #ecfdf5, #d1fae5)', border: '1px solid #bbf7d0' }}>
                                                    <ShieldCheck className="w-3 h-3" style={{ color: '#16a34a' }} />
                                                    <span className="text-[8px] font-bold" style={{ color: '#15803d' }}>FRN Verified</span>
                                                </div>
                                            </div>

                                            {/* Stat cards */}
                                            <div className="grid grid-cols-3 gap-2">
                                                {[
                                                    { label: 'Active Posts', value: '12', change: '+4', icon: FileCheck, color: accent, bg: 'linear-gradient(135deg, #eff6ff, #dbeafe)' },
                                                    { label: 'Applications', value: '156', change: '+28', icon: Users, color: '#8b5cf6', bg: 'linear-gradient(135deg, #f5f3ff, #ede9fe)' },
                                                    { label: 'Scheduled', value: '9', change: '3 Today', icon: Video, color: '#f59e0b', bg: 'linear-gradient(135deg, #fffbeb, #fef3c7)' },
                                                ].map((stat, i) => (
                                                    <div key={i} className="rounded-lg p-2.5 relative overflow-hidden" style={{ background: stat.bg, border: `1px solid ${stat.color}15` }}>
                                                        <div className="flex items-center justify-between mb-2">
                                                            <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: `${stat.color}18` }}>
                                                                <stat.icon className="w-3 h-3" style={{ color: stat.color }} />
                                                            </div>
                                                            <span className="text-[7px] font-bold px-1.5 py-0.5 rounded-full" style={{ background: `${stat.color}15`, color: stat.color }}>{stat.change}</span>
                                                        </div>
                                                        <div className="text-[13px] font-bold" style={{ color: '#1a1a2e' }}>{stat.value}</div>
                                                        <div className="text-[7px] font-semibold mt-0.5" style={{ color: '#6b7280' }}>{stat.label}</div>
                                                    </div>
                                                ))}
                                            </div>

                                            {/* Candidate pipeline */}
                                            <div className="rounded-lg overflow-hidden" style={{ background: '#fff', border: '1px solid #e5e7eb', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
                                                <div className="px-3 py-2 flex items-center justify-between" style={{ borderBottom: '1px solid #f3f4f6' }}>
                                                    <span className="text-[9px] font-bold" style={{ color: '#1a1a2e' }}>Top Candidates</span>
                                                    <span className="text-[7px] font-bold px-2 py-0.5 rounded-full" style={{ background: '#eff6ff', color: accent }}>View All →</span>
                                                </div>
                                                {[
                                                    { name: 'Priya Sharma', role: 'CA Final · Tax', score: 92, status: 'Shortlisted', statusColor: '#10b981' },
                                                    { name: 'Rahul Mehta', role: 'CS Exec · Compliance', score: 87, status: 'In Review', statusColor: '#f59e0b' },
                                                    { name: 'Ananya Iyer', role: 'CMA · Cost Audit', score: 84, status: 'New', statusColor: accent },
                                                ].map((c, i) => (
                                                    <div key={i} className="flex items-center gap-2.5 px-3 py-2.5" style={{ borderBottom: i < 2 ? '1px solid #f9fafb' : 'none' }}>
                                                        <div className="w-7 h-7 rounded-full flex items-center justify-center text-[9px] font-bold text-white shrink-0"
                                                            style={{ background: `linear-gradient(135deg, ${[accent, '#8b5cf6', '#10b981'][i]}, ${[accentDark, '#7c3aed', '#059669'][i]})` }}>
                                                            {c.name[0]}
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <div className="text-[9px] font-bold" style={{ color: '#1a1a2e' }}>{c.name}</div>
                                                            <div className="text-[7px]" style={{ color: '#9ca3af' }}>{c.role}</div>
                                                        </div>
                                                        <div className="flex flex-col items-end gap-0.5">
                                                            <span className="text-[7px] font-bold px-1.5 py-0.5 rounded-full" style={{ background: `${c.statusColor}12`, color: c.statusColor }}>{c.status}</span>
                                                            <span className="text-[8px] font-bold" style={{ color: accent }}>{c.score}%</span>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>

                                            {/* Active post + pipeline chart */}
                                            <div className="flex gap-2">
                                                <div className="flex-1 rounded-lg p-2.5" style={{ background: '#fff', border: '1px solid #e5e7eb', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #fef3c7, #fde68a)' }}>
                                                            <Briefcase className="w-3.5 h-3.5" style={{ color: '#d97706' }} />
                                                        </div>
                                                        <div>
                                                            <div className="text-[9px] font-bold" style={{ color: '#1a1a2e' }}>Audit Associate</div>
                                                            <div className="text-[7px]" style={{ color: '#9ca3af' }}>Posted 3 days ago</div>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-[8px] font-semibold" style={{ color: '#6b7280' }}>42 applicants</span>
                                                        <span className="text-[7px] font-bold px-1.5 py-0.5 rounded-full" style={{ background: '#ecfdf5', color: '#16a34a' }}>● Active</span>
                                                    </div>
                                                </div>
                                                <div className="flex-1 rounded-lg p-2.5" style={{ background: '#fff', border: '1px solid #e5e7eb', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
                                                    <div className="text-[8px] font-bold mb-2" style={{ color: '#6b7280' }}>Pipeline</div>
                                                    {/* Horizontal pipeline bars */}
                                                    {[
                                                        { label: 'Applied', w: '100%', color: '#e5e7eb' },
                                                        { label: 'Screened', w: '68%', color: '#bfdbfe' },
                                                        { label: 'Interview', w: '35%', color: accent },
                                                    ].map((p, i) => (
                                                        <div key={i} className="mb-1 last:mb-0">
                                                            <div className="flex justify-between mb-0.5">
                                                                <span className="text-[6px] font-semibold" style={{ color: '#9ca3af' }}>{p.label}</span>
                                                            </div>
                                                            <div className="w-full h-[4px] rounded-full" style={{ background: '#f3f4f6' }}>
                                                                <div className="h-full rounded-full" style={{ width: p.w, background: p.color, transition: 'width 0.5s' }} />
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Verified trust bar */}
                                            <div className="flex items-center gap-2 px-3 py-2 rounded-lg" style={{ background: 'linear-gradient(135deg, #f5f3ff, #eff6ff)', border: '1px solid #e9d5ff' }}>
                                                <Users className="w-3.5 h-3.5" style={{ color: '#8b5cf6' }} />
                                                <span className="text-[8px] font-bold" style={{ color: '#1a1a2e' }}>Pre-vetted Finance Talent</span>
                                                <span className="text-[7px] ml-auto font-semibold" style={{ color: '#6b7280' }}>Instant Access ✓</span>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
};

// ━━━━━━━━━━━━━━━ FINAL CTA ━━━━━━━━━━━━━━━
const FinalCTA = () => (
    <section className="py-20 sm:py-32 md:py-44 text-center relative" style={{ background: '#fafbff' }}>
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(to right, transparent, ${accent}18, transparent)` }} />

        <div className="max-w-2xl mx-auto px-5 sm:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                {/* Decorative element */}
                <div className="flex items-center justify-center gap-4 mb-8 sm:mb-12">
                    <div className="w-8 sm:w-12 h-px" style={{ background: accent }} />
                    <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: accent }} />
                    <div className="w-8 sm:w-12 h-px" style={{ background: accent }} />
                </div>

                <h2 className="text-3xl sm:text-4xl md:text-6xl mb-6 sm:mb-8 leading-[1.1]" style={{ fontFamily: 'Georgia, serif', color: '#1a1a2e' }}>
                    Your future in finance
                    <br />
                    <span className="italic" style={{ color: accent }}>begins here.</span>
                </h2>
                <p className="text-sm sm:text-base mb-10 sm:mb-12 leading-relaxed" style={{ color: '#7a7a8a' }}>
                    Join 2,000+ professionals who have already secured their spot.
                </p>
                <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="px-8 sm:px-12 py-4 sm:py-5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-white transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5 active:scale-[0.98]"
                    style={{ background: accent }}
                >
                    Request Your Invitation
                </button>
                <p className="mt-8 text-[10px] uppercase tracking-[0.3em]" style={{ color: '#b0b0b8' }}>
                    Launching Soon · Limited Early Access
                </p>
            </motion.div>
        </div>
    </section>
);

// ━━━━━━━━━━━━━━━ MAIN ━━━━━━━━━━━━━━━
export default function WaitlistPage() {
    return (
        <div className="min-h-screen" style={{ background: '#fafbff', color: '#1a1a2e' }}>
            <Navbar />
            <main>
                <HeroSection />
                <MarqueeStrip />
                <PhilosophySection />
                <FeaturesSection />
                <ComparisonSection />
                <RoleSection />
                <FinalCTA />
            </main>
            <footer className="py-10 text-center border-t" style={{ background: '#fafbff', borderColor: '#e4e6ee' }}>
                <p className="text-sm tracking-wide" style={{ fontFamily: 'Georgia, serif', color: '#1a1a2e' }}>
                    Prospire<span style={{ color: accent }}>Up</span>
                </p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.3em]" style={{ color: '#b0b0b8' }}>
                    Designed for elite finance professionals · © 2026
                </p>
            </footer>
        </div>
    );
}
