import React from "react";
import { cn } from "../../utils/cn";
import { Icon } from "../Icon/Icon";

export interface ActionBarProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: "default" | "correct" | "incorrect";
  onRecordingStart?: () => void;
  onRecordingEnd?: () => void;
  onPressSubmit?: () => void;
  onPressContinue?: () => void;
}

const ActionBar = React.forwardRef<HTMLDivElement, ActionBarProps>(
  (
    {
      className,
      children,
      variant = "default",
      onRecordingStart,
      onRecordingEnd,
      onPressSubmit,
      onPressContinue,
      ...props
    },
    ref
  ) => {
    const variantClasses = {
      default: "bg-background-primary",
      correct: "bg-green-50",
      incorrect: "bg-red-50",
    };

    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center justify-center px-0 py-6 border-t border-outline-primary",
          variantClasses[variant],
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-3 px-6 w-full max-w-none">
          {children}
        </div>
      </div>
    );
  }
);

ActionBar.displayName = "ActionBar";

// Action Bar subcomponents
export interface ActionBarGroupProps
  extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  align?: "left" | "center" | "right";
}

const ActionBarGroup = React.forwardRef<HTMLDivElement, ActionBarGroupProps>(
  ({ className, children, align = "left", ...props }, ref) => {
    const alignClasses = {
      left: "justify-start",
      center: "justify-center",
      right: "justify-end",
    };

    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center gap-3 mx-[100px]",
          alignClasses[align],
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
ActionBarGroup.displayName = "ActionBarGroup";

export interface ActionBarButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "success" | "error";
  icon?: React.ReactNode;
  children?: React.ReactNode;
  onButtonClick?: () => void;
  onPressSubmit?: () => void;
  onPressContinue?: () => void;
}

const ActionBarButton = React.forwardRef<
  HTMLButtonElement,
  ActionBarButtonProps
>(
  (
    {
      className,
      variant = "ghost",
      icon,
      children,
      disabled,
      onButtonClick,
      onPressSubmit,
      onPressContinue,
      ...props
    },
    ref
  ) => {
    const baseClasses =
      "inline-flex items-center justify-center gap-2 px-5 py-3.5 text-body1-m font-medium rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 h-[54px] min-w-[150px] max-w-[1036px]";

    const variantClasses = {
      primary:
        "bg-primary text-white hover:bg-primary-600 focus:ring-primary disabled:bg-button-disabled disabled:text-label-disabled",
      secondary:
        "bg-neutral-200 text-label-helper hover:bg-neutral-300 focus:ring-neutral-400 disabled:bg-button-disabled disabled:text-label-disabled",
      ghost:
        "text-label-primary hover:bg-surface-white-hover focus:ring-neutral-400 disabled:text-label-disabled",
      success:
        "bg-button-success text-white hover:bg-green-600 focus:ring-green-500 disabled:bg-button-disabled disabled:text-label-disabled",
      error:
        "bg-button-error text-white hover:bg-red-600 focus:ring-red-500 disabled:bg-button-disabled disabled:text-label-disabled",
    };

    return (
      <button
        ref={ref}
        className={cn(
          baseClasses,
          variantClasses[variant],
          disabled && "cursor-not-allowed",
          className
        )}
        disabled={disabled}
        onClick={() => {
          onButtonClick?.();
          // Determine which callback to call based on button text or variant
          if (children === "Submit") {
            onPressSubmit?.();
          } else if (children === "Continue") {
            onPressContinue?.();
          }
        }}
        {...props}
      >
        {icon && <span className="w-5 h-5 flex-shrink-0">{icon}</span>}
        {children}
      </button>
    );
  }
);
ActionBarButton.displayName = "ActionBarButton";

export interface ActionBarSeparatorProps
  extends React.HTMLAttributes<HTMLDivElement> {}

const ActionBarSeparator = React.forwardRef<
  HTMLDivElement,
  ActionBarSeparatorProps
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("w-px h-6 bg-outline-primary", className)}
    {...props}
  />
));
ActionBarSeparator.displayName = "ActionBarSeparator";

// Audio Recording Button Component
export interface AudioRecordButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isRecording?: boolean;
  onRecordClick?: () => void;
  onRecordingStart?: () => void;
  onRecordingEnd?: () => void;
}

const AudioRecordButton = React.forwardRef<
  HTMLButtonElement,
  AudioRecordButtonProps
>(
  (
    {
      className,
      isRecording = false,
      disabled,
      onRecordClick,
      onRecordingStart,
      onRecordingEnd,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center w-12 h-12 rounded-full bg-neutral-100 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
          isRecording && "bg-red-500 animate-pulse",
          disabled && "cursor-not-allowed opacity-50",
          className
        )}
        disabled={disabled}
        onClick={() => {
          onRecordClick?.();
          if (isRecording) {
            onRecordingEnd?.();
          } else {
            onRecordingStart?.();
          }
        }}
        {...props}
      >
        <Icon name="microphone-solid" color="#B7B7B7" />
      </button>
    );
  }
);
AudioRecordButton.displayName = "AudioRecordButton";

// Feedback Label Component
export interface FeedbackLabelProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  content: string;
  onFeedbackClick?: () => void;
}

const FeedbackLabel = React.forwardRef<HTMLButtonElement, FeedbackLabelProps>(
  ({ className, content, onFeedbackClick, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "bg-background-primary border border-outline-primary rounded-md h-11 px-4 inline-flex items-center gap-2",
          className
        )}
        onClick={onFeedbackClick}
        {...props}
      >
        <span className="w-4 h-4 flex items-center justify-center">
          <Icon name="speaker-solid" color="#FE6511" size="18" />
        </span>
        <span className="text-body1-m text-label-primary font-medium">
          {content}
        </span>
      </button>
    );
  }
);
FeedbackLabel.displayName = "FeedbackLabel";

export {
  ActionBar,
  ActionBarGroup,
  ActionBarButton,
  ActionBarSeparator,
  AudioRecordButton,
  FeedbackLabel,
};
