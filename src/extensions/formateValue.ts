import { EMask } from "@business/enum/EMask";
import { useMask } from "./mask";

export const replaceStringToOnlyNumber = (string: string) => {
   return Number(
      formateByMask(string ?? "", EMask.NUMBERS_ONLY)
         .replace(/\D/g, "")
         .replace(/(\d{2})$/, "") || "0"
   );
};

export const formatePercentToNumber = (string: string) => {
   if (!string) {
      return 0;
   }

   const value = string.replace("%", "").replace(",", ".");

   const number = parseFloat(value);

   return isNaN(number) ? 0 : number;
};

export const formateByMask = (value: string | undefined, mask: EMask) => {
   if (!value) return "";
   switch (mask) {
      case EMask.CPF:
         return value.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
      case EMask.CNPJ:
         return value.replace(
            /(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/,
            "$1.$2.$3/$4-$5"
         );
      case EMask.CPF_CNPJ:
         return value.replace(
            /^(\d{0,2})(\d{0,3})(\d{0,3})(\d{0,4})(\d{0,2})$/,
            "$1.$2.$3/$4-$5"
         );
      case EMask.CEP:
         return value.replace(/(\d{5})(\d{3})/, "$1-$2");
      case EMask.PHONE:
         return value.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
      case EMask.PHONE_NO_DDD:
         return value.replace(/(\d{5})(\d{4})/, "$1-$2");
      case EMask.DATE:
         if (!value) return "";
         const data = new Date(value);
         if (isNaN(data.getTime())) return "";
         return data.toLocaleDateString("pt-BR");
      case EMask.DATE_AND_TIME:
         return value.replace(
            /(\d{2})(\d{2})(\d{4})(\d{2})(\d{2})/,
            "$1/$2/$3 $4:$5"
         );
      case EMask.TIME:
         return value.replace(/(\d{2})(\d{2})/, "$1:$2");
      case EMask.TEXT_ONLY:
         return value.replace(/[0-9]/g, "");
      case EMask.NUMBERS_ONLY:
         return value.replace(/\D/g, "");
      case EMask.MONEY: {
         if (!value) return "";
         let cleanValue = value.replace(/[^\d.]/g, "");
         const dotIndex = cleanValue.indexOf(".");
         if (dotIndex !== -1) {
            const intPart = cleanValue
               .substring(0, dotIndex)
               .replace(/\./g, "");
            const decPart = cleanValue.substring(dotIndex + 1);
            cleanValue = `${intPart}.${decPart}`;
         }

         if (cleanValue === "") return "";

         const numberValue = parseFloat(cleanValue);
         if (isNaN(numberValue)) return "";

         return numberValue.toLocaleString("pt-BR", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
         });
      }
      case EMask.PERCENTAGE: {
         return `${value}%`;
      }
      default:
         return value;
   }
};
