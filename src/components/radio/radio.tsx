import React from "react";
import { Controller, FieldPath, FieldValues } from "react-hook-form";
import { IRadioGroupProps } from "./radio.types";
import { HiOutlineQuestionMarkCircle } from "react-icons/hi2";

export function RadioGroup<
   TFieldValues extends FieldValues = FieldValues,
   TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
   label,
   title,
   name,
   control,
   options,
   required = false,
   error,
   disabled = false,
   className = "",
   radioClassName = "",
   labelClassName = "",
   optionClassName = "",
   containerClassName = "",
   onChange: onChangeProps,
}: IRadioGroupProps<TFieldValues, TName>) {
   return (
      <div className={` ${className} ${containerClassName}`}>
         <div className={`flex flex-col gap-2 `}>
            <label
               className={`text-sm flex items-center gap-1 font-normal text-[#4A4A4A] ${labelClassName}`}
            >
               <p>
                  {label}{" "}
                  {required && <span className="text-red-500">*</span>}{" "}
               </p>
               {title && (
                  <HiOutlineQuestionMarkCircle
                     className="w-4 h-4 mt-1"
                     title={title}
                  />
               )}
            </label>
            <Controller
               name={name}
               control={control}
               render={({ field: { onChange, value } }) => (
                  <div className="flex gap-4">
                     {options.map((option) => (
                        <div
                           key={option.id}
                           className={`flex items-center ${optionClassName}`}
                        >
                           <input
                              type="radio"
                              id={`${name}-${option.id}`}
                              name={name}
                              value={String(option.value)}
                              checked={value === option.value}
                              onChange={() => {
                                 onChange(option.value);
                                 onChangeProps?.(option.value);
                              }}
                              disabled={disabled}
                              className={`w-5 h-5 accent-[#840C0C] border-[#CCCCCC] ${radioClassName}`}
                           />
                           <label
                              htmlFor={`${name}-${option.id}`}
                              className="ml-2 text-sm text-[#4A4A4A]"
                           >
                              {option.label}
                           </label>
                        </div>
                     ))}
                  </div>
               )}
            />
            {error && <p className="text-red-500 text-sm">{error}</p>}
         </div>
      </div>
   );
}
