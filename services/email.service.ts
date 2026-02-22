/**
 * Email Service for ProspireUp Waitlist
 * 
 * This service handles sending acknowledgment emails to users who join the waitlist.
 * It uses EmailJS for client-side email delivery.
 * 
 * SETUP INSTRUCTIONS:
 * 1. Go to https://www.emailjs.com/ and create a free account
 * 2. Create an Email Service (connect your Gmail/Outlook/etc.)
 * 3. Create an Email Template with the following variables:
 *    - {{to_email}} - The recipient's email
 *    - {{to_name}} - The recipient's name (we'll extract from email)
 *    - {{company_name}} - "ProspireUp"
 * 4. Replace the placeholder values below with your actual EmailJS credentials
 */

import emailjs from '@emailjs/browser';

// EmailJS Configuration - Replace these with your actual credentials
const EMAILJS_CONFIG = {
    serviceId: 'service_j9nq69i',      // e.g., 'service_abc123'
    templateId: 'template_ji499fr',    // e.g., 'template_xyz789'
    publicKey: 'CG2fkMneBimBo1Cub',      // e.g., 'abcdefghijklmnop'
};

// Initialize EmailJS
emailjs.init(EMAILJS_CONFIG.publicKey);

/**
 * Extracts a display name from an email address
 * @param {string} email - The email address
 * @returns {string} - A formatted name
 */
const extractNameFromEmail = (email: string) => {
    const localPart = email.split('@')[0];
    // Remove common suffixes and format nicely
    const cleaned = localPart
        .replace(/[._-]/g, ' ')
        .replace(/\d+/g, '')
        .trim();

    if (cleaned) {
        return cleaned
            .split(' ')
            .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
            .join(' ');
    }
    return 'Valued Professional';
};

/**
 * Email template parameters for the waitlist acknowledgment
 */
const createEmailParams = (userEmail: string) => ({
    to_email: userEmail,
    to_name: extractNameFromEmail(userEmail),
    company_name: 'ProspireUp',
    subject: 'Welcome to the ProspireUp Waitlist! 🎉',

    // Email content sections
    greeting: `Hi ${extractNameFromEmail(userEmail)},`,

    main_message: `Thank you for joining the ProspireUp Early Access Waitlist! We're thrilled to have you as one of our founding members.`,

    what_is_prospireup: `ProspireUp is the unified ecosystem built exclusively for finance professionals - Chartered Accountants, Company Secretaries, and Cost & Management Accountants. We're creating a platform where verified opportunities meet verified talent.`,

    what_to_expect: [
        'Premium job opportunities from FRN/CIN verified firms',
        'Exclusive freelance projects with secure payments',
        'Professional tools including ATS Resume Scorer and Tax Calculator',
        'Direct interview scheduling with top firms'
    ].join(' • '),

    next_steps: `As an early waitlist member, you'll be among the first to know when we launch. All future updates, exclusive early access invites, and special offers will be sent directly to this email address.`,

    closing: `We're building something special for the finance community, and we're excited to have you on this journey with us.`,

    signature: 'The ProspireUp Team',

    footer_note: `You're receiving this email because you joined the ProspireUp waitlist. Stay tuned for exciting updates!`,

    // Timestamp
    signup_date: new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    })
});

/**
 * Sends the waitlist acknowledgment email
 * @param {string} userEmail - The email address of the user who signed up
 * @returns {Promise<{success: boolean, message: string}>}
 */
export const sendWaitlistAcknowledgmentEmail = async (userEmail: string) => {
    try {
        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(userEmail)) {
            return {
                success: false,
                message: 'Please enter a valid email address.'
            };
        }

        const templateParams = createEmailParams(userEmail);

        const response = await emailjs.send(
            EMAILJS_CONFIG.serviceId,
            EMAILJS_CONFIG.templateId,
            templateParams
        );

        if (response.status === 200) {
            console.log('✅ Waitlist email sent successfully to:', userEmail);
            return {
                success: true,
                message: 'Welcome aboard! Check your inbox for a confirmation email.'
            };
        } else {
            throw new Error('Email service returned non-200 status');
        }
    } catch (error: unknown) {
        console.error('❌ Error sending waitlist email:', error);

        const errObj = error as Record<string, { includes?: (s: string) => boolean } | undefined>;

        // Return user-friendly error messages
        if (errObj?.text?.includes?.('Invalid template')) {
            return {
                success: false,
                message: 'Email service configuration error. Please try again later.'
            };
        }

        if (errObj?.text?.includes?.('quota')) {
            return {
                success: false,
                message: 'We\'re experiencing high demand. Please try again in a moment.'
            };
        }

        return {
            success: false,
            message: 'Unable to send confirmation email. Please try again.'
        };
    }
};

/**
 * Alternative: Store email in a waitlist database (for future backend integration)
 * This can be used alongside email sending for data persistence
 */
export const addToWaitlistDatabase = async (userEmail: string) => {
    // TODO: Implement when backend is ready
    // Example: await fetch('/api/waitlist', { method: 'POST', body: JSON.stringify({ email: userEmail }) });

    console.log('📝 Email added to waitlist (mock):', userEmail);
    return { success: true };
};

/**
 * Main function to handle waitlist signup
 * Combines email sending with optional database storage
 */
export const handleWaitlistSignup = async (userEmail: string) => {
    // Send acknowledgment email
    const emailResult = await sendWaitlistAcknowledgmentEmail(userEmail);

    // Store in database (when ready)
    // await addToWaitlistDatabase(userEmail);

    return emailResult;
};

export default {
    sendWaitlistAcknowledgmentEmail,
    addToWaitlistDatabase,
    handleWaitlistSignup
};
