import { MdKeyboardArrowDown as ArrowDownIcon } from "react-icons/md";
import { MdKeyboardArrowUp as ArrowUpIcon } from "react-icons/md";

interface SelectArrowProps {
   isOpen: boolean;
   hasLabel?: boolean;
   onClick: () => void;
}

export const SelectArrow = ({
   isOpen,
   hasLabel,
   onClick,
}: SelectArrowProps) => {
   return (
      <div
         className={`text-2xl absolute right-2 ${
            hasLabel ? "top-[35px]" : "top-[0.8rem]"
         } rounded-[0.7em] z-10 cursor-pointer`}
         onClick={onClick}
      >
         {isOpen ? (
            <ArrowUpIcon height={"1rem"} />
         ) : (
            <ArrowDownIcon height={"1rem"} />
         )}
      </div>
   );
};
