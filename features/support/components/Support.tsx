import React, { useState } from 'react';
import { Phone, Mail, MapPin, Instagram, Linkedin, Twitter, Menu, Bell } from 'lucide-react';

/* ─── TYPES ───────────────────────────────────────── */
interface FormData {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
}

interface ContactFormProps {
    formData: FormData;
    subjects: string[];
    onChange: <K extends keyof FormData>(field: K, value: FormData[K]) => void;
    onSubjectChange: (subject: string) => void;
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
    compact?: boolean;
}

interface FormInputProps {
    label: string;
    type?: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    compact?: boolean;
}

interface SocialIconProps {
    children: React.ReactNode;
}

/* ─── MAIN COMPONENT ─────────────────────────────── */
const Support: React.FC = () => {
    const [formData, setFormData] = useState<FormData>({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        subject: 'General Inquiry',
        message: ''
    });

    const subjects = [
        'General Inquiry',
        'Jobs & Articleships',
        'Freelance & Pay',
        'Technical'
    ];

    const onToggleLeftSidebar = () => {};

    const handleChange = <K extends keyof FormData>(field: K, value: FormData[K]) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubjectChange = (subject: string) => {
        setFormData(prev => ({ ...prev, subject }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Submit logic here
    };

    return (
        <div className="flex-1 h-full bg-white flex flex-col overflow-hidden font-['Montserrat',sans-serif]">
            {/* Top Bar */}
            <div className="relative h-[60px] flex items-center justify-between px-4 md:px-6 shrink-0 bg-white z-20">
                <div className="flex items-center gap-3 text-zinc-400">
                    <div
                        onClick={onToggleLeftSidebar}
                        className="xl:cursor-default cursor-pointer xl:pointer-events-none hover:text-zinc-600 transition-colors"
                    >
                        <Menu size={18} />
                    </div>
                    <span className="text-[13px] text-zinc-400 font-normal">Support</span>
                </div>
                <div className="flex items-center gap-5">
                    <div className="relative cursor-pointer hover:text-zinc-600 transition-colors">
                        <Bell size={18} className="text-zinc-400" />
                        <div className="absolute top-0 right-0 w-1.5 h-1.5 bg-red-500 rounded-full border border-white translate-x-0.5 -translate-y-0.5"></div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-hidden no-scrollbar py-3 lg:py-4 px-3 sm:px-5 md:px-8 bg-white flex flex-col items-center">
                {/* Header */}
                <div className="text-center mb-3 lg:mb-4 shrink-0">
                    <h1 className="text-[22px] sm:text-[26px] lg:text-[32px] font-bold text-[#1e3a8a] mb-0.5">Contact Us</h1>
                    <p className="text-zinc-500 text-[12px] lg:text-[14px]">
                        Any question or remarks? Just write us a message!
                    </p>
                </div>

                {/* MOBILE */}
                <div className="sm:hidden flex-1 w-full max-w-[500px] overflow-y-auto no-scrollbar">
                    <div className="bg-white rounded-2xl shadow-[0_5px_30px_rgba(0,0,0,0.06)] border border-zinc-100/80 p-1.5">
                        {/* Contact Info */}
                        <div className="bg-[#1e3a8a] rounded-xl p-5 text-white relative overflow-hidden mb-1.5">
                            <div className="absolute -bottom-10 -right-10 w-28 h-28 bg-white/8 rounded-full pointer-events-none"></div>
                            <h2 className="text-[16px] font-semibold mb-1">Contact Information</h2>
                            <p className="text-blue-200 text-[11px] mb-4">Say something to start a live chat!</p>
                            <div className="flex flex-col gap-3 text-[12px]">
                                <div className="flex items-center gap-2.5">
                                    <Phone size={13} className="shrink-0" />
                                    <span>+1012 3456 789</span>
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <Mail size={13} className="shrink-0" />
                                    <span>demo@gmail.com</span>
                                </div>
                                <div className="flex items-start gap-2.5">
                                    <MapPin size={13} className="shrink-0 mt-0.5" />
                                    <span>132 Dartmouth Street, Boston, MA 02156</span>
                                </div>
                            </div>
                            <div className="flex gap-2 mt-4">
                                <SocialIcon>
                                    <Linkedin size={11} fill="currentColor" strokeWidth={0} />
                                </SocialIcon>
                                <SocialIcon>
                                    <Instagram size={12} />
                                </SocialIcon>
                                <SocialIcon>
                                    <Twitter size={10} fill="currentColor" strokeWidth={0} />
                                </SocialIcon>
                            </div>
                        </div>
                        {/* Form */}
                        <div className="p-4">
                            <ContactForm
                                formData={formData}
                                subjects={subjects}
                                onChange={handleChange}
                                onSubjectChange={handleSubjectChange}
                                onSubmit={handleSubmit}
                                compact
                            />
                        </div>
                    </div>
                </div>

                {/* DESKTOP/TABLET */}
                <div className="hidden sm:flex flex-1 w-full max-w-[1000px] min-h-0">
                    <div className="bg-white rounded-2xl shadow-[0_5px_30px_rgba(0,0,0,0.06)] border border-zinc-100/80 p-2 lg:p-3 flex flex-row w-full flex-1 min-h-0">
                        {/* Left Panel */}
                        <div className="bg-[#1e3a8a] rounded-xl p-5 md:p-6 lg:p-10 flex flex-col justify-between relative overflow-hidden w-[220px] md:w-[260px] lg:w-[340px] shrink-0 text-white">
                            <div className="absolute -bottom-12 -right-12 w-36 h-36 bg-white/8 rounded-full pointer-events-none"></div>
                            <div className="absolute bottom-4 right-4 w-20 h-20 bg-white/8 rounded-full pointer-events-none"></div>

                            <div className="relative z-10">
                                <h2 className="text-[16px] md:text-[18px] lg:text-[24px] font-semibold mb-0.5 lg:mb-2">
                                    Contact Information
                                </h2>
                                <p className="text-blue-200 text-[11px] lg:text-[13px] mb-5 lg:mb-10">
                                    Say something to start a live chat!
                                </p>

                                <div className="flex flex-col gap-4 lg:gap-7">
                                    <div className="flex items-center gap-2.5 lg:gap-4 text-[12px] lg:text-[14px]">
                                        <div className="w-6 h-6 lg:w-8 lg:h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                                            <Phone size={12} className="lg:hidden" />
                                            <Phone size={14} className="hidden lg:block" />
                                        </div>
                                        <span>+1012 3456 789</span>
                                    </div>
                                    <div className="flex items-center gap-2.5 lg:gap-4 text-[12px] lg:text-[14px]">
                                        <div className="w-6 h-6 lg:w-8 lg:h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                                            <Mail size={12} className="lg:hidden" />
                                            <Mail size={14} className="hidden lg:block" />
                                        </div>
                                        <span>demo@gmail.com</span>
                                    </div>
                                    <div className="flex items-start gap-2.5 lg:gap-4 text-[12px] lg:text-[14px]">
                                        <div className="w-6 h-6 lg:w-8 lg:h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                                            <MapPin size={12} className="lg:hidden" />
                                            <MapPin size={14} className="hidden lg:block" />
                                        </div>
                                        <span className="leading-relaxed">
                                            132 Dartmouth Street Boston, Massachusetts 02156 United States
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="relative z-10 flex gap-2.5 lg:gap-3 mt-5 lg:mt-0">
                                <SocialIcon>
                                    <Linkedin size={12} fill="currentColor" strokeWidth={0} />
                                </SocialIcon>
                                <SocialIcon>
                                    <Instagram size={13} />
                                </SocialIcon>
                                <SocialIcon>
                                    <Twitter size={11} fill="currentColor" strokeWidth={0} />
                                </SocialIcon>
                            </div>
                        </div>

                        {/* Right Panel */}
                        <div className="flex-1 p-4 md:p-6 lg:p-10 min-h-0">
                            <ContactForm
                                formData={formData}
                                subjects={subjects}
                                onChange={handleChange}
                                onSubjectChange={handleSubjectChange}
                                onSubmit={handleSubmit}
                                compact={false}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

/* ─── SOCIAL ICON ────────────────────────────────── */
const SocialIcon: React.FC<SocialIconProps> = ({ children }) => (
    <div className="w-6 h-6 lg:w-8 lg:h-8 rounded-full bg-white text-[#1e3a8a] flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
        {children}
    </div>
);

/* ─── CONTACT FORM ───────────────────────────────── */
const ContactForm: React.FC<ContactFormProps> = ({ formData, subjects, onChange, onSubjectChange, onSubmit, compact = false }) => (
    <form onSubmit={onSubmit} className="flex flex-col h-full gap-3 lg:gap-5">
        {/* Name Row */}
        <div className={`grid grid-cols-2 ${compact ? 'gap-3' : 'gap-3 md:gap-5'}`}>
            <FormInput
                label="First Name"
                value={formData.firstName}
                onChange={(v) => onChange('firstName', v)}
                placeholder="John"
                compact={compact}
            />
            <FormInput
                label="Last Name"
                value={formData.lastName}
                onChange={(v) => onChange('lastName', v)}
                placeholder="Doe"
                compact={compact}
            />
        </div>

        {/* Email + Phone Row */}
        <div className={`grid grid-cols-2 ${compact ? 'gap-3' : 'gap-3 md:gap-5'}`}>
            <FormInput
                label="Email"
                type="email"
                value={formData.email}
                onChange={(v) => onChange('email', v)}
                placeholder="john@example.com"
                compact={compact}
            />
            <FormInput
                label="Phone Number"
                type="tel"
                value={formData.phone}
                onChange={(v) => onChange('phone', v)}
                placeholder="+1 012 3456 789"
                compact={compact}
            />
        </div>

        {/* Subject */}
        <div>
            <label className={`${compact ? 'text-[12px]' : 'text-[12px] md:text-[13px]'} font-bold text-zinc-900 mb-2 block`}>
                Select Subject?
            </label>
            <div className="flex flex-wrap gap-x-3 md:gap-x-5 gap-y-1.5">
                {subjects.map((subject) => (
                    <label key={subject} className="flex items-center gap-1.5 cursor-pointer group" onClick={() => onSubjectChange(subject)}>
                        <div className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center transition-all shrink-0 ${formData.subject === subject ? 'bg-[#1e3a8a] border-[#1e3a8a]' : 'border-zinc-300 group-hover:border-zinc-400'}`}>
                            {formData.subject === subject && <div className="w-1 h-1 bg-white rounded-full"></div>}
                        </div>
                        <span className="text-[11px] md:text-[12px] text-zinc-600">{subject}</span>
                    </label>
                ))}
            </div>
        </div>

        {/* Message */}
        <div className="flex-1 min-h-0">
            <label className={`${compact ? 'text-[11px]' : 'text-[11px] md:text-[12px]'} font-semibold text-zinc-500 mb-1 block`}>Message*</label>
            <textarea
                value={formData.message}
                onChange={(e) => onChange('message', e.target.value)}
                className={`w-full h-full border border-zinc-200 rounded-lg px-3 text-zinc-900 resize-none focus:border-[#1e3a8a] focus:ring-2 focus:ring-blue-100 outline-none transition-all bg-white placeholder:text-zinc-300 ${compact ? 'py-2 text-[12px] min-h-[60px]' : 'py-2 md:py-2.5 text-[13px] md:text-[14px] min-h-[60px]'}`}
                placeholder="Write your message.."
            ></textarea>
        </div>

        {/* Submit */}
        <div className="flex justify-end shrink-0">
            <button
                type="submit"
                className={`bg-[#1e3a8a] hover:bg-[#152c6f] text-white rounded-lg font-semibold shadow-lg shadow-blue-900/10 transition-all active:scale-[0.97] hover:shadow-xl ${compact ? 'w-full px-6 py-2.5 text-[13px]' : 'w-full sm:w-auto px-7 py-2.5 text-[13px] md:text-[14px]'}`}
            >
                Send Message
            </button>
        </div>
    </form>
);

/* ─── FORM INPUT ─────────────────────────────────── */
const FormInput: React.FC<FormInputProps> = ({ label, type = 'text', value, onChange, placeholder = '', compact = false }) => (
    <div>
        <label className={`${compact ? 'text-[11px]' : 'text-[11px] md:text-[12px]'} font-semibold text-zinc-500 mb-1 block`}>{label}</label>
        <input
            type={type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className={`w-full border border-zinc-200 rounded-lg px-3 text-zinc-900 focus:border-[#1e3a8a] focus:ring-2 focus:ring-blue-100 outline-none transition-all bg-white placeholder:text-zinc-300 ${compact ? 'py-2 text-[12px]' : 'py-2 md:py-2.5 text-[13px] md:text-[14px]'}`}
        />
    </div>
);

export default Support;