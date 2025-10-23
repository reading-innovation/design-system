import React, { useState } from "react";
import { cn } from "../../utils/cn";

export interface RadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface RadioInputProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  label?: string;
  helperText?: string;
  errorText?: string;
  required?: boolean;
  value?: string;
  options: RadioOption[];
  disabled?: boolean;
  onChange?: (value: string) => void;
  name: string; // Required for radio groups
}

const RadioInput = React.forwardRef<HTMLDivElement, RadioInputProps>(
  (
    {
      label,
      helperText,
      errorText,
      required = false,
      value,
      options,
      disabled = false,
      onChange,
      name,
      className,
      ...props
    },
    ref
  ) => {
    const handleOptionChange = (optionValue: string) => {
      if (disabled) return;
      onChange?.(optionValue);
    };

    const containerClasses = "flex flex-col gap-1";
    const labelClasses = "text-body2-m text-label-primary";
    const helperTextClasses = errorText
      ? "text-caption text-label-error"
      : "text-caption text-label-helper";

    return (
      <div ref={ref} className={cn(containerClasses, className)} {...props}>
        {label && (
          <label className={labelClasses}>
            {label}
            {required && <span className="text-label-error ml-1">*</span>}
          </label>
        )}

        <div className="flex gap-6">
          {options.map((option) => {
            const isSelected = option.value === value;
            const isOptionDisabled = disabled || option.disabled;

            return (
              <label
                key={option.value}
                className={cn(
                  "flex items-center gap-2 cursor-pointer",
                  isOptionDisabled && "cursor-not-allowed opacity-50"
                )}
              >
                <div className="relative">
                  <input
                    type="radio"
                    name={name}
                    value={option.value}
                    checked={isSelected}
                    disabled={isOptionDisabled}
                    onChange={() => handleOptionChange(option.value)}
                    className="sr-only" // Hide the default radio input
                  />

                  {/* Custom radio button */}
                  <div
                    className={cn(
                      "w-4 h-4 rounded-full border-2 transition-all duration-200",
                      isSelected
                        ? "border-label-primary bg-label-primary"
                        : "border-label-primary bg-background-primary",
                      !isOptionDisabled && "hover:border-label-primary",
                      isOptionDisabled &&
                        "border-outline-primary bg-button-disabled"
                    )}
                  >
                    {/* Inner dot for selected state */}
                    {isSelected && (
                      <div className="w-1.5 h-1.5 bg-white rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                    )}
                  </div>
                </div>

                <span
                  className={cn(
                    "text-body2-m",
                    isOptionDisabled
                      ? "text-label-disabled"
                      : "text-label-primary"
                  )}
                >
                  {option.label}
                </span>
              </label>
            );
          })}
        </div>

        {(helperText || errorText) && (
          <span className={helperTextClasses}>{errorText || helperText}</span>
        )}
      </div>
    );
  }
);

RadioInput.displayName = "RadioInput";

export { RadioInput };
