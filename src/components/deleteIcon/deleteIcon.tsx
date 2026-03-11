import { cn } from "@src/utils/mergeStyles";
import { AiOutlineDelete } from "react-icons/ai";

type TDeleteIconProps = {
   onClose?: () => void;
} & React.HTMLAttributes<SVGSVGElement>;

export const DeleteIcon = ({ onClose, ...props }: TDeleteIconProps) => {
   return (
      <div>
         <AiOutlineDelete
            title="Excluir"
            className={cn(
               "text-[2rem] text-primary-500 cursor-pointer hover:bg-primary-700 hover:text-neutral-0 rounded-full p-[6px] transition-all duration-300",
               props.className
            )}
            {...props}
         />
      </div>
   );
};
