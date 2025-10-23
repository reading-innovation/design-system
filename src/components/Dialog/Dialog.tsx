import React from "react";
import { cn } from "../../utils/cn";
import { Icon, IconName } from "../Icon/Icon";

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  children?: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl" | "full";
  variant?: "default" | "success" | "warning";
  centered?: boolean;
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
  showCloseButton?: boolean;
  className?: string;
  iconName?: IconName;
  title?: string;
  description?: string;
  action1Text?: string;
  action2Text?: string;
  onPressAction1?: () => void;
  onPressAction2?: () => void;
  actionsOrientation?: "horizontal" | "vertical";
}

const Dialog = React.forwardRef<HTMLDivElement, DialogProps>(
  (
    {
      open,
      onClose,
      children,
      size = "md",
      variant = "default",
      centered = true,
      closeOnOverlayClick = true,
      closeOnEscape = true,
      showCloseButton = true,
      className,
      iconName,
      title,
      description,
      action1Text,
      action2Text,
      onPressAction1,
      onPressAction2,
      actionsOrientation = "horizontal",
      ...props
    },
    ref
  ) => {
    // Handle escape key
    React.useEffect(() => {
      if (!open || !closeOnEscape) return;
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          onClose();
        }
      };
      document.addEventListener("keydown", handleEscape);
      return () => document.removeEventListener("keydown", handleEscape);
    }, [open, closeOnEscape, onClose]);

    // Prevent body scroll when dialog is open
    React.useEffect(() => {
      if (open) {
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "unset";
      }
      return () => {
        document.body.style.overflow = "unset";
      };
    }, [open]);

    // Handle overlay click
    const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
      if (closeOnOverlayClick && e.target === e.currentTarget) {
        onClose();
      }
    };

    if (!open) return null;

    const sizeClasses: Record<NonNullable<DialogProps["size"]>, string> = {
      sm: "max-w-sm",
      md: "max-w-lg",
      lg: "max-w-2xl",
      xl: "max-w-4xl",
      full: "max-w-[calc(100vw-2rem)] max-h-[calc(100vh-2rem)]",
    } as const;

    const variantClasses: Record<
      NonNullable<DialogProps["variant"]>,
      string
    > = {
      default: "bg-background-primary border-outline-primary",
      success: "bg-background-primary border-green",
      warning: "bg-background-primary border-orange",
    } as const;

    const actionsIsVertical = actionsOrientation === "vertical";

    return (
      <>
        <div
          className="fixed inset-0 bg-background-overlay transition-opacity duration-300 z-40"
          aria-hidden="true"
        />
        <div
          className={cn(
            "fixed inset-0 z-50 overflow-y-auto",
            centered ? "flex items-center justify-center p-4" : "pt-16 pb-4"
          )}
          onClick={handleOverlayClick}
        >
          <div
            ref={ref}
            role="dialog"
            aria-modal="true"
            className={cn(
              "relative rounded-[20px] border elevation-modal transform transition-all duration-300 w-full",
              sizeClasses[size],
              variantClasses[variant],
              !centered && "mx-auto",
              className
            )}
            {...props}
          >
            {showCloseButton && (
              <button
                type="button"
                onClick={onClose}
                className="absolute top-4 right-4 p-1 text-label-secondary hover:text-label-primary transition-colors duration-200 z-10 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                aria-label="Close dialog"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            )}

            {(iconName !== undefined || title || description) && (
              <div className="flex flex-col space-y-2 p-6 pb-4 items-center text-center">
                <Icon
                  name={(iconName ?? "fb_success") as IconName}
                  size={48}
                  color="#37C621"
                />
                {title && (
                  <p className="text-heading1-b text-label-primary leading-none tracking-tight">
                    {title}
                  </p>
                )}
                {description && (
                  <p className="text-body1-m text-label-tertiary">
                    {description}
                  </p>
                )}
              </div>
            )}

            {children && <div className="px-6 py-4">{children}</div>}

            {(action1Text || action2Text) && (
              <div
                className={cn(
                  "p-6 pt-4 w-full",
                  actionsIsVertical
                    ? "flex flex-col-reverse gap-2"
                    : "flex flex-row items-stretch gap-2"
                )}
              >
                {action2Text && (
                  <button
                    className={cn(
                      "radius-md px-4 h-11 text-body2-m",
                      !actionsIsVertical && "flex-1",
                      "bg-transparent text-label-primary border border-outline-primary",
                      "hover:bg-surface-white-hover active:bg-surface-white-pressed"
                    )}
                    onClick={onPressAction2}
                  >
                    {action2Text}
                  </button>
                )}
                {action1Text && (
                  <button
                    className={cn(
                      "radius-md px-4 h-11 text-body2-m",
                      !actionsIsVertical && "flex-1",
                      "bg-button-primary text-white",
                      "hover:bg-control-blueHover active:bg-control-bluePressed"
                    )}
                    onClick={onPressAction1}
                  >
                    {action1Text}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </>
    );
  }
);
Dialog.displayName = "Dialog";

export interface DialogHeaderProps
  extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

const DialogHeader = React.forwardRef<HTMLDivElement, DialogHeaderProps>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex flex-col space-y-1.5 p-6 pb-4", className)}
      {...props}
    >
      {children}
    </div>
  )
);
DialogHeader.displayName = "DialogHeader";

export interface DialogTitleProps
  extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

const DialogTitle = React.forwardRef<HTMLHeadingElement, DialogTitleProps>(
  ({ className, children, as = "h2", ...props }, ref) => {
    const Component = as as any;
    return (
      <Component
        ref={ref}
        className={cn(
          "text-heading1-b text-label-primary leading-none tracking-tight",
          className
        )}
        {...props}
      >
        {children}
      </Component>
    );
  }
);
DialogTitle.displayName = "DialogTitle";

export interface DialogDescriptionProps
  extends React.HTMLAttributes<HTMLParagraphElement> {
  children: React.ReactNode;
}

const DialogDescription = React.forwardRef<
  HTMLParagraphElement,
  DialogDescriptionProps
>(({ className, children, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-body2 text-label-secondary", className)}
    {...props}
  >
    {children}
  </p>
));
DialogDescription.displayName = "DialogDescription";

export interface DialogFooterProps
  extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

const DialogFooter = React.forwardRef<HTMLDivElement, DialogFooterProps>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 p-6 pt-4",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
);
DialogFooter.displayName = "DialogFooter";

export { Dialog, DialogHeader, DialogTitle, DialogDescription, DialogFooter };
