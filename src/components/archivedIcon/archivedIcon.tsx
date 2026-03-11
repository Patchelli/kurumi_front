import { cn } from "@src/utils/mergeStyles";
import { BiArchive } from "react-icons/bi";

type TArchivedIconProps = {
   onClose?: () => void;
} & React.HTMLAttributes<SVGSVGElement>;

export const ArchivedIcon = ({ onClose, ...props }: TArchivedIconProps) => {
   return (
      <div>
         <BiArchive
            title="Arquivado"
            className={cn(
               "text-[2rem] text-primary-500 cursor-pointer hover:bg-primary-700 hover:text-neutral-0 rounded-full p-[6px] transition-all duration-300",
               props.className
            )}
            {...props}
         />
      </div>
   );
};
