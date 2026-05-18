import React, { useState } from "react";
import { X } from "lucide-react";
import Button from "../button/button";
import { useCloseOnEscape } from "@hooks/useCloseOnEscape";

interface ModalButton {
   description: string;
   onClick: () => void;
   style?:
      | "primary"
      | "primary-outline"
      | "secondary"
      | "secondary-outline"
      | "tertiary"
      | "tertiary-outline";
   type?: "button" | "submit" | "reset";
   maxWidth?: string | number;
   maxHeight?: string | number;
   id?: string;
   disabled?: boolean;
   icon?: React.ReactNode;
}

interface ModalProps {
   isOpen: boolean;
   onClose: () => void;
   title: string;
   description: React.ReactNode;
   buttons: ModalButton[];
}

const Modal: React.FC<ModalProps> = ({
   isOpen,
   onClose,
   title,
   description,
   buttons,
}) => {
   const [isLoading, setIsLoading] = useState(false);

   useCloseOnEscape(onClose, isOpen);

   if (!isOpen) return null;

   const handleClickButton = async (fn: () => void) => {
      setIsLoading(true);
      const result: unknown = fn();

      if (result instanceof Promise) {
         await result.finally(() => {
            setIsLoading(false);
         });
      } else {
         setIsLoading(false);
      }
   };

   return (
      <div className="fixed inset-0 z-50 flex items-center justify-center">
         <div className="absolute inset-0 bg-black/40" />

         <div className="relative z-10 w-full max-w-md rounded-xl bg-white p-4 shadow-lg">
            <div className="flex items-center my-4 ml-2 justify-between">
               <h2 className="text-lg font-semibold text-red-700">{title}</h2>
               <button
                  onClick={onClose}
                  className="rounded-full p-1 text-gray-500 hover:bg-gray-100"
               >
                  <X size={18} />
               </button>
            </div>

            <hr className="my-3 text-gray-300 ml-2" />

            <div className="text-sm ml-2 pt-4 pb-4 text-gray-700">
               {description}
            </div>

            <hr className="my-3 text-gray-300 ml-2" />

            <div className="flex justify-end gap-2 flex-wrap">
               {buttons.map((btn, idx) => (
                  <Button
                     key={idx}
                     onClick={() => handleClickButton(btn.onClick)}
                     description={btn.description}
                     style={btn.style}
                     id={btn.id}
                     disabled={btn.disabled || isLoading}
                  />
               ))}
            </div>
         </div>
      </div>
   );
};

export default Modal;
