/**
 * Unified Date Picker Component
 * Consistent date picker across all modules
 */
export interface DatePickerProps {
    value?: string;
    onChange?: (value: string) => void;
    label?: string;
    placeholder?: string;
    required?: boolean;
    disabled?: boolean;
    min?: string;
    max?: string;
    className?: string;
    error?: string;
}
export declare function DatePicker({ value, onChange, label, placeholder, required, disabled, min, max, className, error }: DatePickerProps): import("react/jsx-runtime").JSX.Element;
