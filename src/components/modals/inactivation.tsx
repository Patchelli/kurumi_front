import React from "react";
import Button from "../button/button";
import { useCloseOnEscape } from "@hooks/useCloseOnEscape";

interface InactivationModalProps {
   itemId: string;
   onConfirm: (itemId: string) => void;
   onClose: () => void;
}

const InactivationModal: React.FC<InactivationModalProps> = ({
   itemId,
   onConfirm,
   onClose,
}) => {
   useCloseOnEscape(onClose);

   return (
      <div className="fixed inset-0 z-[99] flex items-center justify-center bg-black/30 px-4">
         <div className="bg-white rounded-lg shadow-xl w-full max-w-[400px] p-4 sm:p-6 flex flex-col gap-4">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-300 pb-4">
               <h2 className="text-lg font-medium text-red-800 flex-1">
                  Confirmar inativação?
               </h2>
               <button
                  onClick={onClose}
                  className="w-6 h-6 flex items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
                  aria-label="Fechar modal"
               >
                  <svg
                     width="12"
                     height="12"
                     viewBox="0 0 12 12"
                     fill="none"
                     xmlns="http://www.w3.org/2000/svg"
                  >
                     <path
                        d="M9 3L3 9M3 3L9 9"
                        stroke="#A3A3A3"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                     />
                  </svg>
               </button>
            </div>

            {/* Content */}
            <div className="flex flex-col gap-4">
               <p className="text-sm text-gray-800">
                  Você realmente deseja inativar?
               </p>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-4 border-t border-gray-300 pt-4">
               <Button
                  onClick={onClose}
                  description="Cancelar"
                  style="primary-outline"
               />
               <Button
                  onClick={() => onConfirm(itemId)}
                  description="Confirmar"
                  style="primary"
               />
            </div>
         </div>
      </div>
   );
};

export default InactivationModal;
