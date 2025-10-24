import React, { useState, useRef } from "react";
import { cn } from "../../utils/cn";
import { Icon } from "../Icon/Icon";
import { TimePicker } from "../TimePicker/TimePicker";

export interface TimeInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  variant?: "default" | "hover" | "disabled" | "focus" | "filled" | "invalid";
  label?: string;
  helperText?: string;
  errorText?: string;
  required?: boolean;
  use24Hour?: boolean;
  minTime?: string;
  maxTime?: string;
}

const TimeInput = React.forwardRef<HTMLInputElement, TimeInputProps>(
  (
    {
      variant = "default",
      label,
      helperText,
      errorText,
      required = false,
      className,
      disabled,
      value,
      placeholder,
      use24Hour = true,
      minTime,
      maxTime,
      ...props
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const [isTimePickerOpen, setIsTimePickerOpen] = useState(false);

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(true);
      props.onFocus?.(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(false);
      props.onBlur?.(e);
    };

    const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      props.onChange?.(e);
    };

    // Determine current variant based on state
    const getCurrentVariant = () => {
      if (disabled) return "disabled";
      if (errorText || variant === "invalid") return "invalid";
      if (isFocused || variant === "focus") return "focus";

      // Check if filled
      if (value && value.toString().length > 0) {
        return "filled";
      }

      if (variant === "hover") return "hover";
      return "default";
    };

    const currentVariant = getCurrentVariant();

    const baseInputClasses =
      "w-full h-10 pl-10 pr-3 text-body2-m font-medium transition-all duration-200 outline-none radius-md";

    const variantClasses = {
      default:
        "bg-background-primary border border-outline-primary text-label-primary placeholder:text-label-helper",
      hover:
        "bg-surface-white-hover border border-outline-primary text-label-primary placeholder:text-label-helper",
      disabled:
        "bg-button-disabled border border-outline-primary text-label-disabled placeholder:text-label-disabled cursor-not-allowed",
      focus:
        "bg-background-primary border border-outline-selected text-label-primary placeholder:text-label-helper",
      filled:
        "bg-background-primary border border-outline-primary text-label-primary placeholder:text-label-helper",
      invalid:
        "bg-background-primary border border-outline-error text-label-primary placeholder:text-label-helper",
    };

    const containerClasses = "relative flex flex-col gap-1";
    const labelClasses =
      "flex items-center gap-2 text-body2-m text-label-primary";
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

    const getPlaceholder = () => {
      if (placeholder) return placeholder;
      return "hh:mm";
    };

    // Handle clock icon click
    const handleClockClick = (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();

      if (disabled) return;

      setIsTimePickerOpen(true);
    };

    // Handle time picker change
    const handleTimePickerChange = (time: string) => {
      // Create synthetic event for onChange
      const syntheticEvent = {
        target: { value: time },
        currentTarget: { value: time },
        type: "change",
        preventDefault: () => {},
        stopPropagation: () => {},
      } as React.ChangeEvent<HTMLInputElement>;

      props.onChange?.(syntheticEvent);
    };

    // Handle time picker close
    const handleTimePickerClose = () => {
      setIsTimePickerOpen(false);
    };

    const commonInputProps = {
      disabled,
      required,
      className: cn(baseInputClasses, variantClasses[currentVariant]),
      onFocus: handleFocus,
      onBlur: handleBlur,
    };

    return (
      <div className={cn(containerClasses, className)}>
        {label && (
          <label className={labelClasses}>
            <Icon name="clock" size="16" color={iconColor[currentVariant]} />
            <span>
              {label}
              {required && <span className="text-label-error ml-1">*</span>}
            </span>
          </label>
        )}

        <div className="relative">
          <input
            ref={ref}
            type="text"
            value={value}
            placeholder={getPlaceholder()}
            onChange={handleTimeChange}
            readOnly
            {...commonInputProps}
            {...props}
            onClick={handleClockClick}
            style={{ cursor: disabled ? "not-allowed" : "pointer" }}
          />

          {/* Clock Icon - on the left */}
          <button
            type="button"
            className={cn(
              "absolute left-3 top-1/2 -translate-y-1/2 flex items-center justify-center",
              "hover:bg-gray-100 rounded p-1 transition-colors",
              disabled ? "pointer-events-none opacity-50" : "cursor-pointer"
            )}
            onClick={handleClockClick}
            disabled={disabled}
            tabIndex={-1}
          >
            <Icon name="clock" size="16" color={iconColor[currentVariant]} />
          </button>

          {/* TimePicker */}
          <TimePicker
            value={value as string}
            isOpen={isTimePickerOpen}
            onChange={handleTimePickerChange}
            onClose={handleTimePickerClose}
            disabled={disabled}
            use24Hour={use24Hour}
            minTime={minTime}
            maxTime={maxTime}
            className="top-full mt-1"
          />
        </div>

        {(helperText || errorText) && (
          <span className={helperTextClasses}>{errorText || helperText}</span>
        )}
      </div>
    );
  }
);

TimeInput.displayName = "TimeInput";

export { TimeInput };
