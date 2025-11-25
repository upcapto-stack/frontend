/**
 * Unified DateTime Picker Component
 * Combines date and time pickers
 */
export interface DateTimePickerProps {
    dateValue?: string;
    timeValue?: string;
    onDateChange?: (value: string) => void;
    onTimeChange?: (value: string) => void;
    label?: string;
    required?: boolean;
    disabled?: boolean;
    dateMin?: string;
    dateMax?: string;
    timeMin?: string;
    timeMax?: string;
    className?: string;
    error?: string;
    dateError?: string;
    timeError?: string;
}
export declare function DateTimePicker({ dateValue, timeValue, onDateChange, onTimeChange, label, required, disabled, dateMin, dateMax, timeMin, timeMax, className, error, dateError, timeError }: DateTimePickerProps): import("react/jsx-runtime").JSX.Element;
