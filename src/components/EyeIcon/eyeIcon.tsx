import { cn } from "@src/utils/mergeStyles";
import { FiEye } from "react-icons/fi";

type TEyeIconProps = {
   onClose?: () => void;
} & React.HTMLAttributes<SVGSVGElement>;

export const EyeIcon = ({ onClose, ...props }: TEyeIconProps) => {
   return (
      <div>
         <FiEye
            title="Visualizar"
            className={cn(
               "text-[2rem] text-primary-500 cursor-pointer hover:bg-primary-700 hover:text-neutral-0 rounded-full p-[6px] transition-all duration-300",
               props.className
            )}
            {...props}
         />
      </div>
   );
};
