import { useState } from "react";
import { useMask } from "../../../extensions/mask";
import type { EMask } from "@enums/EMask";

export const useInputValue = (initialValue: string, mask?: EMask) => {
   const [inputValue, setInputValue] = useState(initialValue || "");

   const handleValueChange = (value: string) => {
      const maskedValue = mask ? useMask(value, mask, inputValue) : value;
      setInputValue(maskedValue);
      return maskedValue;
   };

   return {
      inputValue,
      setInputValue,
      handleValueChange,
   };
};
