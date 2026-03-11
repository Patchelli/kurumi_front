import type { ReactElement } from "react";
import React, { memo, useCallback, useMemo, forwardRef } from "react";
import { useInputValue } from "../hooks/useInputValue";
import type { EMask } from "@enums/EMask";

interface TextFieldProps {
  value: string;
  onChange: (value: string) => void;
  onChangeProps?: (event: any) => void;
  disabled?: boolean;
  type?: string;
  placeholder?: string;
  onBlur?: (event: any) => void;
  maxLength?: number;
  mask?: EMask;
  iconLeft?: ReactElement;
  iconRight?: ReactElement;
  iconRightSecondary?: ReactElement;
  id?: string;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
}

export const TextField = memo(
  forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
    {
      value,
      onChange,
      onChangeProps,
      disabled,
      type = "text",
      placeholder,
      onBlur,
      maxLength,
      mask,
      iconLeft,
      iconRight,
      iconRightSecondary,
      id,
      "aria-invalid": ariaInvalid,
      "aria-describedby": ariaDescribedby,
    },
    ref
  ) {
    const { handleValueChange } = useInputValue(value, mask);

    const handleChange = useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        const rawValue = e.target.value;
        const maskedValue = handleValueChange(rawValue);
        onChange(maskedValue);
        onChangeProps?.(e);
      },
      [handleValueChange, onChange, onChangeProps]
    );

    const getInputClasses = useMemo(
      () =>
        [
          "m3-input w-full h-[2.8rem] outline-none py-2 text-[.95rem] font-medium text-[var(--md-sys-color-on-surface)]",
          iconLeft ? "pl-10" : "pl-4",
          iconRightSecondary || iconRight ? "pr-12" : "pr-4",
        ]
          .filter(Boolean)
          .join(" "),
      [iconLeft, iconRight, iconRightSecondary]
    );

    return (
      <input
        ref={ref}
        className={getInputClasses}
        id={id}
        value={value}
        onChange={handleChange}
        disabled={disabled}
        type={type}
        max={type === "date" ? "9999-12-31" : undefined}
        placeholder={placeholder}
        onBlur={onBlur}
        maxLength={maxLength}
        aria-invalid={ariaInvalid}
        aria-describedby={ariaDescribedby}
      />
    );
  })
);
