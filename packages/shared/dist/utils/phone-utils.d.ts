/**
 * Phone number utilities for Indian mobile numbers
 * Handles formatting and validation of Indian mobile numbers
 */
/**
 * Formats a phone number input to Indian mobile number format
 * @param value - Raw input value
 * @returns Formatted phone number string
 */
export declare const formatPhoneNumber: (value: string) => string;
/**
 * Validates if a phone number is a valid Indian mobile number
 * @param phoneNumber - Phone number to validate
 * @returns Object with validation result and error message
 */
export declare const validatePhoneNumber: (phoneNumber: string) => {
    isValid: boolean;
    error?: string;
};
/**
 * Extracts clean phone number digits from formatted phone number
 * @param phoneNumber - Formatted phone number
 * @returns Clean digits string
 */
export declare const getPhoneDigits: (phoneNumber: string) => string;
/**
 * Checks if phone number is in international format (+91)
 * @param phoneNumber - Phone number to check
 * @returns Boolean indicating if it's in international format
 */
export declare const isInternationalFormat: (phoneNumber: string) => boolean;
/**
 * Converts phone number to international format
 * @param phoneNumber - Phone number to convert
 * @returns Phone number in international format
 */
export declare const toInternationalFormat: (phoneNumber: string) => string;
/**
 * Phone number constants
 */
export declare const PHONE_CONSTANTS: {
    readonly MIN_LENGTH: 10;
    readonly MAX_LENGTH: 12;
    readonly COUNTRY_CODE: "91";
    readonly VALID_STARTING_DIGITS: readonly ["6", "7", "8", "9"];
    readonly PLACEHOLDER: "Enter 10-digit mobile number";
    readonly REGEX: {
        readonly INDIAN_10_DIGIT: RegExp;
        readonly INDIAN_12_DIGIT: RegExp;
        readonly DIGITS_ONLY: RegExp;
    };
};
