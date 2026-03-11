import { Controller } from "react-hook-form";
import type { SelectCustomProps } from "./multiSelect.types";
import { type ReactElement, useEffect, useRef, useState } from "react";
import { MdKeyboardArrowDown as ArrowDownIcon } from "react-icons/md";
import { MdKeyboardArrowUp as ArrowUpIcon } from "react-icons/md";
import Check from "../check/check";

const MultiSelect = ({
   control,
   name,
   label,
   errors,
   disabled,
   mandatory,
   iconLeft,
   items,
   placeholderFixed,
   placeholder,
   id,
}: SelectCustomProps) => {
   const selectContainer = useRef<any>(null);
   const [openList, setOpenList] = useState<boolean>(false);

   const handleErrorName = () => {
      const fieldName = name;
      const [object, property] = fieldName.split(".");
      if (!!property) return errors[object]?.[property];
      return errors[object];
   };

   const handleOpenList = () => {
      if (!disabled) setOpenList(!openList);
   };

   const handleSelectValue = (
      value: any,
      onChange: (...event: any[]) => void,
      currentValue: any[]
   ) => {
      const indexValue = currentValue?.some((x) => x === value);
      const formatedValue: any[] =
         currentValue?.filter((x) => x !== value) || [];
      if (!indexValue) formatedValue.push(value);

      onChange(formatedValue);
   };

   const handleClickOutside = (event: any) => {
      if (
         selectContainer.current &&
         !selectContainer.current.contains(event.target)
      ) {
         setOpenList(false);
      }
   };

   const renderArrowIcon = (): ReactElement => {
      return (
         <div
            className={`text-2xl absolute right-2 ${
               !!label ? "top-1/2" : "top-[0.85rem]"
            } rounded-[0.7em] cursor-pointer z-10`}
            onClick={handleOpenList}
         >
            {openList ? (
               <ArrowUpIcon height={"1.5rem"} />
            ) : (
               <ArrowDownIcon height={"1.5rem"} />
            )}
         </div>
      );
   };

   const renderBaseValue = (value: any[]) => {
      const selected: any[] = [];
      value?.map((v, index) => {
         const item = items?.find((x) => x.value === v);
         if (!!item) {
            if (value.length == index + 1) selected.push(item.label);
            else selected.push(`${item.label}, `);
         }
      });
      return selected.length ? selected : (placeholder ?? "Selecione");
   };

   const renderChecked = (
      currentValue: any[],
      value: any,
      change: (...event: any[]) => void
   ) => {
      const check = currentValue?.some((x) => x === value);
      return (
         <span
            style={{
               pointerEvents: "none",
               display: "flex",
               alignItems: "center",
            }}
         >
            <Check
               value={check}
               change={() => handleSelectValue(value, change, currentValue)}
            />
         </span>
      );
   };

   useEffect(() => {
      document.addEventListener("mousedown", handleClickOutside);
      return () => {
         document.removeEventListener("mousedown", handleClickOutside);
      };
   }, []);

   return (
      <div
         ref={selectContainer}
         id={id ?? ""}
         className="w-full flex flex-col justify-start items-start gap-2 relative"
      >
         {!!label && (
            <label className="font-normal text-sm h-4">
               {label}
               <strong className="text-red-500">{mandatory ? "*" : ""}</strong>
            </label>
         )}
         <Controller
            name={name}
            control={control}
            render={({ field: { onChange, value } }) => (
               <>
                  <div className="relative w-full">
                     {!!iconLeft && (
                        <div
                           className="text-2xl absolute left-4 top-1/2 -translate-y-1/2 rounded-[0.7em] cursor-pointer z-10"
                           onClick={handleOpenList}
                        >
                           {iconLeft}
                        </div>
                     )}
                     <div
                        className="text-2xl absolute right-2 top-1/2 -translate-y-1/2 rounded-[0.7em] cursor-pointer z-10"
                        onClick={handleOpenList}
                     >
                        {openList ? (
                           <ArrowUpIcon height={"1.5rem"} />
                        ) : (
                           <ArrowDownIcon height={"1.5rem"} />
                        )}
                     </div>

                     <div
                        className={`text-base w-full h-[2.25rem] rounded border ${
                           openList ? "border-gray-400" : "border-neutral-200"
                        } py-2 px-8 ${!!iconLeft ? "pl-12" : "pl-4"} 
          ${
             disabled ? "bg-gray-100" : "bg-white"
          } cursor-pointer flex items-center text-gray text-[0.95rem] font-light overflow-hidden truncate`}
                        onClick={handleOpenList}
                        id={`${id}-base`}
                     >
                        <p>{placeholderFixed ?? renderBaseValue(value)}</p>
                     </div>
                  </div>
                  {handleErrorName() && (
                     <span className="w-full p-0 text-red-500 text-sm">
                        {handleErrorName()?.message}
                     </span>
                  )}

                  {!!items && (
                     <div
                        className={`absolute top-[110%] w-full h-fit max-h-44 rounded border border-[rgba(255,255,255,0.03)] shadow-[0_4px_15px_0_rgba(0,0,0,0.1)] bg-white cursor-pointer ${
                           openList ? "block" : "hidden"
                        } z-[99] overflow-auto text-[0.9rem] font-light`}
                        id={`${id}-list`}
                     >
                        {items.map((item, index) => (
                           <div
                              key={index}
                              onClick={() =>
                                 handleSelectValue(item.value, onChange, value)
                              }
                              className="px-4 h-10 w-full flex items-center gap-2 hover:bg-gray-100"
                           >
                              {renderChecked(value, item.value, onChange)}

                              <p className="m-0 overflow-hidden truncate max-w-[83%]">
                                 {item.label}
                              </p>
                           </div>
                        ))}
                     </div>
                  )}
               </>
            )}
         />
      </div>
   );
};

export default MultiSelect;
