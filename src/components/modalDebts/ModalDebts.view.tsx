import React from "react";
import { IModalDebtsProps } from "./ModalDebts.type";
import { useModalDebtsController } from "./ModalDebts.controller";
import { Input } from "@src/components/input";
import Button from "@src/components/button/button";
import { FaPlus, FaTimes, FaEdit, FaTrash } from "react-icons/fa";
import { EMask } from "@business/enum/EMask";
import Table from "../table/table";
import { useCloseOnEscape } from "@hooks/useCloseOnEscape";

export const ModalDebtsView: React.FC<IModalDebtsProps> = (props) => {
   const {
      isLoading,
      editingDebt,
      modalControl,
      modalErrors,
      handleAddDebt,
      handleEditDebt,
      handleDeleteDebt,
      handleSaveDebt,
      handleCancelEdit,
      collumns,
      currentEditingIndex,
   } = useModalDebtsController(props);

   useCloseOnEscape(props.onClose, props.isOpen);

   if (!props.isOpen) return null;

   return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
         <div className="bg-white rounded-lg shadow-2xl w-fit max-w-5xl max-h-[90vh] overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-neutral-300">
               <h2 className="text-xl font-bold text-primary-700">
                  Dívidas do Bem
               </h2>
               <button
                  type="button"
                  onClick={props.onClose}
                  className="p-2 rounded-full hover:bg-neutral-200 transition-colors"
               >
                  <FaTimes className="w-4 h-4 text-neutral-500" />
               </button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
               {/* Formulário de Adição/Edição */}
               <div className="space-y-4 mb-6">
                  <div className="grid grid-cols-2 gap-4">
                     <Input
                        control={modalControl}
                        name="creditorName"
                        label="Credor(a)"
                        placeholder="Digite"
                        errors={modalErrors}
                        mandatory
                     />
                     <div className="grid grid-cols-2 gap-4">
                        <Input
                           control={modalControl}
                           name="amount"
                           label="Saldo devedor (R$)"
                           placeholder="Digite"
                           errors={modalErrors}
                           mask={EMask.MONEY}
                           mandatory
                        />
                        <Input
                           control={modalControl}
                           name="aquisitionDate"
                           label="Aquisição da dívida"
                           type="date"
                           placeholder="00/00/0000"
                           errors={modalErrors}
                           mandatory
                        />
                     </div>
                  </div>

                  <div className="grid grid-cols-1">
                     <Input
                        control={modalControl}
                        name="debtDescription"
                        label="Descrição da dívida"
                        placeholder="Digite"
                        mandatory
                        errors={modalErrors}
                     />
                  </div>

                  <div className="flex justify-end gap-2">
                     {currentEditingIndex !== undefined && (
                        <Button
                           type="button"
                           description="Cancelar"
                           style="secondary-outline"
                           onClick={handleCancelEdit}
                        />
                     )}
                     <Button
                        type="button"
                        description={
                           currentEditingIndex !== undefined
                              ? "Atualizar"
                              : "Adicionar"
                        }
                        style="primary-outline"
                        icon={<FaPlus />}
                        onClick={handleAddDebt}
                        disabled={isLoading}
                     />
                  </div>
               </div>

               {/* Mensagem de Aviso */}
               <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 mb-6">
                  <div className="flex items-start">
                     <svg
                        className="w-5 h-5 text-yellow-600 mr-2 flex-shrink-0 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                     >
                        <path
                           fillRule="evenodd"
                           d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                           clipRule="evenodd"
                        />
                     </svg>
                     <p className="text-sm text-[#946F00]">
                        As dívidas inseridas só serão armazenadas quando você
                        finalizar o cadastro do bem. Para edição ou exclusão de
                        uma dívida utilize o Passo 18.
                     </p>
                  </div>
               </div>

               {/* Divisor */}
               <div className="h-px bg-neutral-300 mb-6"></div>

               {/* Tabela de Dívidas */}
               <div className="space-y-4">
                  <h3 className="text-lg font-bold text-neutral-700">
                     Dívidas
                  </h3>
                  <Table
                     data={props.debtFieldArray.fields}
                     columns={collumns}
                  />
               </div>
            </div>

            {/* Footer */}
            <div className="flex justify-end gap-4 p-6 border-t border-neutral-300">
               <Button
                  type="button"
                  description="Fechar"
                  style="primary-outline"
                  onClick={handleSaveDebt}
                  disabled={isLoading}
               />
            </div>
         </div>
      </div>
   );
};
