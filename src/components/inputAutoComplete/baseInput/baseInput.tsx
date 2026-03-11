

import { useEffect } from "react";
import type { InputTypes } from "./baseInput.types";

const BaseInput = ({
  disabled,
  placeholder,
  type,
  maxLength,
  iconRight,
  height,
  items,
  handleOnChange,
  setInputText,
  setOpenList,
  hookValue,
  onChange,
  inputText,
  id,
}: InputTypes) => {
  const handleUpdateValue = () => {
    const item = items.find((item) => item.value === hookValue);
    setInputText(item?.label ?? "");
  };

  useEffect(() => {
    handleUpdateValue();
  }, [hookValue]);

  return (
    <input
      className={`w-full h-[2.50rem] rounded-[8px] border border-gray-300 outline-none py-2 px-10 text-neutral-800 text-[.95rem] font-[300]
        ${!disabled && "hover:border-primary-300 focus:border-primary-300 bg-white"}
        ${disabled && "bg-gray-lightest"}`}
      value={inputText}
      id={id}
      onChange={(e) => handleOnChange(e.target.value, onChange)}
      disabled={disabled}
      type={type}
      placeholder={placeholder}
      onFocus={() => setOpenList(true)}
      maxLength={maxLength}
    />
  );
};

export default BaseInput;
