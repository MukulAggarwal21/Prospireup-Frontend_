import { useState, useEffect, useCallback } from 'react';
import {
    fetchCompanyProfile,
    updateCompanyProfile,
    fetchSecuritySettings,
    fetchNotificationSettings,
    updateSecuritySetting,
    updateNotificationSetting,
    changePassword as apiChangePassword,
    CompanyProfile,
    SecuritySettings,
    NotificationSettings,
    TeamMember as ServiceTeamMember,
} from '@/services/profile.service';

import { PasswordState, ProfileData } from '@/types/profile';

/**
 * useProfile — Master hook for the Account/Profile page.
 * Loads all section data on mount for instant tab switching.
 * Optimistic UI updates for toggles, with rollback on failure.
 */
const useProfile = () => {
    // ── Loading & Error State ──
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // ── Edit Mode ──
    const [isEditing, setIsEditing] = useState(false);

    // ── Data State ──
    const [profile, setProfile] = useState<ProfileData | null>(null);
    const [security, setSecurity] = useState<SecuritySettings | null>(null);
    const [notifications, setNotifications] = useState<NotificationSettings | null>(null);

    // ── Per-toggle saving indicators ──
    const [savingSecurity, setSavingSecurity] = useState<Record<keyof SecuritySettings, boolean>>({} as any);
    const [savingNotifications, setSavingNotifications] = useState<Record<keyof NotificationSettings, boolean>>({} as any);

    // ── Password State ──
    const [passwordState, setPasswordState] = useState<PasswordState>({
        loading: false,
        success: false,
        error: null,
    });

    // ── Normalize API profile data ──
 const normalizeProfile = (data: CompanyProfile): ProfileData => ({
  name: data.name ?? '',
  coverImage: data.coverImage,
  workEmail: data.workEmail ?? '',
  frnCin: data.frnCin ?? '',
  companyDescription: data.companyDescription ?? '',
  employeeCount: data.employeeCount ?? '',
  companyStreet: data.companyStreet ?? '',
  companyArea: data.companyArea ?? '',
  companyCity: data.companyCity ?? '',
  contactNumber: data.contactNumber ?? '',
  linkedinProfile: data.linkedinProfile ?? '',
  entityType: data.entityType ?? '',
  about: data.about ?? '',
  personalInfo: {
    firstName: data.personalInfo?.firstName ?? '',
    lastName: data.personalInfo?.lastName ?? '',
    email: data.personalInfo?.email ?? '',
    gender: data.personalInfo?.gender ?? '',
    dateOfBirth: data.personalInfo?.dateOfBirth ?? '',
    avatar: data.personalInfo?.avatar ?? '',
  },
  contactDetails: {
    phoneNumber: data.contactDetails?.phoneNumber ?? '',
    country: data.contactDetails?.country ?? '',
    address: data.contactDetails?.address ?? '',
  },
  team: data.team ?? [],
  verified: data.verified ?? false,
  tagline: data.tagline ?? '',
  type: data.type ?? '',
  location: data.location ?? '',
  size: data.size ?? '',
  workMode: data.workMode ?? '',
  socialLinks: {
    instagram: data.socialLinks?.instagram ?? '',
    linkedin: data.socialLinks?.linkedin ?? '',
    twitter: data.socialLinks?.twitter ?? '',
    website: data.socialLinks?.website ?? '',
    email: data.socialLinks?.email ?? '',
  },
});
    // ── Initial Data Load ──
    useEffect(() => {
        let active = true;

        const loadAll = async () => {
            try {
                setLoading(true);
                setError(null);

                const [profileRes, securityRes, notifRes] = await Promise.all([
                    fetchCompanyProfile(),
                    fetchSecuritySettings(),
                    fetchNotificationSettings(),
                ]);

                if (!active) return;

                if (profileRes.success) setProfile(normalizeProfile(profileRes.data));
                if (securityRes.success) setSecurity(securityRes.data);
                if (notifRes.success) setNotifications(notifRes.data);
            } catch {
                if (active) {
                    setError('Failed to load profile data. Please try again.');
                }
            } finally {
                if (active) setLoading(false);
            }
        };

        loadAll();

        return () => {
            active = false;
        };
    }, []);

    // ── Security Toggle (Optimistic UI + Rollback) ──
    const toggleSecurity = useCallback(
        async (key: keyof SecuritySettings) => {
            if (!security || savingSecurity[key]) return;

            const prevValue = security[key];
            const newValue = !prevValue;

            setSecurity((prev) => (prev ? { ...prev, [key]: newValue } : prev));
            setSavingSecurity((prev) => ({ ...prev, [key]: true }));

            try {
                await updateSecuritySetting(key, newValue);
            } catch {
                setSecurity((prev) => (prev ? { ...prev, [key]: prevValue } : prev));
            } finally {
                setSavingSecurity((prev) => ({ ...prev, [key]: false }));
            }
        },
        [security, savingSecurity]
    );

    // ── Notification Toggle (Optimistic UI + Rollback) ──
    const toggleNotification = useCallback(
        async (key: keyof NotificationSettings) => {
            if (!notifications || savingNotifications[key]) return;

            const prevValue = notifications[key];
            const newValue = !prevValue;

            setNotifications((prev) => (prev ? { ...prev, [key]: newValue } : prev));
            setSavingNotifications((prev) => ({ ...prev, [key]: true }));

            try {
                await updateNotificationSetting(key, newValue);
            } catch {
                setNotifications((prev) => (prev ? { ...prev, [key]: prevValue } : prev));
            } finally {
                setSavingNotifications((prev) => ({ ...prev, [key]: false }));
            }
        },
        [notifications, savingNotifications]
    );

    // ── Change Password ──
    const handleChangePassword = useCallback(
        async ({ oldPassword, newPassword }: { oldPassword: string; newPassword: string }) => {
            setPasswordState({ loading: true, success: false, error: null });

            try {
                const res = await apiChangePassword({ oldPassword, newPassword });

                if (res.success) {
                    setPasswordState({ loading: false, success: true, error: null });
                } else {
                    setPasswordState({ loading: false, success: false, error: res.error || 'Failed to change password.' });
                }
                return res;
            } catch {
                const errState = { loading: false, success: false, error: 'An unexpected error occurred.' };
                setPasswordState(errState);
                return { success: false, error: errState.error };
            }
        },
        []
    );

    const resetPasswordState = useCallback(() => {
        setPasswordState({ loading: false, success: false, error: null });
    }, []);

    // ── Update Profile (Edit Mode Save) ──
    const updateProfile = useCallback(async (updates: Partial<CompanyProfile>) => {
        try {
            const res = await updateCompanyProfile(updates);
            if (res.success) {
                setProfile(normalizeProfile(res.data));
                setIsEditing(false);
                return { success: true };
            }
            return { success: false, error: 'Failed to update profile.' };
        } catch {
            return { success: false, error: 'An unexpected error occurred.' };
        }
    }, []);

    return {
        loading,
        error,
        profile,
        security,
        notifications,
        savingSecurity,
        savingNotifications,
        passwordState,
        isEditing,

        setIsEditing,
        updateProfile,
        toggleSecurity,
        toggleNotification,
        handleChangePassword,
        resetPasswordState,
    };
};

export default useProfile;