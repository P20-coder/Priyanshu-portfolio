import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  className?: string;
  children: ReactNode;
}

interface ButtonAsButton
  extends BaseProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> {
  href?: undefined;
}

interface ButtonAsLink extends BaseProps {
  href: string;
  target?: string;
  rel?: string;
}

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-accent text-white hover:bg-accent-hover shadow-glow-sm hover:shadow-glow border border-transparent",
  outline:
    "border border-border-strong text-text-primary hover:border-accent-dim hover:text-white bg-transparent",
  ghost: "text-text-secondary hover:text-text-primary bg-transparent",
};

const sizeStyles: Record<Size, string> = {
  sm: "px-4 py-2 text-sm gap-1.5",
  md: "px-5 py-2.5 text-sm gap-2",
  lg: "px-7 py-3.5 text-base gap-2.5",
};

const baseStyles =
  "inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 ease-out active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none";

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    icon,
    iconPosition = "right",
    className,
    children,
  } = props;

  const classes = cn(
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  const content = (
    <>
      {icon && iconPosition === "left" && <span aria-hidden>{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === "right" && <span aria-hidden>{icon}</span>}
    </>
  );

  if ("href" in props && props.href) {
    const { href, target, rel } = props;
    return (
      <a href={href} target={target} rel={rel} className={classes}>
        {content}
      </a>
    );
  }

  const { variant: _v, size: _s, icon: _i, iconPosition: _ip, children: _c, className: _cl, ...domProps } =
    props as ButtonAsButton;
  return (
    <button {...domProps} className={classes}>
      {content}
    </button>
  );
}
