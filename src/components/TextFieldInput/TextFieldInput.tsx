import React, { useState } from "react";
import { cn } from "../../utils/cn";

export interface TextFieldInputProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement>,
    "type"
  > {
  variant?:
    | "default"
    | "hover"
    | "disabled"
    | "focus"
    | "typing"
    | "typed"
    | "invalid";
  multiline?: boolean;
  label?: string;
  helperText?: string;
  errorText?: string;
  required?: boolean;
  rows?: number;
}

const TextFieldInput = React.forwardRef<
  HTMLInputElement | HTMLTextAreaElement,
  TextFieldInputProps
>(
  (
    {
      variant = "default",
      multiline = false,
      label,
      helperText,
      errorText,
      required = false,
      rows = 3,
      className,
      disabled,
      value,
      placeholder = "Placeholder",
      ...props
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false);

    const handleFocus = (
      e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
      setIsFocused(true);
      props.onFocus?.(e);
    };

    const handleBlur = (
      e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
      setIsFocused(false);
      props.onBlur?.(e);
    };

    // Determine current variant based on state
    const getCurrentVariant = () => {
      if (disabled) {
        // Multi-line doesn't have disabled variant in Figma
        if (multiline) return "default";
        return "disabled";
      }
      if (errorText || variant === "invalid") {
        // Multi-line doesn't have invalid variant in Figma
        if (multiline) return "default";
        return "invalid";
      }
      if (isFocused || variant === "focus") return "focus";
      if (value && value.toString().length > 0) {
        if (variant === "typing") return "typing";
        return "typed";
      }
      if (variant === "hover") return "hover";
      return "default";
    };

    const currentVariant = getCurrentVariant();

    // Base classes for both single-line and multi-line
    const baseClasses = multiline
      ? "w-full min-h-[80px] p-3 text-body2-m font-medium transition-all duration-200 outline-none radius-md resize-none"
      : "w-full h-9 px-2 text-body2-m font-medium transition-all duration-200 outline-none radius-md";

    const variantClasses = {
      default:
        "bg-background-primary border border-outline-primary text-label-primary placeholder:text-label-helper",
      hover: multiline
        ? "bg-surface-white-hover border border-outline-primary text-label-primary placeholder:text-label-helper"
        : "bg-surface-white-hover border border-outline-primary text-label-primary placeholder:text-label-helper hover:bg-surface-white-hover",
      disabled:
        "bg-button-disabled border border-outline-primary text-label-disabled placeholder:text-label-disabled cursor-not-allowed",
      focus:
        "bg-background-primary border border-outline-selected text-label-primary placeholder:text-label-helper",
      typing:
        "bg-background-primary border border-outline-selected text-label-primary placeholder:text-label-helper",
      typed:
        "bg-background-primary border border-outline-primary text-label-primary placeholder:text-label-helper",
      invalid:
        "bg-background-primary border border-outline-error text-label-primary placeholder:text-label-helper",
    };

    const containerClasses = "relative flex flex-col gap-1";

    const labelClasses = "text-body2-m text-label-primary";

    const helperTextClasses =
      currentVariant === "invalid"
        ? "text-caption text-label-error"
        : "text-caption text-label-helper";

    const commonProps = {
      value,
      placeholder,
      disabled: disabled || (multiline ? false : disabled), // Multi-line doesn't support disabled in Figma
      className: cn(baseClasses, variantClasses[currentVariant]),
      onFocus: handleFocus,
      onBlur: handleBlur,
      required,
      ...props,
    };

    return (
      <div className={cn(containerClasses, className)}>
        {label && (
          <label className={labelClasses}>
            {label}
            {required && <span className="text-label-error ml-1">*</span>}
          </label>
        )}
        <div className="relative">
          {multiline ? (
            <textarea
              ref={ref as React.Ref<HTMLTextAreaElement>}
              rows={rows}
              {...(commonProps as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
            />
          ) : (
            <input
              ref={ref as React.Ref<HTMLInputElement>}
              type="text"
              {...(commonProps as React.InputHTMLAttributes<HTMLInputElement>)}
            />
          )}
        </div>
        {(helperText || errorText) && (
          <span className={helperTextClasses}>{errorText || helperText}</span>
        )}
      </div>
    );
  }
);

TextFieldInput.displayName = "TextFieldInput";

export { TextFieldInput };
