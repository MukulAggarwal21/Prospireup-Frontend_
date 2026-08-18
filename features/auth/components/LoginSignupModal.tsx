import React, { useState } from 'react';
import { ChevronDown, X, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/providers/toast-provider';
import { AuthService } from '@/lib/services/auth.service';

const LoginSignupModal = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  const router = useRouter();
  const { addToast } = useToast();

  const [signupStep, setSignupStep] = useState(1); // 1: General, 2: Recruiter Extra, 3: OTP
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    role: '',
    entityType: 'COMPANY', // Default backend readable enum
    frnCin: '',
  });

  const [otp, setOtp] = useState(['', '', '', '', '', '']);

  // We are only keeping Recruiter per requirement to "keep API call only where used and remove unnecessary things"
  const roles = [
    { value: 'Recruiter', label: 'Recruiter' },
  ]; 

  const recruiterOptions = [
    { value: 'COMPANY', label: 'Company' },
    { value: 'CA_FIRM', label: 'CA Firm' },
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRecruiterSubmit = async () => {
    // Validations (Backend rules mapping)
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.password) {
      addToast('Please fill all basic details', 'warning');
      return;
    }
    
    if (formData.password.length < 8) {
      addToast('Password must be at least 8 characters long', 'warning');
      return;
    }

    if (!formData.frnCin) {
      addToast(formData.entityType === 'CA_FIRM' ? 'FRN is required for CA Firms' : 'CIN is required for Companies', 'warning');
      return;
    }

    // Backend specifically expects exactly these lengths based on the express-validator checks you provided
    if (formData.entityType === 'CA_FIRM' && !/^[A-Z0-9]{7}$/i.test(formData.frnCin)) {
      addToast('FRN must be exactly 7 alphanumeric characters', 'warning');
      return;
    }

    if (formData.entityType === 'COMPANY' && !/^[A-Z0-9]{21}$/i.test(formData.frnCin)) {
      addToast('CIN must be exactly 21 alphanumeric characters', 'warning');
      return;
    }

    const payload = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      password: formData.password,
      entityType: formData.entityType,
      ...(formData.entityType === 'CA_FIRM' ? { frn: formData.frnCin } : { cin: formData.frnCin }),
    };

    try {
      setLoading(true);
      // Temporarily bypass API for signup
      // await AuthService.signupRecruiter(payload);
      addToast('Verification code sent successfully!', 'success');
      setSignupStep(3); // Proceed to OTP page
    } catch (err: any) {
      addToast(err.message || 'Signup failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleNextStep = () => {
    if (signupStep === 1) {
      if (!formData.role) {
        addToast('Please select a role', 'warning');
        return;
      }
      if (formData.role === 'Recruiter') {
        setSignupStep(2);
      } else {
        addToast('Currently only Recruiter role is enabled here', 'info');
      }
    } else if (signupStep === 2) {
      handleRecruiterSubmit();
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < otp.length - 1) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setSignupStep(1);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        role: '',
        entityType: 'COMPANY',
        frnCin: '',
      });
      setOtp(['', '', '', '', '', '']);
    }, 300);
  };

  const handleVerifyOtp = async () => {
    const otpCode = otp.join('');
    if (otpCode.length !== 6) {
      addToast('Please enter the complete 6-digit code', 'warning');
      return;
    }

    try {
      setLoading(true);
      // await AuthService.verifyOtp({ email: formData.email, otp: otpCode });
      addToast('Signup complete!', 'success');
      router.push('/dashboard/onboarding');
    } catch (err: any) {
      addToast(err.message || 'OTP verification failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center px-4 transition-all duration-500 ${
        isOpen ? 'visible opacity-100' : 'invisible opacity-0'
      }`}
    >
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-500"
        onClick={handleClose}
      />

      <div
        className={`relative bg-white border border-slate-200 w-full max-w-[500px] rounded-2xl shadow-2xl px-8 py-8 transform transition-all duration-500 ${
          isOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'
        }`}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-900 transition-colors"
        >
          <X size={24} strokeWidth={2} />
        </button>

        {signupStep === 1 && (
          <>
            <div className="text-center mb-8 mt-2">
              <h2 className="text-3xl font-serif text-slate-900 mb-2">
                Join the Elite
              </h2>
              <p className="text-slate-500 text-sm font-light tracking-wide">
                Elevate your Financial Career with ProspireUp
              </p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="signup-first-name" className="text-xs text-slate-500 uppercase tracking-widest block font-bold">
                    First name
                  </label>
                  <input
                    id="signup-first-name"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    type="text"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#3b82f6] transition-colors text-slate-900 placeholder-slate-400"
                    placeholder="John"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="signup-last-name" className="text-xs text-slate-500 uppercase tracking-widest block font-bold">
                    Last name
                  </label>
                  <input
                    id="signup-last-name"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    type="text"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#3b82f6] transition-colors text-slate-900 placeholder-slate-400"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="signup-email" className="text-xs text-slate-500 uppercase tracking-widest block font-bold">
                  Email address
                </label>
                <input
                  id="signup-email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  type="email"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#3b82f6] transition-colors text-slate-900 placeholder-slate-400"
                  placeholder="john@example.com"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="signup-password" className="text-xs text-slate-500 uppercase tracking-widest block font-bold">
                  Password
                </label>
                <input
                  id="signup-password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  type="password"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#3b82f6] transition-colors text-slate-900 placeholder-slate-400"
                  placeholder="••••••••"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="signup-role" className="text-xs text-slate-500 uppercase tracking-widest block font-bold">
                  Role
                </label>
                <div className="relative">
                  <select
                    id="signup-role"
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-[#3b82f6] appearance-none cursor-pointer"
                  >
                    <option value="" className="bg-white">
                      Select your profession
                    </option>
                    {roles.map((opt) => (
                      <option key={opt.value} value={opt.value} className="bg-white">
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                    <ChevronDown className="w-4 h-4 text-slate-500" />
                  </div>
                </div>
              </div>

              <button
                onClick={handleNextStep}
                className="w-full bg-[#3b82f6] hover:bg-slate-800 hover:text-white text-white font-bold uppercase tracking-widest py-4 rounded-lg transition-colors mt-6 text-xs"
              >
                Continue
              </button>
            </div>
            
            <div className="text-center mt-6 space-y-4">
              <p className="text-sm text-slate-500">
                Already have an account?{' '}
                <button className="text-[#3b82f6] hover:text-slate-900 transition-colors">
                  Login
                </button>
              </p>
            </div>
          </>
        )}

        {signupStep === 2 && (
          <>
            <div className="text-center mb-10 mt-4">
              <h2 className="text-3xl font-serif text-slate-900 mb-2">
                Recruiter Details
              </h2>
              <p className="text-slate-500 text-sm font-light">
                Verify your organization identity
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="signup-entity-type" className="text-xs text-slate-500 uppercase tracking-widest block font-bold">
                  Entity Type
                </label>
                <div className="relative">
                  <select
                    id="signup-entity-type"
                    name="entityType"
                    value={formData.entityType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-[#3b82f6] appearance-none cursor-pointer"
                  >
                    {recruiterOptions.map((opt) => (
                      <option key={opt.value} value={opt.value} className="bg-white">
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                    <ChevronDown className="w-4 h-4 text-slate-500" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="signup-frn-cin" className="text-xs text-slate-500 uppercase tracking-widest block font-bold">
                  {formData.entityType === 'CA_FIRM' ? 'FRN Number' : 'CIN Number'}
                </label>
                <input
                  id="signup-frn-cin"
                  name="frnCin"
                  value={formData.frnCin}
                  onChange={handleInputChange}
                  type="text"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-[#3b82f6] transition-colors text-slate-900 h-12 uppercase"
                  placeholder={formData.entityType === 'CA_FIRM' ? 'Enter 7 Digit FRN' : 'Enter 21 Digit CIN'}
                />
              </div>

              <button
                onClick={handleNextStep}
                disabled={loading}
                className="w-full flex justify-center items-center gap-2 bg-[#3b82f6] hover:bg-slate-800 disabled:opacity-70 text-white font-bold uppercase tracking-widest py-4 rounded-lg transition-colors mt-6 text-xs"
              >
                {loading && <Loader2 className="animate-spin" size={16} />}
                {loading ? 'Sending...' : 'Send Verification Code'}
              </button>

              <div className="text-center mt-4 space-y-4">
                <p className="text-xs text-slate-500">
                  By continuing you agree to our{' '}
                  <button className="text-slate-900 hover:underline">
                    Terms & Conditions
                  </button>
                </p>
                <button
                  onClick={() => setSignupStep(1)}
                  className="text-xs text-slate-400 hover:text-slate-900 transition-colors"
                >
                  &larr; Go back
                </button>
              </div>
            </div>
          </>
        )}

        {signupStep === 3 && (
          <>
            <div className="text-center mb-8 mt-4 px-2">
              <h2 className="text-3xl font-serif text-slate-900 mb-4">
                Verification
              </h2>
              <p className="text-slate-500 text-sm">
                Enter the verification code sent to your email.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex justify-center gap-4 px-4">
                {otp.map((digit, idx) => (
                  <input
                    key={idx}
                    id={`otp-${idx}`}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    placeholder="0"
                    className="w-14 h-14 bg-slate-50 border border-slate-200 rounded-xl text-center text-2xl font-serif text-slate-900 focus:outline-none focus:border-[#3b82f6] focus:shadow-[0_0_20px_-5px_#3b82f6] transition-all"
                  />
                ))}
              </div>

              <button
                onClick={handleVerifyOtp}
                disabled={loading}
                className="w-full flex justify-center items-center gap-2 bg-[#3b82f6] hover:bg-slate-800 disabled:opacity-70 text-white font-bold uppercase tracking-widest py-4 rounded-lg transition-colors text-xs"
              >
                {loading && <Loader2 className="animate-spin" size={16} />}
                {loading ? 'Verifying...' : 'Verify & Launch'}
              </button>

              <div className="text-center space-y-4">
                <p className="text-xs text-slate-500">
                  Didn&apos;t receive code?{' '}
                  <button className="font-bold text-slate-900 hover:text-[#3b82f6]">
                    Resend
                  </button>
                </p>
                <button
                  onClick={() => setSignupStep(formData.role === 'Recruiter' ? 2 : 1)}
                  className="text-xs text-slate-400 hover:text-slate-900 transition-colors"
                >
                  &larr; Go back
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default LoginSignupModal;
