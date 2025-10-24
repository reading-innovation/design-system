import React, { useState, useRef, useEffect } from "react";
import { cn } from "../../utils/cn";
import { Icon } from "../Icon/Icon";

export interface DropdownOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface DropdownInputProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  variant?: "default" | "hover" | "disabled" | "focus" | "filled" | "invalid";
  label?: string;
  helperText?: string;
  errorText?: string;
  required?: boolean;
  placeholder?: string;
  value?: string;
  options: DropdownOption[];
  disabled?: boolean;
  onChange?: (value: string) => void;
}

const DropdownInput = React.forwardRef<HTMLDivElement, DropdownInputProps>(
  (
    {
      variant = "default",
      label,
      helperText,
      errorText,
      required = false,
      placeholder = "Filter",
      value,
      options,
      disabled = false,
      onChange,
      className,
      ...props
    },
    ref
  ) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          dropdownRef.current &&
          !dropdownRef.current.contains(event.target as Node)
        ) {
          setIsOpen(false);
          setIsFocused(false);
        }
      };

      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleToggle = () => {
      if (disabled) return;
      setIsOpen(!isOpen);
      setIsFocused(!isOpen);
    };

    const handleOptionSelect = (optionValue: string) => {
      if (disabled) return;
      onChange?.(optionValue);
      setIsOpen(false);
      setIsFocused(false);
    };

    // Determine current variant based on state
    const getCurrentVariant = () => {
      if (disabled) return "disabled";
      if (errorText || variant === "invalid") return "invalid";
      if (isFocused || isOpen || variant === "focus") return "focus";

      // Check if filled
      if (value && value.length > 0) {
        return "filled";
      }

      if (variant === "hover") return "hover";
      return "default";
    };

    const currentVariant = getCurrentVariant();

    const baseInputClasses =
      "w-full h-10 pl-3 pr-3 text-body2-m font-medium transition-all duration-200 outline-none radius-md flex items-center justify-between cursor-pointer";

    const variantClasses = {
      default:
        "bg-background-primary border border-outline-primary text-label-primary",
      hover:
        "bg-surface-white-hover border border-outline-primary text-label-primary",
      disabled:
        "bg-button-disabled border border-outline-primary text-label-disabled cursor-not-allowed",
      focus:
        "bg-background-primary border border-outline-selected text-label-primary",
      filled:
        "bg-background-primary border border-outline-primary text-label-primary",
      invalid:
        "bg-background-primary border border-outline-error text-label-primary",
    };

    const containerClasses = "relative flex flex-col gap-1";
    const labelClasses = "text-body2-m text-label-primary";
    const helperTextClasses =
      currentVariant === "invalid"
        ? "text-caption text-label-error"
        : "text-caption text-label-helper";

    const iconColor = {
      default: "#000000",
      hover: "#000000",
      disabled: "#B7B7B7",
      focus: "#000000",
      filled: "#000000",
      invalid: "#000000",
    };

    const selectedOption = options.find((option) => option.value === value);
    const displayText = selectedOption ? selectedOption.label : placeholder;

    return (
      <div ref={ref} className={cn(containerClasses, className)} {...props}>
        {label && (
          <label className={labelClasses}>
            {label}
            {required && <span className="text-label-error ml-1">*</span>}
          </label>
        )}

        <div className="relative" ref={dropdownRef}>
          <div
            className={cn(baseInputClasses, variantClasses[currentVariant])}
            onClick={handleToggle}
          >
            <span
              className={
                selectedOption ? "text-label-primary" : "text-label-helper"
              }
            >
              {displayText}
            </span>
            <Icon
              name={isOpen ? "chevron-up" : "chevron-down"}
              size="16"
              color={iconColor[currentVariant]}
            />
          </div>

          {/* Dropdown Menu */}
          {isOpen && !disabled && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-background-primary border border-outline-primary rounded-md elevation-dropdown z-50 max-h-60 overflow-y-auto">
              {options.map((option) => (
                <div
                  key={option.value}
                  className={cn(
                    "px-3 py-2 text-body2-m cursor-pointer transition-colors duration-200",
                    option.disabled
                      ? "text-label-disabled cursor-not-allowed"
                      : "text-label-primary hover:bg-surface-white-hover",
                    option.value === value && "bg-surface-white-hover"
                  )}
                  onClick={() =>
                    !option.disabled && handleOptionSelect(option.value)
                  }
                >
                  {option.label}
                </div>
              ))}
            </div>
          )}
        </div>

        {(helperText || errorText) && (
          <span className={helperTextClasses}>{errorText || helperText}</span>
        )}
      </div>
    );
  }
);

DropdownInput.displayName = "DropdownInput";

export { DropdownInput };
