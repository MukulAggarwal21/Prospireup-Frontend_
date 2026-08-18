import React from 'react';
import ProspireUpLanding from './ProspireUpLanding';
import LandingAbout from './LandingAbout';
import Missons from './Missons';
import FeaturesSection from './FeaturesSection';
import FreelancePage from './FreelancePage';
import MockInterviewSessions from './MockInterviewSessions';
import WhyChooseUs from './WhyChooseUs';
import ExpertCTASection from './ExpertCTASection';
import BlogSection from './BlogSection';
import Footer from './Footer';

import  LoginSignupModal  from '@/features/auth/components/LoginSignupModal';

const LandingPage = () => {
    const [isLoginOpen, setIsLoginOpen] = React.useState(false);

    return (
        <div className="font-sans text-gray-900 antialiased selection:bg-blue-100 selection:text-blue-900">
            <ProspireUpLanding onSignIn={() => setIsLoginOpen(true)} />
            <LandingAbout />
            <Missons />
            <FeaturesSection />
            <FreelancePage />
            <MockInterviewSessions />
            <WhyChooseUs />
            <ExpertCTASection />
            <BlogSection onJoinClick={() => setIsLoginOpen(true)} />
            <Footer />

            <LoginSignupModal
                isOpen={isLoginOpen}
                onClose={() => setIsLoginOpen(false)}
            />
        </div>
    );
};

export default LandingPage;
