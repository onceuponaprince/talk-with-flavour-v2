import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center gap-2 font-body uppercase tracking-[0.06em] transition-all duration-[180ms] ease-editorial cursor-pointer border-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      intent: {
        primary:
          "bg-lime text-forest-deep border-lime font-bold hover:bg-transparent hover:text-lime",
        ghost:
          "bg-transparent text-ink-muted border-rule hover:text-ink hover:border-ink-muted",
        muted:
          "bg-transparent text-ink-muted border-transparent underline underline-offset-4 decoration-rule hover:text-ink hover:decoration-ink",
      },
      size: {
        sm: "px-4 py-2 text-xs",
        default: "px-6 py-3 text-sm",
        lg: "px-8 py-4 text-base",
      },
      shadow: {
        none: "",
        neo: "shadow-neo hover:shadow-neo-lg",
        "neo-sm": "shadow-neo-sm",
      },
      loading: {
        true: "cursor-wait pointer-events-none opacity-70",
        false: "",
      },
    },
    defaultVariants: {
      intent: "primary",
      size: "default",
      shadow: "none",
      loading: false,
    },
  },
);

function Spinner() {
  return (
    <svg
      className="h-4 w-4 animate-spin"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3"
        strokeOpacity="0.25"
      />
      <path
        d="M12 2a10 10 0 0 1 10 10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "disabled">,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
  disabled?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, intent, size, shadow, loading, disabled, children, ...props },
    ref,
  ) => {
    const isDisabled = disabled || loading;
    return (
      <button
        ref={ref}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        className={cn(
          buttonVariants({ intent, size, shadow, loading }),
          className,
        )}
        {...props}
      >
        {loading && <Spinner />}
        {children}
      </button>
    );
  },
);
Button.displayName = "Button";

interface LinkButtonProps
  extends Omit<VariantProps<typeof buttonVariants>, "loading"> {
  href: string;
  children: ReactNode;
  className?: string;
  target?: string;
  rel?: string;
}

export function LinkButton({
  href,
  intent,
  size,
  shadow,
  className,
  children,
  target,
  rel,
}: LinkButtonProps) {
  return (
    <a
      href={href}
      target={target}
      rel={rel}
      className={cn(
        buttonVariants({ intent, size, shadow }),
        "no-underline",
        className,
      )}
    >
      {children}
    </a>
  );
}

export { buttonVariants };
