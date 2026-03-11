import { cn } from "@src/utils/mergeStyles";
import { BiEdit } from "react-icons/bi";

type TEditIconProps = {
   onClose?: () => void;
} & React.HTMLAttributes<SVGSVGElement>;

export const EditIcon = ({ onClose, ...props }: TEditIconProps) => {
   return (
      <div>
         <BiEdit
            title="Editar"
            className={cn(
               "text-[2rem] text-primary-500 cursor-pointer hover:bg-primary-700 hover:text-neutral-0 rounded-full p-[6px] transition-all duration-300",
               props.className
            )}
            {...props}
         />
      </div>
   );
};
