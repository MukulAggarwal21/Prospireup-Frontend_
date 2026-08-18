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
  companyDescription: string;
  employeeCount: string;
  roleInCompany: string;
  area: string;
  street: string;
  city: string;
  entityType: EntityType;
  caFirmType: string;
  cin: string;
  isAuthorizedRecruiter: boolean;
  acceptTerms: boolean;
}

const initialState: OnboardingFormState = {
  logoFile: null,
  logoPreview: null,
  companyName: '',
  workEmail: '',
  companyDescription: '',
  employeeCount: '',
  roleInCompany: '',
  area: '',
  street: '',
  city: '',
  entityType: 'CA_FIRM',
  caFirmType: '',
  cin: '',
  isAuthorizedRecruiter: false,
  acceptTerms: false,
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
    setFormData((prev) => ({ ...prev, entityType: type, caFirmType: '', cin: '' }));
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
        companyDescription: formData.companyDescription,
        employeeCount: formData.employeeCount,
        roleInCompany: formData.roleInCompany,
        area: formData.area,
        street: formData.street,
        city: formData.city,
        entityType: formData.entityType,
        caFirmType: formData.caFirmType || undefined,
        cin: formData.cin || undefined,
        logoFile: formData.logoFile,
        isAuthorizedRecruiter: formData.isAuthorizedRecruiter,
        acceptTerms: formData.acceptTerms,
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
