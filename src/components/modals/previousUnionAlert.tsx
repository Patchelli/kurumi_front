import React from "react";
import Button from "../button/button";
import { useCloseOnEscape } from "@hooks/useCloseOnEscape";

interface PreviousUnionAlertModalProps {
   onClose: () => void;
}

const PreviousUnionAlertModal: React.FC<PreviousUnionAlertModalProps> = ({
   onClose,
}) => {
   useCloseOnEscape(onClose);

   return (
      <div className="fixed inset-0 z-[99] flex items-center justify-center bg-black/30 px-4">
         <div className="bg-white rounded-lg shadow-xl w-full max-w-[400px] p-4 sm:p-6 flex flex-col gap-4">
            {/* Header */}
            <div className="flex items-center border-b border-gray-300 pb-4">
               <h2 className="text-lg font-bold text-red-800 flex-1">
                  Atenção!
               </h2>
            </div>

            {/* Content */}
            <div className="flex flex-col justify-center">
               <p className="text-sm text-gray-800 text-justify leading-5 w-full">
                  Sugere-se a abertura de novo procedimento para a partilha dos
                  bens decorrentes de uniões anteriores.{"\n"}
                  Os bens a serem trazidos para o sistema Partilha Online devem
                  ser aqueles que pertencem a pessoa Titular do Patrimônio, já
                  considerada a meação/partilha dos bens da união anterior.
               </p>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end border-t border-gray-300 pt-4">
               <Button onClick={onClose} description="OK" style="primary" />
            </div>
         </div>
      </div>
   );
};

export default PreviousUnionAlertModal;
