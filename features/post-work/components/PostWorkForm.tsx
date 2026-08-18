/**
 * PostWorkForm — Core form component for "Post a Freelance Work"
 *
 * This is the business-logic layer of the form, separated from the page shell.
 * It manages:
 * - React Hook Form integration with Zod resolver
 * - All field registrations and error states
 * - Conditional fields (custom category, amenities description)
 * - Upload Excel modal state
 * - Currency selector
 * - Form submission with loading state
 * - Toast notifications
 *
 * Architecture:
 * - Sub-components are imported from the post-work/ directory
 * - Constants/options come from constants/post-work.constants.ts
 * - Schema lives in schemas/post-work.schema.ts
 * - No inline styles, no magic values, no `any` types
 */

'use client';

import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';

import { postWorkSchema, type PostWorkFormValues } from '../schemas/post-work.schema';
import FormField from './FormField';
import FormSelect from './FormSelect';
import FormDatePicker from './FormDatePicker';
import FormTimePicker from './FormTimePicker';
import UploadExcelModal from './UploadExcelModal';

import {
    WORK_TYPE_OPTIONS,
    RESOURCE_OPTIONS,
    CURRENCY_OPTIONS,
    POST_WORK_LIMITS,
    POST_WORK_MESSAGES,
    getDefaultFormValues,
    formatDateDDMMYYYY,
} from '@/constants/post-work.constants';
import type { UploadedFile, CurrencyCode } from '@/features/post-work/types/post-work.types';
import { useToast } from '@/providers/toast-provider';

/* ────────────────────────────── Toggle Switch (inline) ──────────────────── */

/** Yes/No options for Food & Amenities dropdown */
const AMENITY_OPTIONS: ReadonlyArray<{ value: string; label: string }> = [
    { value: 'no', label: 'No' },
    { value: 'yes', label: 'Yes' },
] as const;

/* ────────────────────────────── Currency Input ──────────────────────────── */

interface PayInputProps {
    payValue: string;
    onPayChange: (value: string) => void;
    onPayBlur?: () => void;
    currency: CurrencyCode;
    onCurrencyChange: (code: CurrencyCode) => void;
    error?: { message?: string };
    disabled?: boolean;
}

const PayInput = memo(({
    payValue,
    onPayChange,
    onPayBlur,
    currency,
    onCurrencyChange,
    error,
    disabled = false,
}: PayInputProps) => {
    const currencySymbol = useMemo(
        () => CURRENCY_OPTIONS.find((c) => c.code === currency)?.symbol ?? '$',
        [currency]
    );

    return (
        <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-semibold text-zinc-900">
                Pay<span className="text-red-500 ml-0.5" aria-hidden="true">*</span>
            </label>
            <div className="flex items-stretch gap-0">
                {/* Currency symbol */}
                <div className={[
                    'flex items-center justify-center px-3 border border-r-0 rounded-l-lg bg-zinc-50 text-zinc-500 text-[13px]',
                    error ? 'border-red-400' : 'border-zinc-200',
                ].join(' ')}>
                    {currencySymbol}
                </div>

                {/* Amount input */}
                <input
                    type="text"
                    inputMode="decimal"
                    placeholder="0.00"
                    value={payValue}
                    onChange={(e) => {
                        /* Allow only digits, decimal point */
                        const sanitized = e.target.value.replace(/[^0-9.]/g, '');
                        /* Prevent multiple decimals */
                        const parts = sanitized.split('.');
                        const safe = parts.length > 2
                            ? `${parts[0]}.${parts.slice(1).join('')}`
                            : sanitized;
                        onPayChange(safe);
                    }}
                    onBlur={onPayBlur}
                    disabled={disabled}
                    aria-label="Pay amount"
                    aria-invalid={Boolean(error) ? "true" : "false"}
                    className={[
                        'flex-1 min-w-0 px-3 py-3 text-[13px] text-zinc-800 bg-white outline-none',
                        'border-t border-b transition-all duration-200',
                        'placeholder:text-zinc-400',
                        error
                            ? 'border-red-400 focus:ring-2 focus:ring-red-200 focus:border-red-400'
                            : 'border-zinc-200 focus:ring-2 focus:ring-[#2d3282]/10 focus:border-[#2d3282]',
                        disabled ? 'opacity-60 cursor-not-allowed bg-zinc-50' : '',
                    ].join(' ')}
                />

                {/* Currency selector */}
                <select
                    value={currency}
                    onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
                    disabled={disabled}
                    aria-label="Select currency"
                    className={[
                        'px-2 py-3 text-[12px] font-semibold text-zinc-600 bg-zinc-50',
                        'border border-l-0 rounded-r-lg outline-none cursor-pointer',
                        'transition-all duration-200',
                        'focus:ring-2 focus:ring-[#2d3282]/10 focus:border-[#2d3282]',
                        error ? 'border-red-400' : 'border-zinc-200',
                        disabled ? 'opacity-60 cursor-not-allowed' : '',
                    ].join(' ')}
                >
                    {CURRENCY_OPTIONS.map((opt) => (
                        <option key={opt.code} value={opt.code}>
                            {opt.label}
                        </option>
                    ))}
                </select>
            </div>
            {error?.message && (
                <p className="text-[11px] text-red-500 mt-0.5" role="alert">
                    {error.message}
                </p>
            )}
        </div>
    );
});

