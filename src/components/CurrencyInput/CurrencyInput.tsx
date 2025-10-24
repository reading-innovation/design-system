import React, { useState, useRef, useEffect } from "react";
import { cn } from "../../utils/cn";
import { Icon, IconName } from "../Icon/Icon";

export interface CurrencyOption {
  value: string;
  label: string;
  symbol: string;
  flagIconName: IconName;
}

export interface CurrencyInputProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "type" | "onChange"
  > {
  variant?: "default" | "hover" | "disabled" | "focus" | "filled" | "invalid";
  label?: string;
  helperText?: string;
  errorText?: string;
  required?: boolean;
  value?: string;
  currency?: string;
  onValueChange?: (value: string) => void;
  onCurrencyChange?: (currency: string) => void;
  currencies?: CurrencyOption[];
}

const defaultCurrencies: CurrencyOption[] = [
  { value: "KRW", label: "KRW", symbol: "₩", flagIconName: "flag-south-korea" },
  {
    value: "USD",
    label: "USD",
    symbol: "$",
    flagIconName: "flag-united-states",
  },
];

const CurrencyInput = React.forwardRef<HTMLInputElement, CurrencyInputProps>(
  (
    {
      variant = "default",
      label,
      helperText,
      errorText,
      required = false,
      value = "",
      currency = "KRW",
      onValueChange,
      onCurrencyChange,
      currencies = defaultCurrencies,
      disabled = false,
      className,
      placeholder = "1000",
      ...props
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          dropdownRef.current &&
          !dropdownRef.current.contains(event.target as Node)
        ) {
          setIsDropdownOpen(false);
        }
      };

      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Format number with commas
    const formatNumber = (num: string): string => {
      // Remove all non-digits
      const digits = num.replace(/\D/g, "");
      if (!digits) return "";

      // Add commas
      return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    };

    // Remove commas and return raw number
    const unformatNumber = (formatted: string): string => {
      return formatted.replace(/,/g, "");
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const inputValue = e.target.value;
      const rawValue = unformatNumber(inputValue);

      // Only allow digits
      if (rawValue === "" || /^\d+$/.test(rawValue)) {
        const formattedValue = formatNumber(rawValue);
        onValueChange?.(rawValue);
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

    const handleCurrencyToggle = () => {
      if (disabled) return;
      setIsDropdownOpen(!isDropdownOpen);
    };

    const handleCurrencySelect = (currencyValue: string) => {
      if (disabled) return;
      onCurrencyChange?.(currencyValue);
      setIsDropdownOpen(false);
    };

    // Determine current variant based on state
    const getCurrentVariant = () => {
      if (disabled) return "disabled";
      if (errorText || variant === "invalid") return "invalid";
      if (isFocused || variant === "focus") return "focus";

      // Check if filled
      if (value && value.length > 0) {
        return "filled";
      }

      if (variant === "hover") return "hover";
      return "default";
    };

    const currentVariant = getCurrentVariant();

    const baseInputClasses =
      "w-full h-10 pl-3 pr-20 text-body2-m font-medium transition-all duration-200 outline-none radius-md";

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

    const selectedCurrency = currencies.find((curr) => curr.value === currency);
    const formattedValue = formatNumber(value);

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
            type="text"
            value={formattedValue}
            placeholder={placeholder}
            onChange={handleInputChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
            disabled={disabled}
            className={cn(baseInputClasses, variantClasses[currentVariant])}
            {...props}
          />

          {/* Currency Dropdown */}
          <div className="absolute right-0 top-0 h-full" ref={dropdownRef}>
            <button
              type="button"
              className={cn(
                "h-full px-3 flex items-center gap-1 transition-colors duration-200",
                disabled
                  ? "cursor-not-allowed opacity-50"
                  : "cursor-pointer hover:bg-surface-white-hover",
                currentVariant === "focus" && "border-outline-selected",
                currentVariant === "invalid" && "border-outline-error"
              )}
              onClick={handleCurrencyToggle}
              disabled={disabled}
            >
              <Icon name={selectedCurrency?.flagIconName || "flag"} size="20" />
              <span className="text-body2-m text-label-primary">
                {selectedCurrency?.label || currency}
              </span>
              <Icon
                name={isDropdownOpen ? "chevron-up" : "chevron-down"}
                size="16"
                color={iconColor[currentVariant]}
              />
            </button>

            {/* Currency Dropdown Menu */}
            {isDropdownOpen && !disabled && (
              <div className="absolute top-full right-0 mt-1 bg-background-primary border border-outline-primary rounded-md elevation-dropdown z-50 min-w-[80px]">
                {currencies.map((currencyOption) => (
                  <div
                    key={currencyOption.value}
                    className={cn(
                      "px-3 py-2 text-body2-m cursor-pointer transition-colors duration-200 text-label-primary hover:bg-surface-white-hover flex items-center gap-1",
                      currencyOption.value === currency &&
                        "bg-surface-white-hover"
                    )}
                    onClick={() => handleCurrencySelect(currencyOption.value)}
                  >
                    <Icon
                      name={currencyOption.flagIconName || "flag"}
                      size="20"
                    />
                    {currencyOption.label}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {(helperText || errorText) && (
          <span className={helperTextClasses}>{errorText || helperText}</span>
        )}
      </div>
    );
  }
);

CurrencyInput.displayName = "CurrencyInput";

export { CurrencyInput };
