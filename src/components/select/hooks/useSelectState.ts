import { useState, useRef, useEffect } from "react";

export const useSelectState = () => {
   const [openList, setOpenList] = useState<boolean>(false);
   const selectContainer = useRef<any>(null);

   const handleOpenList = (disabled?: boolean) => {
      if (!disabled) {
         setOpenList(!openList);
      }
   };

   const closeList = () => {
      setOpenList(false);
   };

   const handleClickOutside = (event: any) => {
      if (
         selectContainer.current &&
         !selectContainer.current.contains(event.target)
      ) {
         setOpenList(false);
      }
   };

   useEffect(() => {
      document.addEventListener("mousedown", handleClickOutside);
      return () => {
         document.removeEventListener("mousedown", handleClickOutside);
      };
   }, []);

   return {
      openList,
      selectContainer,
      handleOpenList,
      closeList,
   };
};
