'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/providers/toast-provider';
import { OnboardingService, RecruiterProfilePayload } from '@/lib/services/onboarding.service';

export type EntityType = 'CA_FIRM' | 'COMPANY';

export interface OnboardingFormState {
  logoFile: File | null;
  logoPreview: string | null;
  companyName: string;
  workEmail: string;
  description: string;
  employeeCount: string;
  recruiterRole: string;
  areaAddress: string;
  city: string;
  state: string;
  country: string;
  entityType: EntityType;
  firmType: string;
  cin: string;
  isAuthorizedRecruiter: boolean;
  acceptedTermsAndConditions: boolean;
  linkedinProfile: string;
  website: string;
}

const initialState: OnboardingFormState = {
  logoFile: null,
  logoPreview: null,
  companyName: '',
  workEmail: '',
  description: '',
  employeeCount: '',
  recruiterRole: '',
  areaAddress: '',
  city: '',
  state: '',
  country: '',
  entityType: 'CA_FIRM',
  firmType: '',
  cin: '',
  isAuthorizedRecruiter: false,
  acceptedTermsAndConditions: false,
  linkedinProfile: '',
  website: '',
};

export function useRecruiterOnboarding() {
  const router = useRouter();
  const { addToast } = useToast();
  const [formData, setFormData] = useState<OnboardingFormState>(initialState);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked =
      type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleLogoChange = (file: File | null, preview: string | null) => {
    setFormData((prev) => ({ ...prev, logoFile: file, logoPreview: preview }));
  };

  const handleEntityTypeChange = (type: EntityType) => {
    setFormData((prev) => ({ ...prev, entityType: type, firmType: '', cin: '' }));
  };

  const handleCheckboxToggle = (name: keyof OnboardingFormState) => {
    setFormData((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const payload: RecruiterProfilePayload = {
        companyName: formData.companyName,
        workEmail: formData.workEmail,
        description: formData.description,
        employeeCount: formData.employeeCount ? Number(formData.employeeCount.replace(/\D/g, '')) || formData.employeeCount : '', 
        recruiterRole: formData.recruiterRole,
        areaAddress: formData.areaAddress,
        city: formData.city,
        state: formData.state,
        country: formData.country,
        entityType: formData.entityType,
        firmType: formData.firmType || undefined,
        cin: formData.cin || undefined,
        logo: formData.logoFile,
        isAuthorizedRecruiter: formData.isAuthorizedRecruiter,
        acceptedTermsAndConditions: formData.acceptedTermsAndConditions,
        linkedinProfile: formData.linkedinProfile || undefined,
        website: formData.website || undefined,
      };
      // TODO: Replace with actual API when backend is ready
      await OnboardingService.submitRecruiterProfile(payload);
      addToast('Profile saved successfully!', 'success');
      router.push('/dashboard');
    } catch (err: any) {
      addToast(err.message || 'Failed to save profile', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSkip = () => {
    router.push('/dashboard');
  };

  return {
    formData,
    loading,
    handleChange,
    handleLogoChange,
    handleEntityTypeChange,
    handleCheckboxToggle,
    handleSubmit,
    handleSkip,
  };
}
