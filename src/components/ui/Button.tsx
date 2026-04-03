import { forwardRef, type ButtonHTMLAttributes, type AnchorHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "gold" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

type ButtonAsButton = ButtonBaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: "button";
    href?: never;
  };

type ButtonAsAnchor = ButtonBaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    as: "a";
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const variantStyles: Record<ButtonVariant, string> = {
  primary: [
    "bg-rose-chrome text-white",
    "hover:bg-rose-chrome-dark hover:-translate-y-0.5 hover:shadow-[0_4px_24px_rgba(212,135,143,0.2)]",
    "active:translate-y-0",
    "disabled:bg-rose-chrome/50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none",
  ].join(" "),
  secondary: [
    "bg-transparent text-rich-espresso border-2 border-rose-chrome",
    "hover:bg-rose-chrome hover:text-white hover:-translate-y-0.5",
    "active:translate-y-0",
    "disabled:border-rose-chrome/40 disabled:text-rich-espresso/40 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-rich-espresso/40 disabled:hover:translate-y-0",
  ].join(" "),
  gold: [
    "bg-champagne-gold text-white",
    "hover:bg-champagne-gold-dark hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(201,169,110,0.15)]",
    "active:translate-y-0",
    "disabled:bg-champagne-gold/50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none",
  ].join(" "),
  ghost: [
    "bg-transparent text-rich-espresso",
    "hover:bg-soft-blush/60 hover:text-rose-chrome",
    "active:bg-soft-blush",
    "disabled:text-rich-espresso/30 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-rich-espresso/30",
  ].join(" "),
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-1.5 text-xs gap-1.5",
  md: "px-6 py-2.5 text-sm gap-2",
  lg: "px-8 py-3.5 text-base gap-2.5",
};

const baseStyles = [
  "inline-flex items-center justify-center",
  "font-body font-semibold tracking-wider uppercase",
  "rounded-full",
  "transition-all duration-200 ease-in-out",
  "focus-visible:outline-2 focus-visible:outline-rose-chrome focus-visible:outline-offset-2",
  "select-none",
].join(" ");

function buildClassName(
  variant: ButtonVariant,
  size: ButtonSize,
  fullWidth: boolean,
  className?: string
): string {
  return [
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    fullWidth ? "w-full" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");
}

const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (props, ref) => {
    const {
      variant = "primary",
      size = "md",
      fullWidth = false,
      className,
      ...rest
    } = props;

    const combinedClassName = buildClassName(variant, size, fullWidth, className);

    if (props.as === "a") {
      const { as: _as, variant: _v, size: _s, fullWidth: _fw, ...anchorProps } = props;
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          className={combinedClassName}
          {...anchorProps}
        />
      );
    }

    const { as: _as, variant: _v, size: _s, fullWidth: _fw, ...buttonProps } = props;
    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        type={(buttonProps as ButtonHTMLAttributes<HTMLButtonElement>).type ?? "button"}
        className={combinedClassName}
        {...buttonProps}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };
