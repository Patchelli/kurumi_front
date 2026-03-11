import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
   debtFormSchema,
   TDebtFormData,
   IDebtItem,
   IModalDebtsProps,
} from "./ModalDebts.type";
import { EMask } from "@business/enum/EMask";
import { formateByMask } from "@src/extensions/formateValue";
import { getUrlParam } from "@src/utils/getUrlParam";
import { TableColumn } from "../table/table";
import { EditIcon, TrashIcon } from "lucide-react";
import { toastMessage } from "@src/utils/toastMessage";

export const useModalDebtsController = ({
   debtFieldArray,
   onClose,
   editingIndex,
}: IModalDebtsProps) => {
   const idReview = Number(getUrlParam("reviewId"));
   const [isLoading, setIsLoading] = useState(false);
   const [editingDebt, setEditingDebt] = useState<IDebtItem | null>(null);
   const [currentEditingIndex, setCurrentEditingIndex] = useState<
      number | undefined
   >(editingIndex);

   const {
      control: modalControl,
      formState: { errors: modalErrors },
      handleSubmit,
      reset,
      setValue,
      watch,
   } = useForm<TDebtFormData>({
      resolver: zodResolver(debtFormSchema),
      defaultValues: {
         creditorName: "",
         amount: "",
         aquisitionDate: "",
         debtDescription: "",
      },
   });

   const collumns: TableColumn[] = [
      {
         data: "creditorName",
         header: "Credor(a)",
         size: 200,
      },
      {
         data: "amount",
         header: "Saldo devedor (R$)",
         size: 200,
         cell: (row: IDebtItem) => (
            <span>R$ {formateByMask(row.amount?.toString(), EMask.MONEY)}</span>
         ),
      },
      {
         data: "aquisitionDate",
         header: "Aquisição da dívida",
         size: 200,
         cell: (row: IDebtItem) => (
            <span>{formateByMask(row.aquisitionDate, EMask.DATE)}</span>
         ),
      },
      {
         data: "debtDescription",
         header: "Descrição da dívida",
         size: 200,
      },
      {
         data: "",
         header: "Ações",
         size: 100,
         cell: (_, index: number) => (
            <div className="flex items-be gap-3">
               <EditIcon
                  className="w-5 h-5 text-primary-700 cursor-pointer"
                  onClick={() => handleEditDebt(index)}
               />
            </div>
         ),
      },
   ];

   const handleAddDebt = async () => {
      const isValid = await handleSubmit(async (data) => {
         setIsLoading(true);
         try {
            const newDebt = {
               idReview: idReview,
               creditorName: data.creditorName,
               amount: Number(
                  formateByMask(data.amount?.toString() ?? "", EMask.NUMBERS_ONLY)
                     .replace(/\D/g, "")
                     .replace(/(\d{2})$/, "") || "0"
               ),
               aquisitionDate: data.aquisitionDate,
               debtDescription: data.debtDescription || undefined,
            };

            if (currentEditingIndex !== undefined) {
               // Atualizar dívida existente
               debtFieldArray.update(currentEditingIndex, newDebt);
               setCurrentEditingIndex(undefined);
            } else {
               // Adicionar nova dívida
               debtFieldArray.append(newDebt);
            }

            // Limpar formulário
            reset();
            setEditingDebt(null);
         } catch (error) {
            toastMessage("Erro ao adicionar dívida", "error");
         } finally {
            setIsLoading(false);
         }
      })();
   };

   // Editar dívida existente
   const handleEditDebt = (index: number) => {
      const debt = debtFieldArray.fields[index];
      if (debt) {
         setCurrentEditingIndex(index);
         setEditingDebt(debt as IDebtItem);

         // Preencher formulário com dados da dívida
         setValue("creditorName", debt.creditorName || "");
         setValue("amount", "R$ " + formateByMask(debt.amount?.toString(), EMask.MONEY));
         setValue("aquisitionDate", debt.aquisitionDate || "");
         setValue("debtDescription", debt.debtDescription || "");
      }
   };

   // Deletar dívida
   const handleDeleteDebt = (index: number) => {
      debtFieldArray.remove(index);
   };

   // Salvar todas as alterações
   const handleSaveDebt = async () => {
      // Se houver uma dívida sendo editada no formulário, salvar primeiro
      if (watch("creditorName") || watch("amount")) {
         await handleAddDebt();
      }
      onClose();
   };

   // Cancelar edição
   const handleCancelEdit = () => {
      reset();
      setEditingDebt(null);
      setCurrentEditingIndex(undefined);
   };

   return {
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
   };
};
