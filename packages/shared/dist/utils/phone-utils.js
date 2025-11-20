/**
 * Phone number utilities for Indian mobile numbers
 * Handles formatting and validation of Indian mobile numbers
 */
/**
 * Formats a phone number input to Indian mobile number format
 * @param value - Raw input value
 * @returns Formatted phone number string
 */
export const formatPhoneNumber = (value) => {
    // Remove all non-digit characters
    const numbers = value.replace(/\D/g, '');
    // Handle different input scenarios
    if (numbers.length === 0)
        return '';
    // If starts with 91 and has 12 digits total (91 + 10 digit number)
    if (numbers.startsWith('91') && numbers.length === 12) {
        const phoneNumber = numbers.slice(2);
        return `+91 ${phoneNumber.slice(0, 5)} ${phoneNumber.slice(5)}`;
    }
    // If it's a 10-digit number (most common case)
    if (numbers.length === 10 && /^[6-9]/.test(numbers)) {
        return `+91 ${numbers.slice(0, 5)} ${numbers.slice(5)}`;
    }
    // If it's 11 digits and starts with 0 (remove leading 0)
    if (numbers.length === 11 && numbers.startsWith('0')) {
        const phoneNumber = numbers.slice(1);
        if (/^[6-9]/.test(phoneNumber)) {
            return `+91 ${phoneNumber.slice(0, 5)} ${phoneNumber.slice(5)}`;
        }
    }
    // For partial input, just return the numbers (for better UX while typing)
    if (numbers.length <= 10) {
        return numbers;
    }
    // If none of the above, return original value
    return value;
};
/**
 * Validates if a phone number is a valid Indian mobile number
 * @param phoneNumber - Phone number to validate
 * @returns Object with validation result and error message
 */
export const validatePhoneNumber = (phoneNumber) => {
    if (!phoneNumber.trim()) {
        return { isValid: false, error: 'Phone number is required' };
    }
    // Extract only digits from phone number
    const phoneDigits = phoneNumber.replace(/\D/g, '');
    // Check if it's a valid Indian mobile number
    // Should be 10 digits starting with 6, 7, 8, or 9
    // OR 12 digits starting with 91 followed by valid 10-digit number
    const isValid10Digit = /^[6-9]\d{9}$/.test(phoneDigits);
    const isValid12Digit = /^91[6-9]\d{9}$/.test(phoneDigits);
    if (!isValid10Digit && !isValid12Digit) {
        return {
            isValid: false,
            error: 'Please enter a valid Indian mobile number (10 digits starting with 6-9)'
        };
    }
    return { isValid: true };
};
/**
 * Extracts clean phone number digits from formatted phone number
 * @param phoneNumber - Formatted phone number
 * @returns Clean digits string
 */
export const getPhoneDigits = (phoneNumber) => {
    return phoneNumber.replace(/\D/g, '');
};
/**
 * Checks if phone number is in international format (+91)
 * @param phoneNumber - Phone number to check
 * @returns Boolean indicating if it's in international format
 */
export const isInternationalFormat = (phoneNumber) => {
    return phoneNumber.startsWith('+91');
};
/**
 * Converts phone number to international format
 * @param phoneNumber - Phone number to convert
 * @returns Phone number in international format
 */
export const toInternationalFormat = (phoneNumber) => {
    const digits = getPhoneDigits(phoneNumber);
    if (digits.startsWith('91') && digits.length === 12) {
        const number = digits.slice(2);
        return `+91 ${number.slice(0, 5)} ${number.slice(5)}`;
    }
    if (digits.length === 10 && /^[6-9]/.test(digits)) {
        return `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
    }
    return phoneNumber;
};
/**
 * Phone number constants
 */
export const PHONE_CONSTANTS = {
    MIN_LENGTH: 10,
    MAX_LENGTH: 12,
    COUNTRY_CODE: '91',
    VALID_STARTING_DIGITS: ['6', '7', '8', '9'],
    PLACEHOLDER: 'Enter 10-digit mobile number',
    REGEX: {
        INDIAN_10_DIGIT: /^[6-9]\d{9}$/,
        INDIAN_12_DIGIT: /^91[6-9]\d{9}$/,
        DIGITS_ONLY: /\D/g
    }
};
