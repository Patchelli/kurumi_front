import { cn } from "@src/utils/mergeStyles";
import { GrDuplicate } from "react-icons/gr";

type TDuplicateIconProps = {
   onClose?: () => void;
} & React.HTMLAttributes<SVGSVGElement>;

export const DuplicateIcon = ({ onClose, ...props }: TDuplicateIconProps) => {
   return (
      <div>
         <GrDuplicate
            title="Duplicar"
            className={cn(
               "text-[2rem] text-primary-500 cursor-pointer hover:bg-primary-700 hover:text-neutral-0 rounded-full p-[6px] transition-all duration-300",
               props.className
            )}
            {...props}
         />
      </div>
   );
};
