
import React from 'react';
import { X, Calendar, Clock, ChevronDown, Check, FileText } from 'lucide-react';

interface ModalOverlayProps {
    onClose: () => void;
    children: React.ReactNode;
}

const ModalOverlay = ({ onClose, children }: ModalOverlayProps) => (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-[2px] transition-opacity">
        <div
            className="fixed inset-0"
            onClick={onClose}
        ></div>
        <div className="bg-white rounded-xl shadow-2xl w-[650px] relative z-10 animate-in fade-in zoom-in-95 duration-200 p-8 border border-zinc-100 max-h-[90vh] overflow-y-auto no-scrollbar">
            {children}
        </div>
    </div>
);

// Input Field Helper
interface InputFieldProps {
    label: string;
    placeholder: string;
    icon?: React.ElementType;
    rightLabel?: string;
    type?: string;
    value?: string | number;
    className?: string;
    multiline?: boolean;
    readOnly?: boolean;
    rows?: number;
}

const InputField = ({ label, placeholder, icon: Icon, rightLabel, type = "text", value, className = "", multiline = false, readOnly = false, rows = 2 }: InputFieldProps) => (
    <div className="mb-3 last:mb-0">
        <div className="flex justify-between mb-1.5">
            <label className="text-[13px] font-bold text-zinc-900">{label}</label>
            {rightLabel && <span className="text-[12px] text-[#2F65E4] cursor-pointer hover:underline font-medium">{rightLabel}</span>}
        </div>
        <div className="relative">
            {multiline ? (
                <textarea
                    placeholder={placeholder}
                    rows={rows}
                    readOnly={readOnly}
                    className={`w-full bg-[#F9FAFB] border border-zinc-100 rounded-lg px-4 py-2.5 text-[13px] text-zinc-700 focus:outline-none focus:ring-2 focus:ring-[#2F65E4]/20 focus:border-[#2F65E4] transition-all resize-none no-scrollbar ${className}`}
                />
            ) : (
                <input
                    type={type}
                    placeholder={placeholder}
                    defaultValue={value}
                    readOnly={readOnly}
                    className={`w-full bg-[#F9FAFB] border border-zinc-100 rounded-lg px-4 py-2.5 text-[13px] text-zinc-700 focus:outline-none focus:ring-2 focus:ring-[#2F65E4]/20 focus:border-[#2F65E4] transition-all ${className}`}
                />
            )}

            {Icon && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400">
                    <Icon size={16} />
                </div>
            )}
        </div>
    </div>
);

interface MeetingModalProps {
    onClose: () => void;
}

export const JoinMeetingModal = ({ onClose }: MeetingModalProps) => {
    return (
        <ModalOverlay onClose={onClose}>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-[24px] font-bold text-zinc-700">Join Meeting</h2>
                <X size={20} className="text-zinc-400 hover:text-zinc-600 cursor-pointer transition-colors" onClick={onClose} />
            </div>

            <InputField
                label="Enter Meeting Code"
                placeholder="Enter meeting code"
                rightLabel="Reset"
                icon={ChevronDown}
            />

            <div className="flex gap-4 mt-6">
                <button
                    onClick={onClose}
                    className="flex-1 bg-[#F3F0FF] hover:bg-[#EBE5FF] text-[#5B4CFF] py-3 rounded-lg text-[14px] font-semibold transition-colors"
                >
                    Cancel
                </button>
                <button className="flex-1 bg-[#2F49AD] hover:bg-[#263C8F] text-white py-3 rounded-lg text-[14px] font-semibold transition-colors">
                    Request
                </button>
            </div>
        </ModalOverlay>
    );
};

