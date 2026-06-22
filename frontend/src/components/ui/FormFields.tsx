import { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes, forwardRef } from "react";

interface FieldWrapperProps {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}

function FieldWrapper({ label, error, required, children }: FieldWrapperProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-slate-ink">
        {label}
        {required && <span className="text-status-rejected ml-0.5">*</span>}
      </label>
      {children}
      {error && <p className="text-xs text-status-rejected">{error}</p>}
    </div>
  );
}

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, required, className = "", ...rest }, ref) => (
    <FieldWrapper label={label} error={error} required={required}>
      <input
        ref={ref}
        className={`px-3.5 py-2.5 rounded-xl border bg-white text-sm outline-none transition-colors ${
          error ? "border-status-rejected" : "border-black/10 focus:border-ink"
        } ${className}`}
        {...rest}
      />
    </FieldWrapper>
  )
);
Input.displayName = "Input";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
  options: { value: string; label: string }[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, required, options, placeholder, className = "", ...rest }, ref) => (
    <FieldWrapper label={label} error={error} required={required}>
      <select
        ref={ref}
        className={`px-3.5 py-2.5 rounded-xl border bg-white text-sm outline-none transition-colors ${
          error ? "border-status-rejected" : "border-black/10 focus:border-ink"
        } ${className}`}
        {...rest}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </FieldWrapper>
  )
);
Select.displayName = "Select";

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ label, error, required, className = "", ...rest }, ref) => (
    <FieldWrapper label={label} error={error} required={required}>
      <textarea
        ref={ref}
        className={`px-3.5 py-2.5 rounded-xl border bg-white text-sm outline-none transition-colors resize-none ${
          error ? "border-status-rejected" : "border-black/10 focus:border-ink"
        } ${className}`}
        {...rest}
      />
    </FieldWrapper>
  )
);
TextArea.displayName = "TextArea";
