/**
 * Post Freelance Work — Zod Validation Schema
 *
 * Single source of truth for all form-level and field-level validation.
 * Integrates with React Hook Form via @hookform/resolvers/zod.
 *
 * Key design decisions:
 * - `customCategory` is conditionally required when category === 'other'
 * - `foodAmenities` is conditionally required when amenitiesProvided === true
 * - Pay must be a positive number string (parsed as float on submit)
 * - Date strings are validated for DD-MM-YYYY format
 * - Time strings are validated for HH:MM AM/PM format
 */

import { z } from 'zod';
import { POST_WORK_LIMITS } from '@/constants/post-work.constants';

const DATE_REGEX = /^\d{2}-\d{2}-\d{4}$/;
const TIME_REGEX = /^(0[1-9]|1[0-2]):[0-5]\d\s(AM|PM)$/;

/** Parse DD-MM-YYYY string into a comparable Date object */
const parseDDMMYYYY = (str: string): Date | null => {
    const match = str.match(/^(\d{2})-(\d{2})-(\d{4})$/);
    if (!match) return null;
    const [, day, month, year] = match;
    return new Date(Number(year), Number(month) - 1, Number(day));
};

/** Convert "HH:MM AM/PM" to total minutes since midnight for comparison */
const timeToMinutes = (str: string): number | null => {
    const match = str.match(/^(\d{2}):(\d{2})\s(AM|PM)$/);
    if (!match) return null;
    let [, hStr, mStr, period] = match;
    let hours = Number(hStr);
    const minutes = Number(mStr);
    if (period === 'AM' && hours === 12) hours = 0;
    if (period === 'PM' && hours !== 12) hours += 12;
    return hours * 60 + minutes;
};

export const postWorkSchema = z
    .object({
        clientName: z
            .string()
            .trim()
            .min(1, 'Client name is required.')
            .max(
                POST_WORK_LIMITS.CLIENT_NAME_MAX,
                `Client name must be ${POST_WORK_LIMITS.CLIENT_NAME_MAX} characters or fewer.`
            ),

        workType: z
            .string()
            .min(1, 'Type of work is required.'),

        category: z
            .string()
            .min(1, 'Category is required.'),

        customCategory: z
            .string()
            .trim()
            .max(
                POST_WORK_LIMITS.CUSTOM_CATEGORY_MAX,
                `Custom category must be ${POST_WORK_LIMITS.CUSTOM_CATEGORY_MAX} characters or fewer.`
            ),

        location: z
            .string()
            .trim()
            .min(1, 'Location is required.')
            .max(
                POST_WORK_LIMITS.LOCATION_MAX,
                `Location must be ${POST_WORK_LIMITS.LOCATION_MAX} characters or fewer.`
            ),

        city: z
            .string()
            .trim()
            .min(1, 'City is required.')
            .max(
                POST_WORK_LIMITS.CITY_MAX,
                `City must be ${POST_WORK_LIMITS.CITY_MAX} characters or fewer.`
            ),

        state: z
            .string()
            .trim()
            .min(1, 'State is required.')
            .max(
                POST_WORK_LIMITS.STATE_MAX,
                `State must be ${POST_WORK_LIMITS.STATE_MAX} characters or fewer.`
            ),

        pincode: z
            .string()
            .trim()
            .min(1, 'Pincode is required.')
            .max(
                POST_WORK_LIMITS.PINCODE_MAX,
                `Pincode must be ${POST_WORK_LIMITS.PINCODE_MAX} characters or fewer.`
            )
            .regex(/^[0-9A-Za-z\s-]+$/, 'Pincode must contain only letters, numbers, spaces, or hyphens.'),

        resourcesRequired: z
            .string()
            .min(1, 'Number of resources is required.'),

        dateFrom: z
            .string()
            .regex(DATE_REGEX, 'Invalid date format. Use DD-MM-YYYY.'),

        dateTo: z
            .string()
            .regex(DATE_REGEX, 'Invalid date format. Use DD-MM-YYYY.'),

        pay: z
            .string()
            .min(1, 'Pay amount is required.')
            .refine(
                (val) => {
                    const num = parseFloat(val);
                    return !isNaN(num) && num >= 0;
                },
                { message: 'Pay must be a valid positive number.' }
            )
            .refine(
                (val) => {
                    const num = parseFloat(val);
                    return num <= POST_WORK_LIMITS.PAY_MAX;
                },
                { message: `Pay cannot exceed ${POST_WORK_LIMITS.PAY_MAX.toLocaleString()}.` }
            ),

        currency: z.enum(['USD', 'EUR', 'INR', 'GBP', 'AED'], {
            message: 'Please select a valid currency.',
        }),

        timeFrom: z
            .string()
            .regex(TIME_REGEX, 'Invalid time format. Use HH:MM AM/PM.'),

        timeTo: z
            .string()
            .regex(TIME_REGEX, 'Invalid time format. Use HH:MM AM/PM.'),

        requirements: z
            .string()
            .trim()
            .max(
                POST_WORK_LIMITS.REQUIREMENTS_MAX,
                `Requirements must be ${POST_WORK_LIMITS.REQUIREMENTS_MAX} characters or fewer.`
            ),

        foodAmenities: z
            .string()
            .trim()
            .max(
                POST_WORK_LIMITS.FOOD_AMENITIES_MAX,
                `Amenities description must be ${POST_WORK_LIMITS.FOOD_AMENITIES_MAX} characters or fewer.`
            ),

        description: z
            .string()
            .trim()
            .max(
                POST_WORK_LIMITS.DESCRIPTION_MAX,
                `Description must be ${POST_WORK_LIMITS.DESCRIPTION_MAX} characters or fewer.`
            ),

        amenitiesProvided: z.boolean(),
    })
    .superRefine((data, ctx) => {
        /* Conditional: custom category required when "other" is selected */
        if (data.category === 'other' && (!data.customCategory || data.customCategory.trim().length === 0)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: 'Please specify a custom category.',
                path: ['customCategory'],
            });
        }

        /* Conditional: food amenities description required when toggle is on */
        if (data.amenitiesProvided && (!data.foodAmenities || data.foodAmenities.trim().length === 0)) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: 'Please describe the amenities provided.',
                path: ['foodAmenities'],
            });
        }

        /* ── Date validation: dateTo must be >= dateFrom ─────────────── */
        if (DATE_REGEX.test(data.dateFrom) && DATE_REGEX.test(data.dateTo)) {
            const from = parseDDMMYYYY(data.dateFrom);
            const to = parseDDMMYYYY(data.dateTo);
            if (from && to && to < from) {
                ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    message: '"Date To" cannot be earlier than "Date From". Please select the same or a future date.',
                    path: ['dateTo'],
                });
            }
        }

        /* ── Time validation: timeTo must be strictly after timeFrom ── */
        if (TIME_REGEX.test(data.timeFrom) && TIME_REGEX.test(data.timeTo)) {
            const fromMin = timeToMinutes(data.timeFrom);
            const toMin = timeToMinutes(data.timeTo);
            if (fromMin !== null && toMin !== null && toMin <= fromMin) {
                ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    message: '"Time To" must be later than "Time From". Please select a later time.',
                    path: ['timeTo'],
                });
            }
        }
    });

/** Inferred TypeScript type from the Zod schema */
export type PostWorkFormValues = z.infer<typeof postWorkSchema>;
