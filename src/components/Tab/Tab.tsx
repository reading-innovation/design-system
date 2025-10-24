import React from "react";
import { cn } from "../../utils/cn";

export interface BaseTabProps {
  text: string;
  active?: boolean;
  onPress?: () => void;
  className?: string;
}

export interface PageTabProps extends BaseTabProps {}
export interface ContentTabProps extends BaseTabProps {}

const PageTab: React.FC<PageTabProps> = ({
  text,
  active = false,
  onPress,
  className,
}) => {
  const base =
    "px-3 py-1 text-sm font-semibold inline-flex items-center justify-center transition-colors duration-200 rounded-full";
  const styles = active
    ? "text-white bg-neutral-900"
    : "text-neutral-600 hover:text-neutral-900";
  return (
    <button
      type="button"
      className={cn(base, styles, className)}
      onClick={onPress}
    >
      {text}
    </button>
  );
};

const ContentTab: React.FC<ContentTabProps> = ({
  text,
  active = false,
  onPress,
  className,
}) => {
  const base =
    "px-3 py-2 text-sm font-semibold inline-flex items-center justify-center transition-colors duration-200 rounded-md";
  const styles = active
    ? "text-neutral-900 bg-neutral-100"
    : "text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100";
  return (
    <button
      type="button"
      className={cn(base, styles, className)}
      onClick={onPress}
    >
      {text}
    </button>
  );
};

export interface SegmentedTabProps extends BaseTabProps {
  alertCount?: number;
}

const SegmentedTab: React.FC<SegmentedTabProps> = ({
  text,
  active = false,
  onPress,
  alertCount,
  className,
}) => {
  return (
    <div className="relative flex flex-col items-center">
      <button
        type="button"
        className={cn(
          "px-1 py-0 text-sm font-semibold inline-flex items-center justify-center gap-1 transition-colors duration-200",
          active
            ? "text-neutral-900"
            : "text-neutral-600 hover:text-neutral-900",
          className
        )}
        onClick={onPress}
      >
        <span>{text}</span>
        {typeof alertCount === "number" && alertCount > 0 && (
          <span
            className={cn(
              "inline-flex items-center justify-center min-w-[20px] h-5 px-2 text-sm font-semibold rounded-full",
              active
                ? "text-white bg-primary-400"
                : "text-neutral-600 bg-neutral-100"
            )}
          >
            {alertCount}
          </span>
        )}
      </button>
      {active && (
        <div className="absolute -bottom-2 left-0 right-0 h-0.5 bg-primary-400 rounded-full" />
      )}
    </div>
  );
};

export { PageTab, ContentTab, SegmentedTab };
