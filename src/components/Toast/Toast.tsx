import React from "react";
import { cn } from "../../utils/cn";
import { Icon } from "../Icon/Icon";

// Toast Context and Provider
type ToastPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export type ToastVariant = "default" | "success" | "warning";

export interface ToastItem {
  id: string;
  title?: string;
  variant?: ToastVariant;
  actionText?: string;
  onClickAction?: () => void;
  icon?: React.ReactNode;
  dismissible?: boolean;
  duration?: number;
  position?: ToastPosition;
  onDismiss?: () => void;
}

export interface ToastProviderProps {
  children: React.ReactNode;
}

type ToastContextValue = {
  toasts: ToastItem[];
  addToast: (toast: Omit<ToastItem, "id">) => void;
  removeToast: (id: string) => void;
};

const ToastContext = React.createContext<ToastContextValue | undefined>(
  undefined
);

export const useToast = () => {
  const context = React.useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
};

export const ToastProvider: React.FC<ToastProviderProps> = ({ children }) => {
  const [toasts, setToasts] = React.useState<ToastItem[]>([]);

  const addToast = React.useCallback((toast: Omit<ToastItem, "id">) => {
    const id = Math.random().toString(36).substring(2, 9);
    const newToast: ToastItem = {
      ...toast,
      id,
      duration: toast.duration ?? 5000,
      dismissible: toast.dismissible ?? true,
    };
    setToasts((prev) => [...prev, newToast]);

    if (newToast.duration && newToast.duration > 0) {
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, newToast.duration);
    }
  }, []);

  const removeToast = React.useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
      <ToastViewport />
    </ToastContext.Provider>
  );
};

// Individual Toast Component
export interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: ToastVariant;
  dismissible?: boolean;
  onDismiss?: () => void;
  title?: string;
  actionText?: string; // for text + button mode
  onClickAction?: () => void;
  icon?: React.ReactNode;
  children?: React.ReactNode; // optional custom content
  width?: number | string; // default 380
  height?: number | string; // default 52
}

const Toast = React.forwardRef<HTMLDivElement, ToastProps>(
  (
    {
      className,
      variant = "default",
      dismissible = true,
      onDismiss,
      title,
      actionText,
      onClickAction,
      icon,
      children,
      width: widthProp,
      height: heightProp,
      ...props
    },
    ref
  ) => {
    const baseClasses =
      "relative flex items-center gap-3 p-4 bg-neutral-900 text-white rounded-lg elevation-toast transition-all duration-300";

    const variantClasses: Record<ToastVariant, string> = {
      default: "",
      success: "",
      warning: "",
    } as const;

    const variantIcons: Record<ToastVariant, React.ReactNode> = {
      default: null,
      success: <Icon name="fb_success" size="24" />,
      warning: <Icon name="fb_warning" size="24" />,
    };

    const displayIcon = icon || variantIcons[variant];

    const toCssSize = (v: number | string | undefined, fallback: number) =>
      v === undefined ? `${fallback}px` : typeof v === "number" ? `${v}px` : v;

    const resolvedWidth = toCssSize(widthProp, 380);
    const resolvedHeight = toCssSize(heightProp, 52);

    return (
      <div
        ref={ref}
        role="alert"
        aria-live="polite"
        className={cn(baseClasses, variantClasses[variant], className)}
        style={{
          width: resolvedWidth,
          height: resolvedHeight,
          ...(props.style || {}),
        }}
        {...props}
      >
        {displayIcon && displayIcon}
        <div className="flex-1 min-w-0 flex items-center">
          {title && <div className="text-body2 text-white">{title}</div>}
          {children}
        </div>
        <div className="flex items-center gap-3 ml-auto">
          {actionText && (
            <button
              type="button"
              onClick={onClickAction}
              className="flex-shrink-0 text-blue-400 hover:text-blue-300 text-body2-m underline-offset-2 hover:underline"
            >
              {actionText}
            </button>
          )}
          {dismissible && (
            <button
              onClick={onDismiss}
              className="flex-shrink-0 p-1 text-white hover:opacity-80 transition-colors duration-200 rounded focus:outline-none focus:ring-2 focus:ring-white/40"
              aria-label="Dismiss"
            >
              <Icon name="x-mark" size="14" color="white" />
            </button>
          )}
        </div>
      </div>
    );
  }
);

Toast.displayName = "Toast";

// Toast Viewport (Container for all toasts)
const ToastViewport: React.FC = () => {
  const { toasts, removeToast } = useToast();
  if (toasts.length === 0) return null;

  const toastsByPosition = toasts.reduce<Record<string, ToastItem[]>>(
    (acc, toast) => {
      const position = toast.position || "top-right";
      if (!acc[position]) {
        acc[position] = [];
      }
      acc[position].push(toast);
      return acc;
    },
    {}
  );

  const positionClasses: Record<ToastPosition, string> = {
    "top-left": "top-4 left-4",
    "top-center": "top-4 left-1/2 -translate-x-1/2",
    "top-right": "top-4 right-4",
    "bottom-left": "bottom-4 left-4",
    "bottom-center": "bottom-4 left-1/2 -translate-x-1/2",
    "bottom-right": "bottom-4 right-4",
  };

  return (
    <>
      {Object.entries(toastsByPosition).map(([position, positionToasts]) => (
        <div
          key={position}
          className={cn(
            "fixed z-50 flex flex-col gap-2 max-w-sm w-full",
            positionClasses[position as ToastPosition]
          )}
        >
          {positionToasts.map((toast) => (
            <Toast
              key={toast.id}
              variant={toast.variant}
              title={toast.title}
              actionText={toast.actionText}
              onClickAction={toast.onClickAction}
              icon={toast.icon}
              dismissible={toast.dismissible}
              onDismiss={() => {
                toast.onDismiss?.();
                removeToast(toast.id);
              }}
            />
          ))}
        </div>
      ))}
    </>
  );
};

export { Toast };
