/**
 * Field Transformer Utility
 * Transforms frontend field names to backend API field names
 * According to backend documentation:
 * - designation → jobTitle
 * - esi_number → esiNo
 * - pan_number → panNumber
 * - bank_account → bankAccount (camelCase)
 */
/**
 * Transform work details from frontend format to backend format
 */
export declare function transformWorkDetails(frontendData: any): any;
/**
 * Transform statutory info from frontend format to backend format
 */
export declare function transformStatutoryInfo(frontendData: any): any;
/**
 * Transform bank account from frontend format to backend format
 */
export declare function transformBankAccount(bankAccount: any): any;
/**
 * Transform onboarding data for API calls
 */
export declare const transformOnboardingData: {
    /**
     * Transform work details (Step 2)
     */
    workDetails: typeof transformWorkDetails;
    /**
     * Transform statutory info (Step 3)
     */
    statutoryInfo: typeof transformStatutoryInfo;
    /**
     * Transform bank account
     */
    bankAccount: typeof transformBankAccount;
};
export default transformOnboardingData;