PayInput.displayName = 'PayInput';

/* ────────────────────────────── Main Form ───────────────────────────────── */

const PostWorkForm = memo(() => {
    const { addToast } = useToast();
    const [isUploadOpen, setIsUploadOpen] = useState(false);
    const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const defaultValues = useMemo(getDefaultFormValues, []);

    const {
        control,
        handleSubmit,
        watch,
        setValue,
        trigger,
        formState: { errors },
    } = useForm<PostWorkFormValues>({
        resolver: zodResolver(postWorkSchema),
        defaultValues,
        mode: 'onTouched',
    });

    /* Set today's date on the client after hydration to avoid SSR mismatch */
    useEffect(() => {
        const today = formatDateDDMMYYYY(new Date());
        setValue('dateFrom', today);
        setValue('dateTo', today);
    }, [setValue]);

    const watchAmenities = watch('amenitiesProvided');

    /* Upload Excel handlers */
    const handleUploadDone = useCallback(
        (file: UploadedFile) => {
            setUploadedFile(file);
            setIsUploadOpen(false);
            addToast(POST_WORK_MESSAGES.UPLOAD_SUCCESS, 'success');
        },
        [addToast]
    );

    /* Form submit handler */
    const onSubmit = useCallback(
        async (data: PostWorkFormValues) => {
            setIsSubmitting(true);
            try {
                /**
                 * In production, this would call the API service.
                 * Example: await freelanceService.postWork({ ...data, file: uploadedFile?.file });
                 */
                await new Promise((resolve) => setTimeout(resolve, 1500));
                console.info('[PostWork] Submitted:', data, uploadedFile);
                addToast(POST_WORK_MESSAGES.SUBMIT_SUCCESS, 'success');
            } catch {
                addToast(POST_WORK_MESSAGES.SUBMIT_ERROR, 'error');
            } finally {
                setIsSubmitting(false);
            }
        },
        [addToast, uploadedFile]
    );

    return (
        <>
            <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="flex flex-col gap-6"
            >
                {/* ─── Header Row ──────────────────────────────────────── */}
                <div className="flex items-center justify-between">
                    <h1 className="text-[20px] font-bold text-zinc-900 tracking-tight">
                        Posting a Freelance Work
                    </h1>
                    <button
                        type="button"
                        onClick={() => setIsUploadOpen(true)}
                        className={[
                            'px-5 py-2 text-[12px] font-semibold rounded-lg',
                            'border border-[#2d3282] text-[#2d3282] bg-white',
                            'hover:bg-[#2d3282]/5 active:scale-[0.98]',
                            'transition-all duration-200 focus-visible:outline-none',
                            'focus-visible:ring-2 focus-visible:ring-[#2d3282]/20 focus-visible:ring-offset-2',
                        ].join(' ')}
                    >
                        Upload Excel
                    </button>
                </div>

                {/* Uploaded file indicator */}
                {uploadedFile && (
                    <div className="flex items-center gap-2 px-3 py-2 bg-green-50 border border-green-200 rounded-lg">
                        <span className="text-[12px] text-green-700 font-medium truncate">
                            📎 {uploadedFile.name}
                        </span>
                        <button
                            type="button"
                            onClick={() => setUploadedFile(null)}
                            className="text-green-600 hover:text-green-800 text-[11px] font-medium ml-auto shrink-0"
                            aria-label="Remove uploaded file"
                        >
                            Remove
                        </button>
                    </div>
                )}

                {/* ─── Client Name ─────────────────────────────────────── */}
                <Controller
                    name="clientName"
                    control={control}
                    render={({ field }) => (
                        <FormField
                            id="clientName"
                            label="Client Name"
                            placeholder="Enter Job Title"
                            value={field.value}
                            onChange={field.onChange}
                            onBlur={field.onBlur}
                            error={errors.clientName}
                            maxLength={POST_WORK_LIMITS.CLIENT_NAME_MAX}
                            showCounter
                            required
                        />
                    )}
                />

                {/* ─── Type of Work + Custom ───────────────────────────── */}
                <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-4 items-start">
                    <Controller
                        name="workType"
                        control={control}
                        render={({ field }) => (
                            <FormSelect
                                id="workType"
                                label="Type Of Work"
                                options={WORK_TYPE_OPTIONS}
                                value={field.value}
                                onChange={field.onChange}
                                onBlur={field.onBlur}
                                error={errors.workType}
                                placeholder="Select Your Category"
                                required
                            />
                        )}
                    />

                    {/* Custom field */}
                    <div className="flex flex-col gap-1.5">
                        <span className="text-[13px] font-semibold text-zinc-900">Custom</span>
                        <div className="flex items-stretch gap-2">
                            <Controller
                                name="customCategory"
                                control={control}
                                render={({ field }) => (
                                    <input
                                        type="text"
                                        placeholder="Enter Your Custom Here"
                                        value={field.value}
                                        onChange={(e) => field.onChange(e.target.value)}
                                        onBlur={field.onBlur}
                                        maxLength={POST_WORK_LIMITS.CUSTOM_CATEGORY_MAX}
                                        className={[
                                            'flex-1 px-4 py-3 text-[13px] text-zinc-800 bg-white',
                                            'border rounded-lg outline-none transition-all duration-200',
                                            'placeholder:text-zinc-400',
                                            'border-zinc-200 focus:ring-2 focus:ring-[#2d3282]/10 focus:border-[#2d3282]',
                                        ].join(' ')}
                                    />
                                )}
                            />
                            <button
                                type="button"
                                aria-label="Add custom type"
                                className={[
                                    'w-10.5 h-10.5 flex items-center justify-center shrink-0',
                                    'border border-zinc-200 rounded-lg text-zinc-500',
                                    'hover:bg-zinc-50 hover:border-zinc-300 active:scale-95',
                                    'transition-all duration-200',
                                ].join(' ')}
                            >
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                    <path d="M8 3.33V12.67M3.33 8h9.34" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* ─── Location ─────────────────────────────────────────── */}
                <Controller
                    name="location"
                    control={control}
                    render={({ field }) => (
                        <FormField
                            id="location"
                            label="Location"
                            placeholder="Enter Job Title"
                            value={field.value}
                            onChange={field.onChange}
                            onBlur={field.onBlur}
                            error={errors.location}
                            maxLength={POST_WORK_LIMITS.LOCATION_MAX}
                            required
                        />
                    )}
                />

                {/* ─── City + State + Pincode ──────────────────────────── */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
                    <Controller
                        name="city"
                        control={control}
                        render={({ field }) => (
                            <FormField
                                id="city"
                                label="City"
                                placeholder="Enter City"
                                value={field.value}
                                onChange={field.onChange}
                                onBlur={field.onBlur}
                                error={errors.city}
                                maxLength={POST_WORK_LIMITS.CITY_MAX}
                                required
                            />
                        )}
                    />

                    <Controller
                        name="state"
                        control={control}
                        render={({ field }) => (
                            <FormField
                                id="state"
                                label="State"
                                placeholder="Enter State"
                                value={field.value}
                                onChange={field.onChange}
                                onBlur={field.onBlur}
                                error={errors.state}
                                maxLength={POST_WORK_LIMITS.STATE_MAX}
                                required
                            />
                        )}
                    />

                    <Controller
                        name="pincode"
                        control={control}
                        render={({ field }) => (
                            <FormField
                                id="pincode"
                                label="Pincode"
                                placeholder="Enter Pincode"
                                value={field.value}
                                onChange={field.onChange}
                                onBlur={field.onBlur}
                                error={errors.pincode}
                                maxLength={POST_WORK_LIMITS.PINCODE_MAX}
                                required
                            />
                        )}
                    />
                </div>

                {/* ─── Resources + Date From + Date To ─────────────────── */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
                    <Controller
                        name="resourcesRequired"
                        control={control}
                        render={({ field }) => (
                            <FormSelect
                                id="resourcesRequired"
                                label="No. of Resources/Person required"
                                options={RESOURCE_OPTIONS}
                                value={field.value}
                                onChange={field.onChange}
                                onBlur={field.onBlur}
                                error={errors.resourcesRequired}
                                placeholder="Ex: 1-6 Mnths"
                                required
                            />
                        )}
                    />

                    <Controller
                        name="dateFrom"
                        control={control}
                        render={({ field }) => (
                            <FormDatePicker
                                id="dateFrom"
                                label="Date From"
                                value={field.value}
                                onChange={(val) => {
                                    field.onChange(val);
                                    /* Re-validate dateTo when dateFrom changes */
                                    setTimeout(() => trigger('dateTo'), 0);
                                }}
                                onBlur={field.onBlur}
                                error={errors.dateFrom}
                            />
                        )}
                    />

                    <Controller
                        name="dateTo"
                        control={control}
                        render={({ field }) => (
                            <FormDatePicker
                                id="dateTo"
                                label="Date To"
                                value={field.value}
                                onChange={(val) => {
                                    field.onChange(val);
                                    /* Immediately validate cross-field date rule */
                                    setTimeout(() => trigger('dateTo'), 0);
                                }}
                                onBlur={field.onBlur}
                                error={errors.dateTo}
                            />
                        )}
                    />
                </div>

                {/* ─── Pay + Time From + Time To ───────────────────────── */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
                    <Controller
                        name="pay"
                        control={control}
                        render={({ field }) => (
                            <Controller
                                name="currency"
                                control={control}
                                render={({ field: currField }) => (
                                    <PayInput
                                        payValue={field.value}
                                        onPayChange={field.onChange}
                                        onPayBlur={field.onBlur}
                                        currency={currField.value}
                                        onCurrencyChange={(code) => currField.onChange(code)}
                                        error={errors.pay}
                                        disabled={isSubmitting}
                                    />
                                )}
                            />
                        )}
                    />

                    <Controller
                        name="timeFrom"
                        control={control}
                        render={({ field }) => (
                            <FormTimePicker
                                id="timeFrom"
                                label="Time From"
                                value={field.value}
                                onChange={(val) => {
                                    field.onChange(val);
                                    /* Re-validate timeTo when timeFrom changes */
                                    setTimeout(() => trigger('timeTo'), 0);
                                }}
                                onBlur={field.onBlur}
                                error={errors.timeFrom}
                            />
                        )}
                    />

                    <Controller
                        name="timeTo"
                        control={control}
                        render={({ field }) => (
                            <FormTimePicker
                                id="timeTo"
                                label="Time to"
                                value={field.value}
                                onChange={(val) => {
                                    field.onChange(val);
                                    /* Immediately validate cross-field time rule */
                                    setTimeout(() => trigger('timeTo'), 0);
                                }}
                                onBlur={field.onBlur}
                                error={errors.timeTo}
                            />
                        )}
                    />
                </div>

                {/* ─── Requirements ─────────────────────────────────────── */}
                <Controller
                    name="requirements"
                    control={control}
                    render={({ field }) => (
                        <FormField
                            id="requirements"
                            label="Requirements"
                            placeholder="Ex: 1-6 Mnths"
                            value={field.value ?? ''}
                            onChange={field.onChange}
                            onBlur={field.onBlur}
                            error={errors.requirements}
                            maxLength={POST_WORK_LIMITS.REQUIREMENTS_MAX}
                            showCounter
                        />
                    )}
                />

                {/* ─── Food or Other Amenity Provided? ─────────────────── */}
                <div className="flex flex-col gap-3">
                    <Controller
                        name="amenitiesProvided"
                        control={control}
                        render={({ field }) => (
                            <FormSelect
                                id="amenitiesProvided"
                                label="Food or Other Amenity Provided ?"
                                options={AMENITY_OPTIONS}
                                value={field.value ? 'yes' : 'no'}
                                onChange={(val) => {
                                    const isYes = val === 'yes';
                                    field.onChange(isYes);
                                    if (!isYes) setValue('foodAmenities', '');
                                }}
                                placeholder="Select"
                            />
                        )}
                    />

                    {/* Conditional amenities textarea */}
                    <AnimatePresence>
                        {watchAmenities && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.25, ease: 'easeInOut' }}
                                className="overflow-hidden"
                            >
                                <Controller
                                    name="foodAmenities"
                                    control={control}
                                    render={({ field }) => (
                                        <FormField
                                            id="foodAmenities"
                                            label="Food & Amenities Description"
                                            placeholder="Describe the amenities provided..."
                                            value={field.value ?? ''}
                                            onChange={field.onChange}
                                            onBlur={field.onBlur}
                                            error={errors.foodAmenities}
                                            maxLength={POST_WORK_LIMITS.FOOD_AMENITIES_MAX}
                                            showCounter
                                            multiline
                                            rows={3}
                                            required
                                        />
                                    )}
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Static textarea when not provided — matches design */}
                    {!watchAmenities && (
                        <textarea
                            rows={3}
                            disabled
                            placeholder=""
                            aria-hidden="true"
                            className={[
                                'w-full px-4 py-3 text-[13px] text-zinc-400 bg-zinc-50',
                                'border border-zinc-200 rounded-lg outline-none resize-none',
                                'cursor-not-allowed',
                            ].join(' ')}
                        />
                    )}
                </div>

                {/* ─── Submit ──────────────────────────────────────────── */}
                <div className="flex justify-end pt-2 pb-4">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className={[
                            'px-8 py-3 text-[13px] font-semibold rounded-lg text-white',
                            'bg-[#2d3282] hover:bg-[#232870] active:scale-[0.98]',
                            'transition-all duration-200 focus-visible:outline-none',
                            'focus-visible:ring-2 focus-visible:ring-[#2d3282]/40 focus-visible:ring-offset-2',
                            'min-w-35 flex items-center justify-center gap-2',
                            isSubmitting ? 'opacity-80 cursor-not-allowed' : '',
                        ].join(' ')}
                    >
                        {isSubmitting && (
                            <svg
                                className="h-4 w-4 animate-spin"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                            >
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                        )}
                        {isSubmitting ? 'Posting...' : 'Save & Post'}
                    </button>
                </div>
            </form>

            {/* Upload Excel Modal */}
            <UploadExcelModal
                isOpen={isUploadOpen}
                onClose={() => setIsUploadOpen(false)}
                onDone={handleUploadDone}
            />
        </>
    );
});

PostWorkForm.displayName = 'PostWorkForm';

export default PostWorkForm;
