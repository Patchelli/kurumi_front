import { Controller } from "react-hook-form";
import type { SelectCustomProps } from "./select.types";
import { useSelectState } from "./hooks/useSelectState";
import { useSelectValue } from "./hooks/useSelectValue";
import { getSelectErrorMessage } from "./utils/errorHandler";
import { SelectLabel } from "./ui/SelectLabel";
import { SelectIcon } from "./ui/SelectIcon";
import { SelectArrow } from "./ui/SelectArrow";
import { SelectField } from "./ui/SelectField";
import { SelectDropdown } from "./ui/SelectDropdown";
import { SelectError } from "./ui/SelectError";
import { memo } from "react";

const Select = ({
   control,
   name,
   label,
   errors,
   disabled,
   mandatory,
   iconLeft,
   iconRight,
   items,
   placeholder,
   onSelect,
   direction = 1,
   id,
   className,
   title,
}: SelectCustomProps) => {
   const { openList, selectContainer, handleOpenList, closeList } =
      useSelectState();
   const { handleSelectValue, getSelectedLabel } = useSelectValue(items);

   const onSelectItem = (value: any, onChange: (...event: any[]) => void) => {
      handleSelectValue(value, onChange, onSelect, closeList);
   };

   const onToggleList = () => {
      handleOpenList(disabled);
   };

   return (
      <div
         ref={selectContainer}
         id={id ?? ""}
         className={`w-full flex flex-col justify-start items-start gap-2 relative ${className}`}
      >
         <SelectLabel label={label} mandatory={mandatory} title={title} />

         <Controller
            name={name}
            control={control}
            render={({ field: { onChange, value } }) => (
               <>
                  <SelectArrow
                     isOpen={openList}
                     hasLabel={!!label}
                     onClick={onToggleList}
                  />

                  {iconLeft && (
                     <SelectIcon
                        icon={iconLeft}
                        position="left"
                        hasLabel={!!label}
                     />
                  )}

                  {iconRight && (
                     <SelectIcon
                        icon={iconRight}
                        position="right"
                        hasLabel={!!label}
                     />
                  )}

                  <SelectField
                     value={getSelectedLabel(value, placeholder)}
                     onClick={onToggleList}
                     iconLeft={!!iconLeft}
                     disabled={disabled}
                     id={id}
                  />

                  <SelectDropdown
                     items={items}
                     isOpen={openList}
                     direction={direction}
                     selectedValue={value}
                     onSelectItem={(itemValue) =>
                        onSelectItem(itemValue, onChange)
                     }
                     id={id}
                  />

                  <SelectError error={getSelectErrorMessage(name, errors)} />
               </>
            )}
         />
      </div>
   );
};

export default memo(Select);
