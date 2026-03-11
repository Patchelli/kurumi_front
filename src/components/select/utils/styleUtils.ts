export const getSelectContainerClasses = (
   iconLeft?: boolean,
   disabled?: boolean
) => {
   const baseClasses =
      "w-full rounded-[8px] border h-[2.5rem] border-gray-300 relative pr-8 cursor-pointer hover:border-primary-400 focus:border-primary-400 flex items-center text-gray font-light input";
   const paddingLeft = iconLeft ? "pl-12" : "pl-4";
   const backgroundClasses = disabled ? "bg-gray-100" : "bg-white";

   return `${baseClasses} ${paddingLeft} ${backgroundClasses}`;
};

export const getDropdownClasses = (openList: boolean, direction: number) => {
   const baseClasses =
      "absolute w-full h-fit max-h-44 rounded border border-[rgba(16,24,40,0.03)] shadow-[0_4px_15px_0_rgba(0,0,0,0.1)] bg-white cursor-pointer z-[999] overflow-auto text-sm font-light";
   const visibilityClass = openList ? "block" : "hidden";
   const positionClass =
      direction === 1 ? "top-[4.25rem] left-0" : "bottom-[70%] left-0";

   return `${baseClasses} ${visibilityClass} ${positionClass}`;
};
