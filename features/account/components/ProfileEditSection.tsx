import React, { useState, useCallback, useRef, memo } from 'react';

/**
 * ProfileEditSection — Full-page edit form for company & personal profile.
 *
 * Matches the provided design pixel-perfectly:
 * ┌─────────────────────────────────────────────────────┐
 * │  Cover image (with edit icon)                       │
 * │  Logo + Name (with edit icon)                       │
 * │  Company fields grid                                │
 * │  Entity type radio (CA FIRM / COMPANY)              │
 * │  Personal avatar + info                             │
 * │  Contact details (with inline Edit)                 │
 * │                                         [ Save ]    │
 * └─────────────────────────────────────────────────────┘
 */
import { ProfileData } from '../types/profile.types';

interface ProfileEditSectionProps {
    profile: ProfileData | null;
    onSave: (updates: any) => Promise<any>;
    onCancel: () => void;
}

const ProfileEditSection = memo(({ profile, onSave, onCancel }: ProfileEditSectionProps) => {
    // ── Local form state seeded from profile ──
    const [form, setForm] = useState(() => ({
        // Company fields
        workEmail: profile?.workEmail || '',
        frnCin: profile?.frnCin || '',
        companyDescription: profile?.companyDescription || '',
        employeeCount: profile?.employeeCount || '',
        companyStreet: profile?.companyStreet || '',
        companyArea: profile?.companyArea || '',
        companyCity: profile?.companyCity || '',
        contactNumber: profile?.contactNumber || '',
        linkedinProfile: profile?.linkedinProfile || '',
        entityType: profile?.entityType || 'CA_FIRM',
        // Personal info
        firstName: profile?.personalInfo?.firstName || '',
        lastName: profile?.personalInfo?.lastName || '',
        email: profile?.personalInfo?.email || '',
        gender: profile?.personalInfo?.gender || '',
        dateOfBirth: profile?.personalInfo?.dateOfBirth || '',
        personalAvatar: profile?.personalInfo?.avatar || '',
        // Contact details
        phoneNumber: profile?.contactDetails?.phoneNumber || '',
        country: profile?.contactDetails?.country || '',
        address: profile?.contactDetails?.address || '',
    }));

    const [contactEditing, setContactEditing] = useState(false);
    const [saving, setSaving] = useState(false);

    const coverInputRef = useRef<HTMLInputElement>(null);
    const avatarInputRef = useRef<HTMLInputElement>(null);

    // ── Handlers ──
    const handleChange = useCallback((field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm((prev) => ({ ...prev, [field]: e.target.value }));
    }, []);

    const handleEntityChange = useCallback((value: string) => {
        setForm((prev) => ({ ...prev, entityType: value }));
    }, []);

    const handleSave = useCallback(async () => {
        setSaving(true);
        try {
            await onSave({
                workEmail: form.workEmail,
                frnCin: form.frnCin,
                companyDescription: form.companyDescription,
                employeeCount: form.employeeCount,
                companyStreet: form.companyStreet,
                companyArea: form.companyArea,
                companyCity: form.companyCity,
                contactNumber: form.contactNumber,
                linkedinProfile: form.linkedinProfile,
                entityType: form.entityType,
                personalInfo: {
                    firstName: form.firstName,
                    lastName: form.lastName,
                    email: form.email,
                    gender: form.gender,
                    dateOfBirth: form.dateOfBirth,
                    avatar: form.personalAvatar,
                },
                contactDetails: {
                    phoneNumber: form.phoneNumber,
                    country: form.country,
                    address: form.address,
                },
            });
        } finally {
            setSaving(false);
        }
    }, [form, onSave]);

    const handlePersonalUpdate = useCallback(() => {
        // Visual feedback — the personal section "updates"
        // In a real app this would call a separate endpoint
    }, []);

    const handlePersonalCancel = useCallback(() => {
        setForm((prev) => ({
            ...prev,
            firstName: profile?.personalInfo?.firstName || '',
            lastName: profile?.personalInfo?.lastName || '',
            email: profile?.personalInfo?.email || '',
            gender: profile?.personalInfo?.gender || '',
            dateOfBirth: profile?.personalInfo?.dateOfBirth || '',
        }));
    }, [profile]);

    return (
        <div
            id="profile-edit-section"
            className="animate-in fade-in duration-300"
            style={{ fontFamily: 'Inter, Outfit, sans-serif' }}
        >
            {/* ═══════════════════════════════════════════════════
                COVER IMAGE + LOGO
            ═══════════════════════════════════════════════════ */}
            {/* Cover Image — separate container, matching ProfileHeader */}
            <div className="relative w-full h-[140px] md:h-[200px] rounded-t-xl overflow-hidden">
                <img
                    src={profile?.coverImage}
                    alt="Company cover"
                    className="w-full h-full object-cover"
                    loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />

                {/* Cover Edit Button */}
                <button
                    id="edit-cover-btn"
                    onClick={() => coverInputRef.current?.click()}
                    className="absolute top-4 right-4 w-9 h-9 bg-white/80 backdrop-blur-sm rounded-lg flex items-center justify-center text-zinc-600 hover:bg-white hover:text-[#2d3282] transition-all duration-200 shadow-sm hover:shadow-md"
                    aria-label="Edit cover image"
                >
                    <EditPenIcon size={16} />
                </button>
                <input
                    ref={coverInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    aria-label="Upload cover image"
                />
            </div>

            {/* Logo + Company Name — separate sibling, matching ProfileHeader layout */}
            <div className="relative px-5 md:px-6 pb-5">
                <div className="flex items-center gap-4">
                    {/* Logo — pulled up to overlap cover */}
                    <div className="w-[90px] h-[90px] md:w-[120px] md:h-[120px] -mt-12 md:-mt-16 rounded-2xl bg-gradient-to-br from-[#2d3282] to-[#1a1f5e] flex items-center justify-center shadow-xl border-4 border-white shrink-0">
                        <span
                            className="text-white font-bold text-xl md:text-2xl tracking-tight"
                            style={{ fontFamily: 'Outfit, sans-serif' }}
                        >
                            {profile?.name?.charAt(0) || 'P'}
                        </span>
                    </div>
                    {/* Name + Edit Icon */}
                    <div className="flex items-center gap-3 pt-2 md:pt-3">
                        <h1
                            className="text-lg md:text-xl font-bold text-zinc-800"
                            style={{ fontFamily: 'Outfit, sans-serif' }}
                        >
                            {profile?.name || 'ProspireUp'}
                        </h1>
                        <button
                            id="edit-name-btn"
                            className="w-7 h-7 flex items-center justify-center rounded-md text-zinc-400 hover:text-[#2d3282] hover:bg-zinc-50 transition-all duration-200"
                            aria-label="Edit company name"
                        >
                            <EditPenIcon size={14} />
                        </button>
                    </div>
                </div>
            </div>

            {/* ═══════════════════════════════════════════════════
                COMPANY FIELDS
            ═══════════════════════════════════════════════════ */}
            <div className="px-5 md:px-6 py-6 bg-white">
                {/* Row: Work Email + FRN/CIN */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
                    <FormField
                        id="edit-work-email"
                        label="Work Email"
                        placeholder="Eg : Shubham@ProspireUp.In"
                        value={form.workEmail}
                        onChange={handleChange('workEmail')}
                    />
                    <FormField
                        id="edit-frn-cin"
                        label="FRN/CIN"
                        placeholder="Eg : Shubham@ProspireUp.In"
                        value={form.frnCin}
                        onChange={handleChange('frnCin')}
                    />
                </div>

                {/* Company Description */}
                <div className="mt-5">
                    <label
                        htmlFor="edit-company-desc"
                        className="block text-sm font-semibold text-zinc-800 mb-2"
                    >
                        Company Discription
                    </label>
                    <textarea
                        id="edit-company-desc"
                        rows={4}
                        placeholder="Enter Company Description"
                        value={form.companyDescription}
                        onChange={handleChange('companyDescription')}
                        className="w-full px-4 py-3 text-sm text-zinc-700 placeholder-zinc-400 bg-white border border-zinc-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-[#2d3282]/20 focus:border-[#2d3282] transition-all duration-200"
                    />
                </div>

                {/* Row: Employee Count + Company Street + Company Area + Company City */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-5 mt-5">
                    <FormField
                        id="edit-employee-count"
                        label="Employee Count"
                        placeholder="Eg : Shubham@ProspireUp.In"
                        value={form.employeeCount}
                        onChange={handleChange('employeeCount')}
                    />
                    <FormField
                        id="edit-company-street"
                        label="Company Street"
                        placeholder="Eg : Shubham@ProspireUp.In"
                        value={form.companyStreet}
                        onChange={handleChange('companyStreet')}
                    />
                    <FormField
                        id="edit-company-area"
                        label="Company Area"
                        placeholder="Eg : Shubham@ProspireUp.In"
                        value={form.companyArea}
                        onChange={handleChange('companyArea')}
                    />
                    <FormField
                        id="edit-company-city"
                        label="Company City"
                        placeholder="Entery City"
                        value={form.companyCity}
                        onChange={handleChange('companyCity')}
                    />
                </div>

                {/* Row: Contact Number + LinkedIn Profile */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5 mt-5">
                    <FormField
                        id="edit-contact-number"
                        label="Contact Number"
                        placeholder="Eg : Shubham@ProspireUp.In"
                        value={form.contactNumber}
                        onChange={handleChange('contactNumber')}
                    />
                    <FormField
                        id="edit-linkedin-profile"
                        label="Linkedin Profile"
                        placeholder="Eg : Shubham@ProspireUp.In"
                        value={form.linkedinProfile}
                        onChange={handleChange('linkedinProfile')}
                    />
                </div>

                {/* ─── Divider ─── */}
                <div className="border-t border-zinc-100 my-7" />

                {/* ═══════════════════════════════════════════════════
                    ENTITY TYPE SELECTOR
                ═══════════════════════════════════════════════════ */}
                <div>
                    <h3 className="text-sm font-bold text-zinc-800 mb-3">
                        You're  CA FIRM Or COMPANY
                    </h3>
                    <div className="flex items-center gap-6">
                        <RadioOption
                            id="entity-ca-firm"
                            label="CA FIRM"
                            checked={form.entityType === 'CA_FIRM'}
                            onChange={() => handleEntityChange('CA_FIRM')}
                        />
                        <RadioOption
                            id="entity-company"
                            label="COMPANY"
                            checked={form.entityType === 'COMPANY'}
                            onChange={() => handleEntityChange('COMPANY')}
                        />
                    </div>
                </div>

                {/* ─── Divider ─── */}
                <div className="border-t border-zinc-100 my-7" />

                {/* ═══════════════════════════════════════════════════
                    PERSONAL INFO SECTION
                ═══════════════════════════════════════════════════ */}
                <div>
                    {/* Avatar + Change Picture */}
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-zinc-100 shrink-0">
                            <img
                                src={form.personalAvatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80'}
                                alt="Profile"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <button
                            id="change-avatar-btn"
                            onClick={() => avatarInputRef.current?.click()}
                            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-zinc-700 bg-white border border-zinc-200 rounded-lg hover:border-[#2d3282] hover:text-[#2d3282] transition-all duration-200"
                        >
                            Change Pictures
                            <EditPenIcon size={14} />
                        </button>
                        <input
                            ref={avatarInputRef}
                            type="file"
                            accept="image/*"
                            className="hidden"
                            aria-label="Upload profile picture"
                        />
                    </div>

                    {/* Row: First Name + Last Name + Email */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-5">
                        <FormField
                            id="edit-first-name"
                            label="First Name"
                            value={form.firstName}
                            onChange={handleChange('firstName')}
                        />
                        <FormField
                            id="edit-last-name"
                            label="Last Name"
                            value={form.lastName}
                            onChange={handleChange('lastName')}
                        />
                        <FormField
                            id="edit-email"
                            label="Email"
                            value={form.email}
                            onChange={handleChange('email')}
                        />
                    </div>

                    {/* Row: Gender + Date Birthday */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 mt-5">
                        <FormField
                            id="edit-gender"
                            label="Gender"
                            value={form.gender}
                            onChange={handleChange('gender')}
                        />
                        <FormField
                            id="edit-dob"
                            label="Date Birthday"
                            value={form.dateOfBirth}
                            onChange={handleChange('dateOfBirth')}
                        />
                    </div>

                    {/* Update / Cancel Buttons */}
                    <div className="flex items-center gap-4 mt-6">
                        <button
                            id="personal-update-btn"
                            onClick={handlePersonalUpdate}
                            className="px-6 py-2.5 bg-[#2d3282] text-white text-sm font-semibold rounded-lg hover:bg-[#222770] active:scale-[0.97] transition-all duration-200 shadow-sm hover:shadow-md"
                        >
                            Update
                        </button>
                        <button
                            id="personal-cancel-btn"
                            onClick={handlePersonalCancel}
                            className="px-4 py-2.5 text-sm font-semibold text-[#2d3282] hover:text-[#222770] hover:underline transition-all duration-200"
                        >
                            Cancel
                        </button>
                    </div>
                </div>

                {/* ═══════════════════════════════════════════════════
                    CONTACT DETAILS SECTION
                ═══════════════════════════════════════════════════ */}
                <div className="mt-8 p-5 md:p-6 bg-zinc-50 border border-zinc-100 rounded-xl">
                    <div className="flex items-center justify-between mb-5">
                        <h3 className="text-base font-bold text-zinc-800">
                            Contact Detail
                        </h3>
                        <button
                            id="contact-edit-toggle-btn"
                            onClick={() => setContactEditing((prev) => !prev)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-zinc-600 bg-white border border-zinc-200 rounded-lg hover:border-[#2d3282] hover:text-[#2d3282] transition-all duration-200"
                        >
                            Edit
                            <EditPenIcon size={13} />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-5">
                        <ContactField
                            id="edit-phone"
                            label="Phone Number"
                            value={form.phoneNumber}
                            onChange={handleChange('phoneNumber')}
                            editable={contactEditing}
                        />
                        <ContactField
                            id="edit-country"
                            label="Country"
                            value={form.country}
                            onChange={handleChange('country')}
                            editable={contactEditing}
                        />
                        <ContactField
                            id="edit-address"
                            label="Addres"
                            value={form.address}
                            onChange={handleChange('address')}
                            editable={contactEditing}
                        />
                    </div>
                </div>
            </div>

            {/* ═══════════════════════════════════════════════════
                SAVE BUTTON (Sticky Footer)
            ═══════════════════════════════════════════════════ */}
            <div className="flex justify-end px-5 md:px-6 py-5 bg-white border-t border-zinc-100">
                <button
                    id="save-profile-btn"
                    onClick={handleSave}
                    disabled={saving}
                    className={`
                        px-10 py-3 text-sm font-semibold rounded-lg transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.97]
                        ${saving
                            ? 'bg-zinc-300 text-zinc-500 cursor-not-allowed'
                            : 'bg-[#2d3282] text-white hover:bg-[#222770]'
                        }
                    `}
                >
                    {saving ? (
                        <span className="flex items-center gap-2">
                            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            Saving...
                        </span>
                    ) : (
                        'Save'
                    )}
                </button>
            </div>
        </div>
    );
});

/* ═══════════════════════════════════════════════════════════════
   SUB-COMPONENTS
═══════════════════════════════════════════════════════════════ */

/**
 * FormField — Standard labeled text input.
 */
interface FormFieldProps {
    id: string;
    label: string;
    placeholder?: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    type?: string;
}

const FormField = memo(({ id, label, placeholder, value, onChange, type = 'text' }: FormFieldProps) => (
    <div>
        <label
            htmlFor={id}
            className="block text-sm font-semibold text-zinc-800 mb-2"
        >
            {label}
        </label>
        <input
            id={id}
            type={type}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            className="w-full px-4 py-3 text-sm text-zinc-700 placeholder-zinc-400 bg-white border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d3282]/20 focus:border-[#2d3282] transition-all duration-200"
        />
    </div>
));
FormField.displayName = 'FormField';

/**
 * ContactField — Shows as a filled badge (read-only) or editable input.
 */
interface ContactFieldProps {
    id: string;
    label: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    editable: boolean;
}

const ContactField = memo(({ id, label, value, onChange, editable }: ContactFieldProps) => (
    <div>
        <label
            htmlFor={id}
            className="block text-sm font-semibold text-zinc-700 mb-2"
        >
            {label}
        </label>
        {editable ? (
            <input
                id={id}
                type="text"
                value={value}
                onChange={onChange}
                className="w-full px-4 py-3 text-sm text-zinc-700 bg-white border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2d3282]/20 focus:border-[#2d3282] transition-all duration-200"
            />
        ) : (
            <div
                id={id}
                className="w-full px-4 py-3 text-sm font-medium text-zinc-700 bg-[#2d3282]/5 border border-[#2d3282]/10 rounded-lg"
            >
                {value || '—'}
            </div>
        )}
    </div>
));
ContactField.displayName = 'ContactField';

/**
 * RadioOption — Styled radio button matching the design.
 */
interface RadioOptionProps {
    id: string;
    label: string;
    checked: boolean;
    onChange: () => void;
}

const RadioOption = memo(({ id, label, checked, onChange }: RadioOptionProps) => (
    <label
        htmlFor={id}
        className="flex items-center gap-2.5 cursor-pointer group"
    >
        <div className="relative w-5 h-5">
            <input
                id={id}
                type="radio"
                checked={checked}
                onChange={onChange}
                className="sr-only"
            />
            <div
                className={`
                    w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200
                    ${checked
                        ? 'border-[#2d3282] bg-[#2d3282]'
                        : 'border-zinc-300 bg-white group-hover:border-zinc-400'
                    }
                `}
            >
                {checked && (
                    <div className="w-2 h-2 rounded-full bg-white" />
                )}
            </div>
        </div>
        <span
            className={`
                text-sm font-medium transition-colors duration-200
                ${checked ? 'text-zinc-800' : 'text-zinc-500 group-hover:text-zinc-700'}
            `}
        >
            {label}
        </span>
    </label>
));
RadioOption.displayName = 'RadioOption';

/**
 * EditPenIcon — Reusable edit/pencil icon.
 */
const EditPenIcon = ({ size = 16 }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <path d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931z" />
        <path d="M19.5 7.125L16.862 4.487" />
    </svg>
);

ProfileEditSection.displayName = 'ProfileEditSection';
export default ProfileEditSection;
