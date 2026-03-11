import { ReactNode } from "react";
import { EStep } from "@business/enum/EStep";

export type TDropDownItem = {
   id: EStep;
   title: string;
   step?: number;
   isOpen: boolean;
   data?: any[];
   columns?: any[];
   isLoading?: boolean;
   isEmpty?: boolean;
};

export type TDropDownProps = {
   item: TDropDownItem;
   onToggle: (id: EStep) => void;
   onEdit: (step?: number) => void;
   children?: ReactNode;
};
