import { Controller } from "react-hook-form";
import { ReactElement, RefObject, useEffect, useRef, useState } from "react";
import {
   EDirection,
   type InputTypes,
   type ItemsType,
} from "./inputAutoComplete.types";
import useClickOutside from "../../hooks/useClickOutside";
import Input from "./baseInput/baseInput";
import { MdKeyboardArrowUp as ArrowUpIcon } from "react-icons/md";
import { MdKeyboardArrowDown as ArrowDownIcon } from "react-icons/md";
import { IoCheckmark as CheckIcon } from "react-icons/io5";

import { CiSearch } from "react-icons/ci";

const InputAutoComplete = ({
   control,
   name,
   label,
   errors,
   disabled,
   placeholder,
   type = "text",
   maxLength = 200,
   mandatory,
   iconRight,
   height,
   items,
   onChangeProps,
   direction = EDirection.BOTTOM,
   id,
   onSelect,
}: InputTypes) => {
   const refContainer = useRef<HTMLDivElement | null>(null);
   const [openList, setOpenList] = useState<boolean>(false);
   const [inputType, setInputType] = useState<string>("text");
   const [inputText, setInputText] = useState<string>("");
   const [currenItemSelected, setCurrentValue] = useState<ItemsType>(
      {} as ItemsType
   );

   const handleErrorName = () => {
      const [object, property] = name.split(".");
      if (property) return errors[object]?.[property];
      return errors[object];
   };

   const handleOpenList = () => {
      if (!disabled) setOpenList(!openList);
   };

   const handleSelectValue = (value: any, onChange: (event: any) => void) => {
      const fieldName = items.find((item) => item.value === value)?.label ?? "";
      setInputText(fieldName);
      onChange(value);

      setCurrentValue({
         value: value,
         label: fieldName,
      });
      handleOpenList();
   };

   const handleClickOutside = () => {
      setOpenList(false);
   };

   const handleOnChange = (value: string, onChange: (event: any) => void) => {
      setInputText(value);
      onChangeProps(value);
   };

   const renderArrowIcon = (): ReactElement => {
      return (
         <div
            className={`text-2xl absolute right-2 ${
               !!label ? "top-[2.2rem]" : "top-[1.8rem]"
            } rounded-[0.7em] z-10 cursor-pointer`}
            onClick={handleOpenList}
         >
            {openList ? (
               <ArrowUpIcon height={"1rem"} />
            ) : (
               <ArrowDownIcon height={"1rem"} />
            )}
         </div>
      );
   };

   useEffect(() => {
      setInputType(type);
   }, [type]);

   useClickOutside(handleClickOutside, refContainer as RefObject<HTMLElement>);

   return (
      <div
         className="w-full flex flex-col justify-start items-start gap-2 relative"
         ref={refContainer}
      >
         {!!label && (
            <label className="font-[400] text-sm h-4 text-[#404040]">
               {label}
               <strong className="text-red-500">{mandatory ? "*" : ""}</strong>
            </label>
         )}
         <Controller
            name={name}
            control={control}
            render={({ field: { onChange, value } }) => {
               useEffect(() => {
                  const selected = items.find(
                     (item) => item.value === currenItemSelected?.value
                  );
                  if (
                     !selected &&
                     items &&
                     items.length > 0 &&
                     typeof value !== "undefined"
                  ) {
                     const match = items.find((item) => item.value === value);
                     if (match) {
                        setInputText(match.label);
                        setCurrentValue(match);
                     }
                  }
               }, [items, value]);
               return (
                  <>
                     <div
                        id={`${id}-icon`}
                        className={`h-fit text-2xl absolute left-3 ${
                           !!label ? "top-[2.2rem]" : "top-[1.8rem]"
                        } rounded-[0.7em] z-10 cursor-pointer`}
                        onClick={() => !disabled && setOpenList(true)}
                     >
                        <CiSearch className="text-gray-400 size-6" />
                     </div>
                     {renderArrowIcon()}

                     <Input
                        height={height}
                        handleOnChange={handleOnChange}
                        items={items}
                        id={id}
                        setOpenList={setOpenList}
                        iconRight={iconRight}
                        setInputText={setInputText}
                        inputText={inputText}
                        onChange={(e) =>
                           handleOnChange(e.target.value, onChange)
                        }
                        // onKeyDown={(e) => {
                        //   if (e.key === "Backspace") {
                        //     onChangeProps(inputText);
                        //   }
                        // }}
                        disabled={disabled}
                        type={inputType}
                        hookValue={value}
                        placeholder={placeholder}
                        maxLength={maxLength}
                     />
                     {handleErrorName() && (
                        <span
                           className="w-full p-0 text-red-500 text-sm"
                           id={`${id}-error`}
                        >
                           {handleErrorName().message}
                        </span>
                     )}

                     {!!items && (
                        <div
                           className={`absolute w-full h-fit max-h-44 rounded border border-[rgba(16,24,40,0.03)] shadow-[0_4px_15px_0_rgba(0,0,0,0.1)] bg-white cursor-pointer
                     ${openList && inputText.length >= 3 ? "block" : "hidden"}
                        z-[999] overflow-auto text-sm font-light
                  ${
                     direction === 1 ? "top-full left-0" : "bottom-[70%] left-0"
                  }`}
                           id={`${id}-list`}
                        >
                           {items.map((item, index) => (
                              <div
                                 key={index}
                                 onClick={() => {
                                    handleSelectValue(item.value, onChange);
                                    onSelect && onSelect();
                                 }}
                                 className="px-4 h-10 w-full flex items-center justify-between hover:bg-gray-eleventh odd:bg-gray-eleventh"
                              >
                                 <p className="m-0 w-fit">{item.label}</p>
                                 {value === item.value && (
                                    <p>
                                       {currenItemSelected.label && (
                                          <CheckIcon height={"1.5rem"} />
                                       )}
                                    </p>
                                 )}
                              </div>
                           ))}
                        </div>
                     )}
                  </>
               );
            }}
         />
      </div>
   );
};

export default InputAutoComplete;
