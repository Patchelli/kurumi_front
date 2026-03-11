import { memo } from "react";
import { HiOutlineQuestionMarkCircle } from "react-icons/hi2";

interface InputLabelProps {
   label?: string;
   mandatory?: boolean;
   htmlFor?: string;
   className?: string;
   title?: string;
}

export const InputLabel = memo(
   ({
      label,
      mandatory,
      htmlFor,
      className = "font-normal text-sm h-4",
      title,
   }: InputLabelProps) => {
      if (!label) return null;

      return (
         <div className="flex items-center gap-1">
            <label className={className} htmlFor={htmlFor}>
               {label}
               <strong className="text-red-500">{mandatory ? "*" : ""}</strong>
            </label>
            {title && (
               <HiOutlineQuestionMarkCircle
                  className="w-4 h-4 mt-1"
                  title={title}
               />
            )}
         </div>
      );
   }
);
