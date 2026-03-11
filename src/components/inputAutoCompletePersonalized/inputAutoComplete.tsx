import { Controller } from "react-hook-form";
import { ReactElement, useEffect, useRef, useState } from "react";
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

const InputAutoCompletePersonalized = ({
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
   const refContainer = useRef<any>(null);
   const [openList, setOpenList] = useState<boolean>(false);
   const [inputType, setInputType] = useState<string>("text");
   const [inputText, setInputText] = useState<string>("");
   const [selectedItems, setSelectedItems] = useState<ItemsType[]>([]);
   const onChangeRef = useRef<(value: any) => void>(() => {});

   const handleErrorName = () => {
      const [object, property] = name.split(".");
      if (property) return errors[object]?.[property];
      return errors[object];
   };

   const highlightMatch = (text: string, query: string) => {
      if (!query) return text;

      const lowerText = text.toLowerCase();
      const lowerQuery = query.toLowerCase();
      const matchIndex = lowerText.indexOf(lowerQuery);

      if (matchIndex === -1) return text;

      const before = text.substring(0, matchIndex);
      const match = text.substring(matchIndex, matchIndex + query.length);
      const after = text.substring(matchIndex + query.length);

      return (
         <>
            {before}
            <span className="bg-pink-200">{match}</span>
            {after}
         </>
      );
   };

   const handleOpenList = () => {
      if (!disabled) setOpenList(!openList);
   };

   const handleSelectValue = (value: any, onChange: (value: any) => void) => {
      const item = items.find((i) => i.value === value);
      if (!item) return;

      const alreadySelected = selectedItems.find(
         (i) => i.entityId === item.entityId && i.type === item.type
      );
      if (alreadySelected) return;

      const updatedList = [...selectedItems, item];
      setSelectedItems(updatedList);
      setInputText("");
      setOpenList(false);

      onChange(updatedList); // salva os objetos completos
   };

   const handleOnChange = (value: string, onChange: (event: any) => void) => {
      setInputText(value);
      onChangeProps(value);
   };

   const renderArrowIcon = (): ReactElement => (
      <div
         className={`text-2xl absolute right-2 ${
            !!label ? "top-[1rem]" : "top-[1.8rem]"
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

   useEffect(() => {
      setInputType(type);
   }, [type]);

   const handleClickOutside = () => {
      setOpenList(false);
   };

   useClickOutside(handleClickOutside, refContainer);

   return (
      <div
         className="w-full flex flex-col justify-start items-start gap-2"
         ref={refContainer}
      >
         {!!label && (
            <label className="font-[400] text-sm h-4 text-[#404040]">
               {label}
               <strong className="text-red-500">{mandatory ? "*" : ""}</strong>
            </label>
         )}

         {/* WRAPPER DO INPUT + DROPDOWN */}
         <div className="w-full relative">
            <Controller
               name={name}
               control={control}
               render={({ field: { onChange, value } }) => {
                  // Armazena o onChange para usar fora do Controller
                  useEffect(() => {
                     onChangeRef.current = onChange;
                  }, [onChange]);
                  useEffect(() => {
                     if (
                        Array.isArray(value) &&
                        value.length > 0 &&
                        selectedItems.length === 0 &&
                        Array.isArray(items)
                     ) {
                        const mapped = value.map((val) => {
                           const id =
                              typeof val === "object" ? val.entityId : val;
                           const type =
                              typeof val === "object" ? val.type : undefined;

                           // Procura o item original em `items`
                           return (
                              items.find(
                                 (i) => i.entityId === id && i.type === type
                              ) || val
                           );
                        });

                        setSelectedItems(mapped); // agora são os mesmos objetos da lista
                     }
                  }, [value, selectedItems.length, items]);

                  return (
                     <>
                        {/* Ícone de busca */}
                        <div
                           id={`${id}-icon`}
                           className={`h-fit text-2xl absolute left-3 ${
                              !!label ? "top-[0.6rem]" : "top-[1.8rem]"
                           } rounded-[0.7em] z-10 cursor-pointer`}
                           onClick={() => !disabled && setOpenList(true)}
                        >
                           <CiSearch className="text-gray-400 size-6" />
                        </div>

                        {renderArrowIcon()}

                        {/* Campo de input */}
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

                        {/* Lista de sugestões flutuante */}
                        {!!items && (
                           <div
                              className={`absolute w-full h-fit max-h-44 rounded border border-[rgba(16,24,40,0.03)] shadow-[0_4px_15px_0_rgba(0,0,0,0.1)] bg-white cursor-pointer z-[999] overflow-auto text-sm font-light
                      ${openList && inputText.length >= 3 ? "block" : "hidden"}
                      ${
                         direction === 1
                            ? "top-full left-0"
                            : "bottom-[70%] left-0"
                      }`}
                              id={`${id}-list`}
                           >
                              {items.map((item, index) => {
                                 const baseStyle =
                                    "px-4 h-10 w-full flex items-center justify-between hover:bg-gray-100 odd:bg-gray-eleventh";
                                 const textStyle =
                                    item.type === "Category"
                                       ? "text-[#7E2D86] font-bold ml-1"
                                       : item.type === "Characteristic"
                                         ? "text-[#7E2D86] font-medium ml-4"
                                         : "text-[#262626] text-sm ml-6";

                                 return (
                                    <div
                                       key={index}
                                       onClick={() => {
                                          handleSelectValue(
                                             item.value,
                                             onChange
                                          );
                                          onSelect && onSelect();
                                       }}
                                       className={baseStyle}
                                    >
                                       <p className={`m-0 w-full ${textStyle}`}>
                                          {highlightMatch(
                                             item.label,
                                             inputText
                                          )}
                                       </p>
                                       {selectedItems.some(
                                          (val: ItemsType) =>
                                             val.entityId === item.entityId &&
                                             val.type === item.type
                                       ) && (
                                          <CheckIcon
                                             height={"1.5rem"}
                                             width="2rem"
                                          />
                                       )}
                                    </div>
                                 );
                              })}
                           </div>
                        )}
                     </>
                  );
               }}
            />
         </div>

         {/* TAGS ABAIXO DO INPUT */}
         {selectedItems.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2 z-0">
               {selectedItems.map((item) => (
                  <div
                     key={item.value}
                     className="bg-[#910863] hover:bg-primary-400 text-sm text-[#ffffff] px-3 py-2 rounded-2xl flex items-center gap-2"
                  >
                     <span>
                        {item.type === "Category" && "Categoria: "}
                        {item.type === "Characteristic" && "Característica: "}
                        {item.type === "Option" && "Opção: "}
                        {item.label}
                     </span>
                     <button
                        type="button"
                        onClick={() => {
                           const updated = selectedItems.filter(
                              (i) =>
                                 i.value !== item.value ||
                                 i.type !== item.type ||
                                 i.entityId !== item.entityId
                           );
                           setSelectedItems(updated);
                           onChangeRef.current(updated);
                        }}
                        className="text-[#ffffff] hover:text-[#4a1650] font-bold"
                     >
                        ×
                     </button>
                  </div>
               ))}
            </div>
         )}
      </div>
   );
};

export default InputAutoCompletePersonalized;
