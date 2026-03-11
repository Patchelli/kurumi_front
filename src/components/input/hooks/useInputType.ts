import { useState, useEffect } from "react";

export const useInputType = (initialType?: string) => {
   const [inputType, setInputType] = useState<string>("");

   const togglePasswordVisibility = () => {
      setInputType((prev) => (prev === "password" ? "text" : "password"));
   };

   useEffect(() => {
      setInputType(initialType ?? "text");
   }, [initialType]);

   return {
      inputType,
      setInputType,
      togglePasswordVisibility,
   };
};
