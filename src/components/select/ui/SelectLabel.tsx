import { HiOutlineQuestionMarkCircle } from "react-icons/hi2";

interface SelectLabelProps {
   label?: string;
   mandatory?: boolean;
   title?: string;
}

export const SelectLabel = ({ label, mandatory, title }: SelectLabelProps) => {
   if (!label) return null;

   return (
      <div className="flex items-center gap-1">
         <label className="font-normal text-sm h-4">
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
};
