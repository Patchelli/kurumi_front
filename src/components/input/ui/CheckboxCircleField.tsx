import { memo, useCallback } from "react";
import { InputLabel } from "./InputLabel";

interface CheckboxCircleFieldProps {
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

export const CheckboxCircleField = memo(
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
   }: CheckboxCircleFieldProps) => {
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
               className="peer appearance-none w-4 h-4 border border-gray-400 rounded-full focus:outline-none checked:border-purple-500"
               checked={value}
               onChange={handleChange}
               disabled={disabled}
               id={id}
               onBlur={onBlur}
               aria-invalid={ariaInvalid}
               aria-describedby={ariaDescribedby}
            />
            <div className="absolute w-2 h-2 bg-purple-500 rounded-full peer-checked:block hidden pointer-events-none" />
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
