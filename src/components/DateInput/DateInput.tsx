import React, { useState, useRef } from "react";
import { cn } from "../../utils/cn";
import { Icon } from "../Icon/Icon";
import { DatePicker } from "../DatePicker/DatePicker";

export interface DateInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  variant?: "default" | "hover" | "disabled" | "focus" | "filled" | "error";
  range?: boolean;
  label?: string;
  helperText?: string;
  errorText?: string;
  required?: boolean;
  startDate?: string;
  endDate?: string;
  onStartDateChange?: (date: string) => void;
  onEndDateChange?: (date: string) => void;
  minDate?: string;
  maxDate?: string;
}

const DateInput = React.forwardRef<HTMLInputElement, DateInputProps>(
  (
    {
      variant = "default",
      range = false,
      label,
      helperText,
      errorText,
      required = false,
      startDate,
      endDate,
      onStartDateChange,
      onEndDateChange,
      minDate,
      maxDate,
      className,
      disabled,
      value,
      placeholder,
      ...props
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const [internalStartDate, setInternalStartDate] = useState(startDate || "");
    const [internalEndDate, setInternalEndDate] = useState(endDate || "");
    const [isSelectingEndDate, setIsSelectingEndDate] = useState(false);
    const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);

    // Refs for hidden date inputs
    const startDateRef = useRef<HTMLInputElement>(null);
    const endDateRef = useRef<HTMLInputElement>(null);
    const singleDateRef = useRef<HTMLInputElement>(null);

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(true);
      props.onFocus?.(e);
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(false);
      props.onBlur?.(e);
    };

    // For single date mode
    const handleSingleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      props.onChange?.(e);
    };

    // For range mode - start date
    const handleStartDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      setInternalStartDate(newValue);
      onStartDateChange?.(newValue);

      // After selecting start date, move to end date selection
      if (newValue && !internalEndDate) {
        setIsSelectingEndDate(true);
        setTimeout(() => {
          endDateRef.current?.focus();
          endDateRef.current?.click();
        }, 100);
      }
    };

    // For range mode - end date
    const handleEndDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      setInternalEndDate(newValue);
      onEndDateChange?.(newValue);
      setIsSelectingEndDate(false);
    };

    // Determine current variant based on state
    const getCurrentVariant = () => {
      if (disabled) return "disabled";
      if (errorText || variant === "error") return "error";
      if (isFocused || variant === "focus") return "focus";

      // Check if filled
      if (range) {
        if (
          (internalStartDate && internalStartDate.length > 0) ||
          (internalEndDate && internalEndDate.length > 0)
        ) {
          return "filled";
        }
      } else {
        if (value && value.toString().length > 0) {
          return "filled";
        }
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
      error:
        "bg-background-primary border border-outline-error text-label-primary placeholder:text-label-helper",
    };

    const containerClasses = "relative flex flex-col gap-1";
    const labelClasses =
      "flex items-center gap-2 text-body2-m text-label-primary";
    const helperTextClasses =
      currentVariant === "error"
        ? "text-caption text-label-error"
        : "text-caption text-label-helper";

    const iconColor = {
      default: "#000000",
      hover: "#000000",
      disabled: "#B7B7B7",
      focus: "#000000",
      filled: "#000000",
      error: "#000000",
    };

    const getPlaceholder = () => {
      if (placeholder) return placeholder;
      return range ? "yy/mm/dd - yy/mm/dd" : "yyyy/mm/dd";
    };

    const getRangeValue = () => {
      if (!range) return value;

      const start = internalStartDate || startDate || "";
      const end = internalEndDate || endDate || "";

      if (start && end) {
        return `${start} - ${end}`;
      } else if (start) {
        return `${start} - yy/mm/dd`;
      } else if (end) {
        return `yy/mm/dd - ${end}`;
      }

      return "";
    };

    // Handle calendar icon click
    const handleCalendarClick = (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();

      if (disabled) return;

      setIsDatePickerOpen(true);
    };

    // Handle date picker change
    const handleDatePickerChange = (date: string) => {
      // Create synthetic event for onChange
      const syntheticEvent = {
        target: { value: date },
        currentTarget: { value: date },
        type: "change",
        preventDefault: () => {},
        stopPropagation: () => {},
      } as React.ChangeEvent<HTMLInputElement>;

      props.onChange?.(syntheticEvent);
    };

    // Handle date picker start date change
    const handleDatePickerStartDateChange = (date: string) => {
      setInternalStartDate(date);
      onStartDateChange?.(date);
    };

    // Handle date picker end date change
    const handleDatePickerEndDateChange = (date: string) => {
      setInternalEndDate(date);
      onEndDateChange?.(date);
    };

    // Handle date picker close
    const handleDatePickerClose = () => {
      setIsDatePickerOpen(false);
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
            <Icon name="calendar" size="16" color={iconColor[currentVariant]} />
            <span>
              {label}
              {required && <span className="text-label-error ml-1">*</span>}
            </span>
          </label>
        )}

        <div className="relative">
          {range ? (
            // Range mode - display as single input with combined value
            <input
              ref={ref}
              type="text"
              value={getRangeValue()}
              placeholder={getPlaceholder()}
              readOnly // Make it read-only since it's a display field
              {...commonInputProps}
              {...props}
              onClick={handleCalendarClick}
              style={{ cursor: disabled ? "not-allowed" : "pointer" }}
            />
          ) : (
            // Single mode - use text input with calendar icon trigger
            <input
              ref={ref}
              type="text"
              value={value}
              placeholder={getPlaceholder()}
              readOnly
              {...commonInputProps}
              {...props}
              onClick={handleCalendarClick}
              style={{ cursor: disabled ? "not-allowed" : "pointer" }}
            />
          )}

          {/* Calendar Icon - now on the left */}
          <button
            type="button"
            className={cn(
              "absolute left-3 top-1/2 -translate-y-1/2 flex items-center justify-center",
              "hover:bg-gray-100 rounded p-1 transition-colors",
              disabled ? "pointer-events-none opacity-50" : "cursor-pointer"
            )}
            onClick={handleCalendarClick}
            disabled={disabled}
            tabIndex={-1}
          >
            <Icon name="calendar" size="16" color={iconColor[currentVariant]} />
          </button>

          {/* DatePicker */}
          <DatePicker
            value={range ? undefined : (value as string)}
            startDate={range ? internalStartDate : undefined}
            endDate={range ? internalEndDate : undefined}
            isOpen={isDatePickerOpen}
            onChange={range ? undefined : handleDatePickerChange}
            onStartDateChange={
              range ? handleDatePickerStartDateChange : undefined
            }
            onEndDateChange={range ? handleDatePickerEndDateChange : undefined}
            onClose={handleDatePickerClose}
            disabled={disabled}
            range={range}
            minDate={minDate}
            maxDate={maxDate}
            className="top-full mt-1"
          />
        </div>

        {/* Hidden date inputs for actual date handling */}
        <div style={{ position: "relative", height: 0, overflow: "hidden" }}>
          <input
            ref={range ? startDateRef : singleDateRef}
            type="date"
            value={range ? internalStartDate : value}
            onChange={range ? handleStartDateChange : handleSingleDateChange}
            disabled={disabled}
            style={{
              position: "absolute",
              top: "-100px",
              left: "0",
              width: "100%",
              height: "40px",
              border: "none",
              background: "transparent",
            }}
          />
          {range && (
            <input
              ref={endDateRef}
              type="date"
              value={internalEndDate}
              onChange={handleEndDateChange}
              disabled={disabled}
              style={{
                position: "absolute",
                top: "-100px",
                left: "0",
                width: "100%",
                height: "40px",
                border: "none",
                background: "transparent",
              }}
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

DateInput.displayName = "DateInput";

export { DateInput };
