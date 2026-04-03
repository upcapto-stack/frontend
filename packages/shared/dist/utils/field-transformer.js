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
export function transformWorkDetails(frontendData) {
    return {
        employeeId: frontendData.employeeId || frontendData.employee_id,
        firstName: frontendData.firstName || frontendData.first_name || frontendData.name?.split(' ')[0],
        lastName: frontendData.lastName || frontendData.last_name || frontendData.name?.split(' ').slice(1).join(' ') || '',
        email: frontendData.email,
        phone: frontendData.phone,
        password: frontendData.password || 'TempPassword@123',
        roleName: frontendData.roleName || frontendData.role_name || 'employee',
        // CRITICAL: designation → jobTitle
        jobTitle: frontendData.jobTitle || frontendData.designation,
        department: frontendData.department,
        storeId: frontendData.storeId || frontendData.store_id || null,
        dateOfBirth: frontendData.dateOfBirth || frontendData.date_of_birth,
        doj: frontendData.doj || frontendData.joining_date,
        reportingManager: frontendData.reportingManager || frontendData.reporting_manager_name || frontendData.reporting_manager_id || '',
        status: frontendData.status || frontendData.employee_status || 'ACTIVE',
        // Additional fields
        fullName: frontendData.fullName || frontendData.name,
        workLocation: frontendData.workLocation || (frontendData.work_location_city ? {
            storeId: frontendData.store_id,
            storeName: frontendData.work_location_city,
            city: frontendData.work_location_city,
            state: frontendData.work_location_state,
            pincode: frontendData.work_location_pincode
        } : undefined),
        workMode: frontendData.workMode ?? frontendData.work_mode,
        attendancePolicy: frontendData.attendancePolicy ?? frontendData.attendance_policy,
        currentAddress: frontendData.currentAddress || frontendData.current_address
    };
}
/**
 * Transform statutory info from frontend format to backend format
 */
export function transformStatutoryInfo(frontendData) {
    return {
        uan: frontendData.uan,
        // CRITICAL: esi_number → esiNo
        esiNo: frontendData.esiNo || frontendData.esi_number,
        aadharMasked: frontendData.aadharMasked || frontendData.aadhar_masked,
        // CRITICAL: pan_number → panNumber
        panNumber: frontendData.panNumber || frontendData.pan_number,
        // CRITICAL: bank_account → bankAccount (camelCase)
        bankAccount: transformBankAccount(frontendData.bankAccount || frontendData.bank_account),
        previousEmployment: frontendData.previousEmployment || frontendData.previous_employment
    };
}
/**
 * Transform bank account from frontend format to backend format
 */
export function transformBankAccount(bankAccount) {
    if (!bankAccount)
        return undefined;
    // If already in correct format, return as is
    if (bankAccount.account_number && bankAccount.ifsc_code) {
        return {
            account_number: bankAccount.account_number,
            ifsc_code: bankAccount.ifsc_code,
            bank_name: bankAccount.bank_name,
            branch_name: bankAccount.branch_name,
            account_type: bankAccount.account_type
        };
    }
    // Transform from snake_case if needed
    return {
        account_number: bankAccount.accountNumber || bankAccount.account_number,
        ifsc_code: bankAccount.ifscCode || bankAccount.ifsc_code,
        bank_name: bankAccount.bankName || bankAccount.bank_name,
        branch_name: bankAccount.branchName || bankAccount.branch_name,
        account_type: bankAccount.accountType || bankAccount.account_type
    };
}
/**
 * Transform onboarding data for API calls
 */
export const transformOnboardingData = {
    /**
     * Transform work details (Step 2)
     */
    workDetails: transformWorkDetails,
    /**
     * Transform statutory info (Step 3)
     */
    statutoryInfo: transformStatutoryInfo,
    /**
     * Transform bank account
     */
    bankAccount: transformBankAccount
};
export default transformOnboardingData;
