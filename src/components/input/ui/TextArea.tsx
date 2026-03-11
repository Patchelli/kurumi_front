import type { ReactElement } from "react";
import { useInputValue } from "../hooks/useInputValue";
import type { EMask } from "@enums/EMask";
import { memo, useCallback, useMemo } from "react";

interface TextAreaProps {
   value: string;
   onChange: (value: string) => void;
   onChangeProps?: (value: string) => void;
   disabled?: boolean;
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

export const TextArea = memo(
   ({
      value,
      onChange,
      onChangeProps,
      disabled,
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
   }: TextAreaProps) => {
      const { handleValueChange } = useInputValue(mask);

      const handleChange = useCallback(
         (e: React.ChangeEvent<HTMLTextAreaElement>) => {
            const text = handleValueChange(e.target.value);
            onChange(text);
            onChangeProps?.(text);
         },
         [handleValueChange, onChange, onChangeProps]
      );

      const getTextAreaClasses = useMemo(
         () =>
            [
               "m3-input w-full outline-none py-2 min-h-[108px] resize-y text-[.95rem] font-medium text-[var(--md-sys-color-on-surface)]",
               iconLeft ? "pl-10" : "pl-4",
               iconRightSecondary || iconRight ? "pr-12" : "pr-4",
            ]
               .filter(Boolean)
               .join(" "),
         [iconLeft, iconRight, iconRightSecondary]
      );

      return (
         <textarea
            className={getTextAreaClasses}
            id={id}
            value={value}
            onChange={handleChange}
            disabled={disabled}
            placeholder={placeholder}
            onBlur={onBlur}
            maxLength={maxLength}
            rows={4}
            aria-invalid={ariaInvalid}
            aria-describedby={ariaDescribedby}
         />
      );
   }
);
