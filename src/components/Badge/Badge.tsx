import React from "react";
import { cn } from "../../utils/cn";

export interface BadgeProps extends React.HTMLAttributes<HTMLElement> {
  variant?: "neutral" | "blue" | "red" | "green" | "gray" | "purple";
  text: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
}

const Badge = React.forwardRef<HTMLElement, BadgeProps>(
  ({ className, variant = "neutral", text, onClick, ...props }, ref) => {
    const isClickable = !!onClick;

    const baseClasses =
      "inline-flex items-center justify-center px-[6px] py-[2px] rounded-[4px] transition-all duration-200 focus:outline-none font-medium text-[12px] leading-[1.33] tracking-[0.03px] whitespace-nowrap";

    const variantClasses = {
      neutral: cn(
        "bg-[#f6f6f6] text-[#171717]",
        isClickable && "hover:bg-[#eeeeee] focus:ring-2 focus:ring-neutral-400"
      ),
      blue: cn(
        "bg-[rgba(197,234,252,0.4)] text-[#20b0f5]",
        isClickable &&
          "hover:bg-[rgba(197,234,252,0.6)] focus:ring-2 focus:ring-blue-400"
      ),
      red: cn(
        "bg-[rgba(254,187,175,0.4)] text-[#f75344]",
        isClickable &&
          "hover:bg-[rgba(254,187,175,0.6)] focus:ring-2 focus:ring-red-400"
      ),
      green: cn(
        "bg-[rgba(55,198,33,0.1)] text-[#37c621]",
        isClickable &&
          "hover:bg-[rgba(55,198,33,0.2)] focus:ring-2 focus:ring-green-400"
      ),
      gray: cn(
        "bg-[#f6f6f6] text-[#b7b7b7]",
        isClickable && "hover:bg-[#eeeeee] focus:ring-2 focus:ring-gray-400"
      ),
      purple: cn(
        "bg-[rgba(225,200,250,0.4)] text-[#9d50e8]",
        isClickable &&
          "hover:bg-[rgba(225,200,250,0.6)] focus:ring-2 focus:ring-purple-400"
      ),
    };

    const interactiveClasses = isClickable ? "cursor-pointer" : "";

    const handleClick = (e: React.MouseEvent<HTMLElement>) => {
      if (onClick) {
        onClick(e);
      }
    };

    const commonProps = {
      ref: ref as any,
      className: cn(
        baseClasses,
        variantClasses[variant],
        interactiveClasses,
        className
      ),
      style: {
        fontFamily: "'Noto Sans', sans-serif",
        fontVariationSettings: "'CTGR' 0, 'wdth' 100",
        fontWeight: 500,
      },
      ...props,
    };

    if (isClickable) {
      return (
        <button
          {...commonProps}
          onClick={handleClick}
          type="button"
          role="button"
          tabIndex={0}
        >
          {text}
        </button>
      );
    }

    return <span {...commonProps}>{text}</span>;
  }
);

Badge.displayName = "Badge";

export { Badge };
