import React, { useState } from 'react';
import { Briefcase, Globe, Video } from 'lucide-react';
import InterviewView from './InterviewView';
import JobView from './JobView';
import FreelanceView from './FreelanceView';
import { motion, AnimatePresence } from 'framer-motion';

interface TabButtonProps {
    active: boolean;
    onClick: () => void;
    children: React.ReactNode;
    icon: React.ElementType;
}

const TabButton = ({ active, onClick, children, icon: Icon }: TabButtonProps) => (
    <button
        onClick={onClick}
        className={`flex items-center pb-3 pt-1 px-4 md:px-8 xl:px-10 border-b-[2px] gap-2 text-[13px] font-medium transition-all whitespace-nowrap shrink-0 ${active
            ? 'border-blue-600 text-blue-600'
            : 'border-transparent text-zinc-400 hover:text-zinc-600 hover:border-zinc-200'
            }`}
    >
        <Icon size={16} />
        {children}
    </button>
);

const StatsPanel = () => {
    const [activeTab, setActiveTab] = useState('interview'); // 'interview', 'job', 'freelance'

    return (
        <div className="flex flex-col h-full bg-white overflow-hidden">
            {/* Tabs Header */}
            <div className="flex gap-4 md:gap-12 xl:gap-20 border-b border-zinc-100 mb-4 shrink-0 px-1 overflow-x-auto no-scrollbar">
                <TabButton
                    active={activeTab === 'interview'}
                    onClick={() => setActiveTab('interview')}
                    icon={Video}
                >
                    Interview
                </TabButton>
                <TabButton
                    active={activeTab === 'job'}
                    onClick={() => setActiveTab('job')}
                    icon={Briefcase}
                >
                    Job
                </TabButton>
                <TabButton
                    active={activeTab === 'freelance'}
                    onClick={() => setActiveTab('freelance')}
                    icon={Globe}
                >
                    Freelance
                </TabButton>
            </div>

            {/* Content Area */}
            <div className="flex-1 min-h-0 relative">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.2 }}
                        className="h-full"
                    >
                        {activeTab === 'interview' && <InterviewView />}
                        {activeTab === 'job' && <JobView />}
                        {activeTab === 'freelance' && <FreelanceView />}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
};

export default StatsPanel;
