import React from "react";
import { X } from "lucide-react";
import Button from "../../button/button";
import { Input } from "../../input";
import { useModalResetPasswordController } from "./modalResetPassword.controller";
import { useCloseOnEscape } from "@hooks/useCloseOnEscape";

type ModalResetPasswordProps = {
   onClose: () => void;
};

const ModalResetPassword = ({ onClose }: ModalResetPasswordProps) => {
   const { control, errors, handleResetPasswordSubmit, getValues } =
      useModalResetPasswordController();
   useCloseOnEscape(onClose);

   return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 ">
         <div className="z-10 w-full max-w-md rounded-xl bg-white p-4 shadow-lg">
            <div className="flex items-center my-4 ml-2 justify-between">
               <h2 className="text-lg font-semibold text-red-700">
                  Esqueceu sua senha ?
               </h2>
               <button
                  onClick={onClose}
                  className="rounded-full p-1 text-gray-500 hover:bg-gray-100"
               >
                  <X size={18} />
               </button>
            </div>

            <hr className="my-3 text-gray-300 ml-2" />

            <div className="text-sm ml-2 pt-4 pb-4 text-gray-700">
               Digite seu e-mail abaixo para redefinir sua senha, você receberá
               um e-mail com as instruções.
            </div>

            <Input
               control={control}
               errors={errors}
               name="email"
               label="E-mail"
               placeholder="Digite seu e-mail"
               maxLength={100}
               mandatory
            />

            <hr className="my-3 text-gray-300 ml-2" />

            <div className="flex justify-end gap-2 flex-wrap">
               <Button
                  onClick={onClose}
                  description="Cancelar"
                  style="primary-outline"
               />
               <Button
                  onClick={() => handleResetPasswordSubmit()}
                  description="Enviar e-mail"
                  style="primary"
               />
            </div>
         </div>
      </div>
   );
};

export default ModalResetPassword;
