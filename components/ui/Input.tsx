import { InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = "", ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block font-bold text-deep-navy dark:text-light-text mb-2">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={`w-full px-4 py-3 border-4 border-deep-navy rounded-md shadow-neubrutalist focus:shadow-neubrutalist-hover focus:outline-none transition-all duration-200 bg-white dark:bg-dark-bg dark:text-light-text ${
            error ? "border-red-500" : ""
          } ${className}`}
          {...props}
        />
        {error && <p className="text-red-500 text-sm mt-1 font-semibold">{error}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";
