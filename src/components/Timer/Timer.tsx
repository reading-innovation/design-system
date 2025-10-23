import * as React from "react";
import { useState, useEffect, useCallback } from "react";
import { cn } from "../../utils/cn";

// SVG Circular Progress Component
interface CircularProgressProps {
  progress: number; // 0-100
  size?: number;
  strokeWidth?: number;
  className?: string;
}

const CircularProgress: React.FC<CircularProgressProps> = ({
  progress,
  size = 76,
  strokeWidth = 4,
  className,
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  // For countdown timer: start empty, fill counterclockwise as time passes
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div
      className={cn("relative", className)}
      style={{ width: size, height: size }}
    >
      {/* Background circle */}
      <svg
        className="absolute inset-0 transform rotate-90 scale-x-[-1]"
        width={size}
        height={size}
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="none"
          className="text-button-primary"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth + 1}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-300 ease-in-out text-button-disabled"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

// Base Timer Props
export interface TimerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Initial timer duration in seconds */
  initialTime?: number;
  /** Timer size */
  size?: "sm" | "md" | "lg";
  /** Auto start timer */
  autoStart?: boolean;
  /** Callback when timer completes */
  onComplete?: () => void;
  /** Callback when time changes */
  onTimeChange?: (time: number) => void;
  /** Callback when status changes */
  onStatusChange?: (
    status: "idle" | "running" | "paused" | "completed"
  ) => void;
}

// Base Timer Component
export const Timer = React.forwardRef<HTMLDivElement, TimerProps>(
  (
    {
      initialTime = 20,
      size = "md",
      autoStart = false,
      onComplete,
      onTimeChange,
      onStatusChange,
      className,
      ...props
    },
    ref
  ) => {
    const [time, setTime] = useState(initialTime);
    const [status, setStatus] = useState<
      "idle" | "running" | "paused" | "completed"
    >("idle");

    const sizeClasses = {
      sm: { container: "w-16 h-16", text: "text-sm" },
      md: { container: "w-20 h-20", text: "text-xl" },
      lg: { container: "w-24 h-24", text: "text-2xl" },
    };

    const currentSize = sizeClasses[size];

    useEffect(() => {
      if (autoStart && status === "idle") {
        setStatus("running");
      }
    }, [autoStart, status]);

    useEffect(() => {
      let interval: NodeJS.Timeout;

      if (status === "running" && time > 0) {
        interval = setInterval(() => {
          setTime((prevTime) => {
            const newTime = prevTime - 1;
            onTimeChange?.(newTime);

            if (newTime === 0) {
              setStatus("completed");
              onComplete?.();
            }

            return newTime;
          });
        }, 1000);
      }

      return () => {
        if (interval) {
          clearInterval(interval);
        }
      };
    }, [status, time, onComplete, onTimeChange]);

    useEffect(() => {
      onStatusChange?.(status);
    }, [status, onStatusChange]);

    const progress = ((initialTime - time) / initialTime) * 100;

    const start = useCallback(() => {
      if (status === "idle" || status === "paused") {
        setStatus("running");
      }
    }, [status]);

    const pause = useCallback(() => {
      if (status === "running") {
        setStatus("paused");
      }
    }, [status]);

    const reset = useCallback(() => {
      setTime(initialTime);
      setStatus("idle");
    }, [initialTime]);

    return (
      <div
        ref={ref}
        className={cn(
          "relative flex items-center justify-center",
          currentSize.container,
          className
        )}
        {...props}
      >
        <CircularProgress
          progress={progress}
          size={size === "sm" ? 64 : size === "md" ? 76 : 96}
        />
        <div
          className={cn(
            "absolute inset-0 flex items-center justify-center font-bold text-label-primary",
            currentSize.text
          )}
        >
          {time}
        </div>
      </div>
    );
  }
);

Timer.displayName = "Timer";

// CountdownTimer Props
export interface CountdownTimerProps extends Omit<TimerProps, "onTimeChange"> {
  /** Countdown duration in seconds */
  duration: number;
  /** Callback when countdown completes */
  onComplete?: () => void;
}

// Component exports
export { CircularProgress };
