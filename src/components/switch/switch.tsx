import type { ErrorType } from "./switch.types";
import { Controller } from "react-hook-form";

const Switch = ({
   control,
   errors,
   name,
   disabled,
   change,
   value,
   label,
   mandatory,
   id,
}: ErrorType) => {
   const renderInput = (value: any, onChange: (...event: any) => void) => {
      return (
         <label
            className="relative inline-block w-[40px] h-[20px]"
            id={id ?? ""}
         >
            <input
               type="checkbox"
               className="opacity-0 w-0 h-0"
               checked={value}
               onChange={() => onChange(!value)}
               disabled={disabled}
            />

            <span
               className={`absolute cursor-pointer top-0 left-0 right-0 bottom-0 transition border 
    rounded-[34px]
${value ? "bg-primary-700 border-primary-700 is-checked" : "bg-neutral-300 border-neutral-200"}
    ${!disabled && "hover:border-red"} 
    before:absolute before:content-[''] before:rounded-full before:h-[0.8rem] before:w-[0.8rem] before:left-[1px] before:bottom-[2.5px] before:bg-[#FFFFFF] before:transition 
    ${value && "before:translate-x-[24px]"}`}
            />
         </label>
      );
   };

   return (
      <div id={id ?? ""}>
         {!!label && (
            <span className="text-[1.1rem] font-normal h-[1.2rem]">
               {label}
               <strong className="text-red">{mandatory ? "*" : ""}</strong>
            </span>
         )}
         {!!control && !!name && (
            <Controller
               name={name}
               control={control}
               render={({ field: { onChange, value } }) => (
                  <>
                     {renderInput(value, onChange)}
                     {errors[name] && (
                        <span className="w-full p-0 text-red text-sm">
                           {errors[name]?.message}
                        </span>
                     )}
                  </>
               )}
            />
         )}

         {change && renderInput(value, change)}
      </div>
   );
};

export default Switch;
