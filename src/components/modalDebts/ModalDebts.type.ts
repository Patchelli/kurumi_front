import { z } from "zod";
import { fields } from "@src/extensions/messages";
import {
   Control,
   FieldErrors,
   UseFormWatch,
   UseFormSetValue,
   UseFieldArrayReturn,
} from "react-hook-form";

// Schema de validação para o formulário de dívidas
export const debtFormSchema = z.object({
   creditorName: z
      .string()
      .min(1, fields.required)
      .max(255, "Nome do credor deve ter no máximo 255 caracteres"),
   amount: z.string().min(1, fields.required),
   aquisitionDate: z
      .string()
      .min(1, fields.required)
      .refine((date) => {
         const parsedDate = new Date(date);
         return !isNaN(parsedDate.getTime()) && parsedDate <= new Date();
      }, "Data inválida ou futura"),
   debtDescription: z.string().min(3, fields.min(3)),
});

export type TDebtFormData = z.infer<typeof debtFormSchema>;

export interface IDebtItem {
   id?: number;
   idReview?: number;
   creditorName: string;
   amount: number;
   aquisitionDate: string;
   debtDescription?: string;
}

type TStep17FormData = {
   debts: IDebtItem[];
};

export interface IModalDebtsProps {
   isOpen: boolean;
   onClose: () => void;
   debtFieldArray: UseFieldArrayReturn<TStep17FormData, "debts", "id">;
   control: Control<TStep17FormData>;
   watch: UseFormWatch<TStep17FormData>;
   setValue: UseFormSetValue<TStep17FormData>;
   editingIndex?: number;
}

export interface IModalDebtsController {
   // Estados
   isLoading: boolean;
   editingDebt: IDebtItem | null;

   // Form controls
   modalControl: Control<TDebtFormData>;
   modalErrors: FieldErrors<TDebtFormData>;

   // Handlers
   handleAddDebt: () => Promise<void>;
   handleEditDebt: (index: number) => void;
   handleDeleteDebt: (index: number) => void;
   handleSaveDebt: () => Promise<void>;
   handleCancelEdit: () => void;

   // Utils
   formatCurrency: (value: string) => string;
   formatDate: (date: string) => string;
}
