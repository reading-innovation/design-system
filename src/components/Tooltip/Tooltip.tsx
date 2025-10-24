import React from "react";
import { cn } from "../../utils/cn";

export interface TooltipProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  body?: string;
  placement?: "top" | "bottom" | "left" | "right";
  color?: "white" | "blue";
  children: React.ReactNode;
  open?: boolean;
  disabled?: boolean;
}

const Tooltip = React.forwardRef<HTMLDivElement, TooltipProps>(
  (
    {
      title,
      body,
      placement = "top",
      color = "white",
      children,
      open: controlledOpen,
      disabled = false,
      className,
      ...props
    },
    ref
  ) => {
    const [isOpen, setIsOpen] = React.useState(false);
    const triggerRef = React.useRef<HTMLDivElement>(null);

    const open = controlledOpen !== undefined ? controlledOpen : isOpen;

    React.useEffect(() => {
      if (controlledOpen !== undefined) {
        setIsOpen(controlledOpen);
      }
    }, [controlledOpen]);

    const showTooltip = React.useCallback(() => {
      if (disabled) return;
      setIsOpen(true);
    }, [disabled]);

    const hideTooltip = React.useCallback(() => {
      setIsOpen(false);
    }, []);

    const handleTriggerMouseEnter = () => {
      showTooltip();
    };

    const handleTriggerMouseLeave = () => {
      hideTooltip();
    };

    const baseClasses =
      "absolute z-50 px-3 py-2 rounded-lg shadow-lg transition-opacity duration-200 pointer-events-none min-w-max max-w-xs text-center";

    const colorClasses = {
      white: "bg-white text-gray-900 shadow-md",
      blue: "bg-blue-500 text-white shadow-md",
    };

    const placementClasses = {
      top: {
        tooltip: "bottom-full left-1/2 -translate-x-1/2 mb-2",
        arrow: "top-full left-1/2 -translate-x-1/2",
        arrowStyle:
          "border-l-[6px] border-r-[6px] border-t-[6px] border-l-transparent border-r-transparent",
        title: "text-body2-m mb-1",
        body:
          color === "white"
            ? "text-caption text-label-tertiary"
            : "text-caption text-white",
      },
      bottom: {
        tooltip: "top-full left-1/2 -translate-x-1/2 mt-2",
        arrow: "bottom-full left-1/2 -translate-x-1/2",
        arrowStyle:
          "border-l-[6px] border-r-[6px] border-b-[6px] border-l-transparent border-r-transparent",
        title: "text-body2-m mb-1",
        body:
          color === "white"
            ? "text-caption text-label-tertiary"
            : "text-caption text-white",
      },
      left: {
        tooltip: "right-full top-1/2 -translate-y-1/2 mr-2",
        arrow: "left-full top-1/2 -translate-y-1/2",
        arrowStyle:
          "border-t-[6px] border-b-[6px] border-l-[6px] border-t-transparent border-b-transparent",
        title: "text-body2-m mb-1 text-left",
        body:
          color === "white"
            ? "text-caption text-label-tertiary"
            : "text-caption text-white",
      },
      right: {
        tooltip: "left-full top-1/2 -translate-y-1/2 ml-2",
        arrow: "right-full top-1/2 -translate-y-1/2",
        arrowStyle:
          "border-t-[6px] border-b-[6px] border-r-[6px] border-t-transparent border-b-transparent",
        title: "text-body2-m mb-1 text-left",
        body:
          color === "white"
            ? "text-caption text-label-tertiary"
            : "text-caption text-white",
      },
    };

    const getArrowColor = () => {
      switch (color) {
        case "blue":
          return placement === "top"
            ? "border-t-blue-500"
            : placement === "bottom"
            ? "border-b-blue-500"
            : placement === "left"
            ? "border-l-blue-500"
            : "border-r-blue-500";
        case "white":
        default:
          return placement === "top"
            ? "border-t-white"
            : placement === "bottom"
            ? "border-b-white"
            : placement === "left"
            ? "border-l-white"
            : "border-r-white";
      }
    };

    const currentPlacement = placementClasses[placement];

    return (
      <div className="relative inline-block" ref={triggerRef}>
        {/* Trigger Element */}
        <div
          onMouseEnter={handleTriggerMouseEnter}
          onMouseLeave={handleTriggerMouseLeave}
          className="inline-block"
        >
          {children}
        </div>

        {/* Tooltip */}
        {open && !disabled && (
          <div
            ref={ref}
            role="tooltip"
            className={cn(
              baseClasses,
              colorClasses[color],
              currentPlacement.tooltip,
              className
            )}
            {...props}
          >
            {/* Title */}
            <div className={currentPlacement.title}>{title}</div>

            {/* Body */}
            <div className={currentPlacement.body}>{body}</div>

            {/* Arrow */}
            <div
              className={cn(
                "absolute w-0 h-0",
                currentPlacement.arrow,
                currentPlacement.arrowStyle,
                getArrowColor()
              )}
            />
          </div>
        )}
      </div>
    );
  }
);

Tooltip.displayName = "Tooltip";

export { Tooltip };
