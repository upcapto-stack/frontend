/**
 * Unified Time Picker Component
 * Consistent time picker across all modules
 */
export interface TimePickerProps {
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
export declare function TimePicker({ value, onChange, label, placeholder, required, disabled, min, max, className, error }: TimePickerProps): import("react/jsx-runtime").JSX.Element;
