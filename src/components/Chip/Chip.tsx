import React from "react";
import { cn } from "../../utils/cn";
import { Icon } from "../Icon/Icon";
import { colors } from "../../styles/colors";

export interface ChipProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "hover" | "selected";
  leadingIconVisible?: boolean;
  trailingIconVisible?: boolean;
  text: string;
  onPressTrailIcon?: () => void;
}

export interface InputChipProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "green" | "blue" | "gray";
  leadingIconVisible?: boolean;
  trailingIconVisible?: boolean;
  text: string;
  onRemove?: () => void;
  onPressTrailIcon?: () => void;
}

const Chip = React.forwardRef<HTMLDivElement, ChipProps>(
  (
    {
      className,
      variant = "default",
      leadingIconVisible = true,
      trailingIconVisible = false,
      text,
      onPressTrailIcon,
      ...props
    },
    ref
  ) => {
    const baseClasses =
      "inline-flex items-center gap-1 px-3 py-2 rounded-full transition-all duration-200 font-medium text-sm leading-[1.4] whitespace-nowrap";

    const variantClasses = {
      default: "bg-white border border-outline-primary text-label-primary",
      hover:
        "bg-background-secondary border border-outline-primary text-label-primary cursor-pointer",
      selected: "bg-button-primary text-label-onPrimary",
    };

    const fontStyles = {
      fontFamily: "'Noto Sans', sans-serif",
      fontVariationSettings: "'CTGR' 0, 'wdth' 100",
      fontWeight: 500,
    };

    return (
      <div
        ref={ref}
        className={cn(baseClasses, variantClasses[variant], className)}
        style={fontStyles}
        {...props}
      >
        {leadingIconVisible && (
          <Icon
            name="student"
            size="16"
            color={
              variant === "selected"
                ? colors.label.onPrimary
                : colors.label.primary
            }
          />
        )}
        <span>{text}</span>
        {trailingIconVisible && (
          <div
            className={`flex items-center justify-center ${
              onPressTrailIcon
                ? "cursor-pointer hover:opacity-70 transition-opacity"
                : ""
            }`}
            onClick={onPressTrailIcon}
          >
            <Icon
              name="chevron-down"
              size="16"
              color={
                variant === "selected"
                  ? colors.label.onPrimary
                  : colors.label.primary
              }
            />
          </div>
        )}
      </div>
    );
  }
);

Chip.displayName = "Chip";

const InputChip = React.forwardRef<HTMLDivElement, InputChipProps>(
  (
    {
      className,
      variant = "gray",
      leadingIconVisible = true,
      trailingIconVisible = true,
      text,
      onRemove,
      onPressTrailIcon,
      ...props
    },
    ref
  ) => {
    const baseClasses =
      "inline-flex items-center gap-0.5 pl-2 pr-0.5 py-0 rounded-md transition-all duration-200 font-medium text-sm leading-[1.4] whitespace-nowrap h-7";

    const variantClasses = {
      green: "bg-surface-status-success text-label-success",
      blue: "bg-surface-blue-selected text-label-accentBlue",
      gray: "bg-background-tertiary text-label-primary",
    };

    const iconColors = {
      green: colors.label.success,
      blue: colors.label.accentBlue,
      gray: colors.label.primary,
    };

    const fontStyles = {
      fontFamily: "'Noto Sans', sans-serif",
      fontVariationSettings: "'CTGR' 0, 'wdth' 100",
      fontWeight: 500,
    };

    const handleRemove = (e: React.MouseEvent) => {
      e.stopPropagation();
      onRemove?.();
    };

    const handleTrailIconPress = (e: React.MouseEvent) => {
      e.stopPropagation();
      onPressTrailIcon?.();
    };

    return (
      <div
        ref={ref}
        className={cn(baseClasses, variantClasses[variant], className)}
        style={fontStyles}
        {...props}
      >
        {leadingIconVisible && (
          <Icon name="student" size="16" color={iconColors[variant]} />
        )}
        <span>{text}</span>
        {trailingIconVisible && (
          <div
            className="flex items-center justify-center w-7 h-7 cursor-pointer hover:opacity-70 transition-opacity"
            onClick={onRemove ? handleRemove : handleTrailIconPress}
          >
            <Icon name="x-mark" size="10" color={iconColors[variant]} />
          </div>
        )}
      </div>
    );
  }
);

InputChip.displayName = "InputChip";

export { Chip, InputChip };