export const ScheduleMeetingModal = ({ onClose }: MeetingModalProps) => {
    return (
        <ModalOverlay onClose={onClose}>
            <div className="flex justify-between items-start mb-1">
                <h2 className="text-[22px] font-bold text-zinc-900">Meeting Details</h2>
                <X size={20} className="text-zinc-400 hover:text-zinc-600 cursor-pointer transition-colors" onClick={onClose} />
            </div>
            <p className="text-[13px] text-zinc-500 font-medium mb-5">Date & Time</p>

            {/* Date & Time Row */}
            <div className="flex gap-5 mb-3">
                <div className="flex-1">
                    <label className="text-[12px] text-zinc-400 mb-1 block">Date</label>
                    <div className="relative">
                        <input type="text" readOnly defaultValue="09-10-2025" className="w-full bg-[#F9FAFB] border border-zinc-100 rounded-lg pl-4 pr-10 py-2.5 text-[13px] text-zinc-700" />
                        <div className="absolute right-2 top-1/2 -translate-y-1/2 bg-zinc-200 p-1 rounded hover:bg-zinc-300 cursor-pointer transition-colors">
                            <Calendar size={14} className="text-zinc-600" />
                        </div>
                    </div>
                </div>
                <div className="flex-1">
                    <label className="text-[12px] text-zinc-400 mb-1 block">Time</label>
                    <div className="relative">
                        <input type="text" readOnly defaultValue="09:30 AM" className="w-full bg-[#F9FAFB] border border-zinc-100 rounded-lg pl-4 pr-10 py-2.5 text-[13px] text-zinc-700" />
                        <div className="absolute right-2 top-1/2 -translate-y-1/2 bg-zinc-200 p-1 rounded hover:bg-zinc-300 cursor-pointer transition-colors">
                            <Clock size={14} className="text-zinc-600" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Agenda & Invited Row */}
            <div className="flex gap-5 mb-1">
                <div className="flex-1">
                    <InputField
                        label="Agenda"
                        placeholder=""
                        value="UI/UX Interview"
                        readOnly={true}
                    />
                </div>
                <div className="flex-1">
                    <InputField
                        label="Invited"
                        placeholder=""
                        value="Sridhar Pillai"
                        readOnly={true}
                    />
                </div>
            </div>

            <InputField
                label="Job Description"
                placeholder="Ener Job Description"
                multiline={true}
                rows={6}
                className="h-[150px]"
                readOnly={true}
            />

            {/* Resume & Pay Row */}
            <div className="flex gap-5 mb-6 mt-3">
                <div className="flex-1">
                    <label className="text-[12px] text-zinc-400 mb-1.5 block">Resume</label>
                    <div className="flex items-center gap-3 bg-white border border-zinc-100 rounded-lg p-2 pr-4 shadow-sm w-fit">
                        <div className="w-8 h-8 flex items-center justify-center bg-red-100 rounded text-red-500">
                            <FileText size={16} />
                        </div>
                        <span className="text-[12px] font-bold text-zinc-700">Sridhar_Resume.PDF</span>
                    </div>
                </div>
                <div className="flex-1">
                    <label className="text-[12px] text-zinc-400 mb-1.5 block">Pay</label>
                    <div className="relative max-w-[140px]">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 text-[13px]">₹</span>
                        <input type="text" readOnly defaultValue="8,000" className="w-full bg-[#F9FAFB] border border-zinc-100 rounded-lg pl-8 pr-10 py-2.5 text-[13px] text-zinc-700 font-medium" />
                        <div className="absolute right-2 top-1/2 -translate-y-1/2 bg-zinc-200 px-2 py-0.5 rounded text-[11px] font-bold text-zinc-600">
                            ₹
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex gap-4">
                <button
                    onClick={onClose}
                    className="flex-1 bg-[#F3F0FF] hover:bg-[#EBE5FF] text-[#5B4CFF] py-3 rounded-lg text-[14px] font-semibold transition-colors"
                >
                    Cancel
                </button>
                <button className="flex-1 bg-[#2F49AD] hover:bg-[#263C8F] text-white py-3 rounded-lg text-[14px] font-semibold transition-colors shadow-lg shadow-blue-900/10">
                    Join Meeting
                </button>
            </div>
        </ModalOverlay>
    );
};

export const NewMeetingModal = ({ onClose }: MeetingModalProps) => {
    return (
        <ModalOverlay onClose={onClose}>
            <h2 className="text-[28px] font-bold text-zinc-700 mb-2">New Meeting</h2>
            <p className="text-zinc-500 mb-8">Start an instant meeting with your team.</p>

            <InputField
                label="Meeting Title"
                placeholder="Team Sync"
            />

            <div className="flex gap-4 mt-8">
                <button
                    onClick={onClose}
                    className="flex-1 bg-[#F9FAFB] hover:bg-[#F3F4F6] text-zinc-700 py-3.5 rounded-lg text-[15px] font-semibold transition-colors border border-zinc-200"
                >
                    Cancel
                </button>
                <button className="flex-1 bg-black hover:bg-zinc-800 text-white py-3.5 rounded-lg text-[15px] font-semibold transition-colors">
                    Start Now
                </button>
            </div>
        </ModalOverlay>
    );
};
