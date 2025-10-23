import React, { useState } from "react";
import { cn } from "../../utils/cn";
import { Icon } from "../Icon/Icon";

export interface PasswordInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  variant?:
    | "default"
    | "hover"
    | "disabled"
    | "focus"
    | "typing"
    | "typed"
    | "invalid";
  visible?: boolean;
  onVisibilityToggle?: (visible: boolean) => void;
  label?: string;
  helperText?: string;
  errorText?: string;
  required?: boolean;
}

const PasswordInput = React.forwardRef<HTMLInputElement, PasswordInputProps>(
  (
    {
      variant = "default",
      visible = false,
      onVisibilityToggle,
      label,
      helperText,
      errorText,
      required = false,
      className,
      disabled,
      value,
      placeholder = "Enter password",
      ...props
    },
    ref
  ) => {
    const [internalVisible, setInternalVisible] = useState(visible);
    const [isFocused, setIsFocused] = useState(false);

    const isControlled = onVisibilityToggle !== undefined;
    const isVisible = isControlled ? visible : internalVisible;

    const handleVisibilityToggle = () => {
      const newVisible = !isVisible;
      if (isControlled) {
        onVisibilityToggle?.(newVisible);
      } else {
        setInternalVisible(newVisible);
      }
    };

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(true);
      props.onFocus?.(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(false);
      props.onBlur?.(e);
    };

    // Determine current variant based on state
    const getCurrentVariant = () => {
      if (disabled) return "disabled";
      if (errorText || variant === "invalid") return "invalid";
      if (isFocused || variant === "focus") return "focus";
      if (value && value.toString().length > 0) {
        if (variant === "typing") return "typing";
        return "typed";
      }
      if (variant === "hover") return "hover";
      return "default";
    };

    const currentVariant = getCurrentVariant();

    const baseInputClasses =
      "w-full h-12 px-4 pr-12 text-body2 font-normal transition-all duration-200 outline-none radius-md";

    const variantClasses = {
      default:
        "bg-background-primary border border-outline-primary text-label-primary placeholder:text-label-helper",
      hover:
        "bg-background-primary border border-outline-primary text-label-primary placeholder:text-label-helper hover:bg-surface-white-hover",
      disabled:
        "bg-button-disabled border border-outline-primary text-label-disabled placeholder:text-label-disabled cursor-not-allowed",
      focus:
        "bg-background-primary border-2 border-outline-selected text-label-primary placeholder:text-label-helper shadow-sm",
      typing:
        "bg-background-primary border-2 border-outline-selected text-label-primary placeholder:text-label-helper shadow-sm",
      typed:
        "bg-background-primary border border-outline-primary text-label-primary placeholder:text-label-helper",
      invalid:
        "bg-background-primary border-2 border-outline-error text-label-primary placeholder:text-label-helper",
    };

    const containerClasses = "relative flex flex-col gap-1";

    const labelClasses = "text-body2-m text-label-primary";

    const helperTextClasses =
      currentVariant === "invalid"
        ? "text-caption text-label-error"
        : "text-caption text-label-helper";

    const eyeIconColor = {
      default: "#000000",
      hover: "#000000",
      disabled: "#B7B7B7",
      focus: "#000000",
      typing: "#000000",
      typed: "#000000",
      invalid: "#F75344",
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
          <input
            ref={ref}
            type={isVisible ? "text" : "password"}
            value={value}
            placeholder={placeholder}
            disabled={disabled}
            required={required}
            className={cn(baseInputClasses, variantClasses[currentVariant])}
            onFocus={handleFocus}
            onBlur={handleBlur}
            {...props}
          />
          <button
            type="button"
            onClick={handleVisibilityToggle}
            disabled={disabled}
            className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center w-6 h-6 transition-opacity hover:opacity-70 disabled:cursor-not-allowed"
            tabIndex={-1}
          >
            <Icon
              name={isVisible ? "eye" : "eye-slash"}
              size="20"
              color={eyeIconColor[currentVariant]}
            />
          </button>
        </div>
        {(helperText || errorText) && (
          <span className={helperTextClasses}>{errorText || helperText}</span>
        )}
      </div>
    );
  }
);

PasswordInput.displayName = "PasswordInput";

export { PasswordInput };
