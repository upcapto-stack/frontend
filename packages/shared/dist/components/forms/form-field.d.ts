import * as React from 'react';
import { Control, FieldValues, Path } from 'react-hook-form';
interface BaseFieldProps<T extends FieldValues> {
    control: Control<T>;
    name: Path<T>;
    label: string;
    description?: string;
    required?: boolean;
}
export interface TextFieldProps<T extends FieldValues> extends BaseFieldProps<T>, Omit<React.InputHTMLAttributes<HTMLInputElement>, 'name'> {
}
export interface TextareaFieldProps<T extends FieldValues> extends BaseFieldProps<T>, Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'name'> {
}
/**
 * TextField component with React Hook Form integration
 */
export declare function TextField<T extends FieldValues>({ control, name, label, description, required, className, ...props }: TextFieldProps<T>): import("react/jsx-runtime").JSX.Element;
/**
 * TextareaField component with React Hook Form integration
 */
export declare function TextareaField<T extends FieldValues>({ control, name, label, description, required, className, ...props }: TextareaFieldProps<T>): import("react/jsx-runtime").JSX.Element;
export {};
