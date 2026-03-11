import { memo, useCallback } from "react";
import { InputLabel } from "./InputLabel";

interface CheckboxFieldProps {
   value: boolean;
   onChange: (checked: boolean) => void;
   onChangeProps?: (checked: boolean) => void;
   disabled?: boolean;
   onBlur?: (event: any) => void;
   id?: string;
   label?: string;
   mandatory?: boolean;
   "aria-invalid"?: boolean;
   "aria-describedby"?: string;
}

export const CheckboxField = memo(
   ({
      value,
      onChange,
      onChangeProps,
      disabled,
      onBlur,
      id,
      label,
      mandatory,
      "aria-invalid": ariaInvalid,
      "aria-describedby": ariaDescribedby,
   }: CheckboxFieldProps) => {
      const handleChange = useCallback(
         (e: React.ChangeEvent<HTMLInputElement>) => {
            const checked = e.target.checked;
            onChange(checked);
            onChangeProps?.(checked);
         },
         [onChange, onChangeProps]
      );

      return (
         <div className="flex items-center">
            <input
               type="checkbox"
               className="w-4 h-4 accent-[#7E2D86]"
               checked={value}
               onChange={handleChange}
               disabled={disabled}
               id={id}
               onBlur={onBlur}
               aria-invalid={ariaInvalid}
               aria-describedby={ariaDescribedby}
            />
            {label && (
               <InputLabel
                  label={label}
                  mandatory={mandatory}
                  htmlFor={id}
                  className="text-sm ml-2 font-normal"
               />
            )}
         </div>
      );
   }
);
