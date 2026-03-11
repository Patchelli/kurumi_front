import { IoCheckmark as CheckIcon } from "react-icons/io5";

import { getDropdownClasses } from "../utils/styleUtils";

type ItemsType = {
   value: any;
   label: string;
};

interface SelectDropdownProps {
   items?: ItemsType[];
   isOpen: boolean;
   direction: number;
   selectedValue: any;
   onSelectItem: (value: any) => void;
   id?: string;
}

export const SelectDropdown = ({
   items,
   isOpen,
   direction,
   selectedValue,
   onSelectItem,
   id,
}: SelectDropdownProps) => {
   if (!items) return null;

   return (
      <div className={getDropdownClasses(isOpen, direction)} id={`${id}-list`}>
         {items.map((item, index) => (
            <div
               key={index}
               onClick={() => onSelectItem(item.value)}
               className="px-4 h-10 w-full flex items-center justify-between hover:bg-gray-100"
            >
               <p className="m-0 w-fit">{item.label}</p>
               {selectedValue === item.value && (
                  <p>
                     <CheckIcon className="text-primary-700 h-5 w-5" />
                  </p>
               )}
            </div>
         ))}
      </div>
   );
};
