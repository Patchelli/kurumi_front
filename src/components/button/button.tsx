import { useState } from "react";
import type { ButtonTypes } from "./button.types";
import Spinner from "@assets/spinner-loading.gif";

const Button = ({
  onClick,
  description,
  type,
  maxWidth,
  maxHeight,
  id,
  style = "primary",
  className,
  icon,
  disabled = false,
}: ButtonTypes) => {
  const [loading, setLoading] = useState(false);

  const styleMap: Record<NonNullable<ButtonTypes["style"]>, string> = {
    primary:
      "bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] border-[var(--md-sys-color-primary)] hover:brightness-95",
    "primary-outline":
      "bg-transparent text-[var(--md-sys-color-primary)] border-[var(--md-sys-color-primary)] hover:bg-primary-100",
    secondary:
      "bg-[var(--md-sys-color-secondary-container)] text-[var(--md-sys-color-on-secondary-container)] border-[var(--md-sys-color-secondary-container)] hover:brightness-95",
    "secondary-outline":
      "bg-transparent text-[var(--md-sys-color-secondary)] border-[var(--md-sys-color-outline)] hover:bg-secondary-100",
    tertiary:
      "bg-[var(--md-sys-color-tertiary-container)] text-[var(--md-sys-color-on-tertiary-container)] border-[var(--md-sys-color-tertiary-container)] hover:brightness-95",
    "tertiary-outline":
      "bg-transparent text-[var(--md-sys-color-tertiary)] border-[var(--md-sys-color-outline)] hover:bg-yellow-100",
  };

  const buttonStyles = [
    "flex",
    "items-center",
    "justify-center",
    "gap-1.5",
    "rounded-full",
    "border",
    "text-sm",
    "font-semibold",
    "leading-none",
    "min-h-[2.75rem]",
    "px-5",
    "transition-all",
    "duration-200",
    "shadow-[0_1px_2px_rgba(0,0,0,0.12)]",
    "focus-visible:outline-none",
    "focus-visible:ring-4",
    "focus-visible:ring-[color-mix(in_srgb,var(--md-sys-color-primary)_22%,white)]",
    "disabled:shadow-none",
    disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer",
    styleMap[style],
  ]
    .filter(Boolean)
    .join(" ");

  const handleOnClick = async () => {
    if (!onClick) return;

    setLoading(true);

    const result: any = onClick();

    if (result instanceof Promise) {
      await result.finally(() => {
        setLoading(false);
      });
    } else {
      setLoading(false);
    }
  };

  return (
    <button
      type={type ?? "button"}
      onClick={handleOnClick}
      id={id ?? ""}
      disabled={disabled || loading}
      style={maxWidth ? { width: maxWidth, height: maxHeight } : undefined}
      className={buttonStyles + " " + className}
    >
      {icon && !loading && (
        <span className="icon-wrapper mt-[2px]">{icon}</span>
      )}
      {loading && (
        <span className="icon-wrapper mt-[2px]">
          <img src={Spinner} alt="loading" className="w-4 h-4" />
        </span>
      )}
      {description && (
        <span className="text-center flex items-center px-1.5 py-2">
          {description}
        </span>
      )}
    </button>
  );
};

export default Button;
