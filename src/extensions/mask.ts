import { EMask } from "@business/enum/EMask";

type TRegexDicionary = {
   regex: RegExp;
   replace: string;
   maxLength: number;
};

const regexMask: Partial<Record<EMask, TRegexDicionary>> = {
   [EMask.CPF]: {
      regex: /^(\d{0,3})(\d{0,3})(\d{0,3})(\d{0,2})$/,
      replace: "$1.$2.$3-$4",
      maxLength: 11,
   },
   [EMask.CNPJ]: {
      regex: /^(\d{0,2})(\d{0,3})(\d{0,3})(\d{0,4})(\d{0,2})$/,
      replace: "$1.$2.$3/$4-$5",
      maxLength: 14,
   },
   [EMask.CEP]: {
      regex: /^(\d{0,5})(\d{0,3})$/,
      replace: "$1-$2",
      maxLength: 8,
   },
   [EMask.PHONE]: {
      regex: /^(\d{0,2})(\d{0,5})(\d{0,4})$/,
      replace: "($1) $2-$3",
      maxLength: 11,
   },
   [EMask.PHONE_NO_DDD]: {
      regex: /^(\d{0,5})(\d{0,4})$/,
      replace: "$1-$2",
      maxLength: 9,
   },
   [EMask.DATE]: {
      regex: /^(\d{0,2})(\d{0,2})(\d{0,4})$/,
      replace: "$1/$2/$3",
      maxLength: 8,
   },
   [EMask.TIME]: {
      regex: /^(\d{0,2})(\d{0,2})$/,
      replace: "$1:$2",
      maxLength: 4,
   },
   [EMask.CARD]: {
      regex: /^(\d{0,4})(\d{0,4})(\d{0,4})(\d{0,4})$/,
      replace: "$1 $2 $3 $4",
      maxLength: 16,
   },
   [EMask.CPF_CNPJ]: {
      regex: /^(\d{0,14})$/,
      replace: "",
      maxLength: 14,
   },
};

const moneyMask = (text: string) => {
   const onlyDigits = text.replace(/\D/g, "");
   if (!onlyDigits) return "";

   const numberValue = parseFloat(onlyDigits) / 100;

   return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
   }).format(numberValue);
};

const percentageMask = (text: string, oldText?: string) => {
   if (oldText && text.length < oldText.length && oldText.endsWith("%")) {
      const oldNumericPart = oldText.slice(0, -1);
      if (text === oldNumericPart) {
         const newText = oldNumericPart.slice(0, -1);
         return percentageMask(newText);
      }
   }

   const valueWithoutPercentage = text.replace(/%/g, "");
   let value = valueWithoutPercentage.replace(/[^\d,.]/g, "");
   value = value.replace(/[.]/g, ",");

   const commaIndex = value.indexOf(",");
   if (commaIndex !== -1) {
      value = `${value.substring(0, commaIndex + 1)}${value
         .substring(commaIndex + 1)
         .replace(/,/g, "")}`;
   }

   if (value === "") return "";
   if (value === ",") {
      value = "0,";
   }

   const parts = value.split(",");
   let integerPart = parts[0];
   let decimalPart = parts[1];

   if (integerPart) {
      const numericInteger = parseInt(integerPart, 10);
      if (numericInteger > 100) {
         integerPart = "100";
         decimalPart = undefined;
      } else if (
         numericInteger === 100 &&
         decimalPart &&
         parseInt(decimalPart, 10) > 0
      ) {
         decimalPart = "00";
      }
   }

   if (decimalPart !== undefined) {
      const formattedDecimal = decimalPart.slice(0, 2);
      return `${integerPart},${formattedDecimal}%`;
   }

   if (!integerPart) {
      return "";
   }

   return `${integerPart}%`;
};

export const useMask = (value: string, mask: EMask, oldValue?: string) => {
   if (!value) return "";

   switch (mask) {
      case EMask.TEXT_ONLY:
         return value.replace(/[0-9]/g, "");

      case EMask.NUMBERS_ONLY:
         return value.replace(/\D/g, "");

      case EMask.PERCENTAGE: {
         return percentageMask(value, oldValue);
      }

      case EMask.MONEY: {
         return moneyMask(value);
      }
      case EMask.PHONE: {
         let cleaned = value.replace(/\D/g, "");
         cleaned = cleaned.slice(0, 11);
         if (cleaned.length <= 2) {
            return `(${cleaned}`;
         }
         if (cleaned.length <= 7) {
            return `(${cleaned.slice(0, 2)}) ${cleaned.slice(2)}`;
         }
         return `(${cleaned.slice(0, 2)}) ${cleaned.slice(
            2,
            7
         )}-${cleaned.slice(7, 11)}`;
      }
      case EMask.CPF_CNPJ: {
         let cleaned = value.replace(/\D/g, "");
         if (cleaned.length <= 11) {
            cleaned = cleaned.slice(0, 11);
            return cleaned.replace(
               /^(\d{0,3})(\d{0,3})(\d{0,3})(\d{0,2})$/,
               (match, p1, p2, p3, p4) =>
                  [p1, p2 && "." + p2, p3 && "." + p3, p4 && "-" + p4]
                     .filter(Boolean)
                     .join("")
            );
         } else {
            cleaned = cleaned.slice(0, 14);
            return cleaned.replace(
               /^(\d{0,2})(\d{0,3})(\d{0,3})(\d{0,4})(\d{0,2})$/,
               (match, p1, p2, p3, p4, p5) =>
                  [
                     p1,
                     p2 && "." + p2,
                     p3 && "." + p3,
                     p4 && "/" + p4,
                     p5 && "-" + p5,
                  ]
                     .filter(Boolean)
                     .join("")
            );
         }
      }

      default:
         const maskValues = regexMask[mask];
         if (!maskValues) return value;

         const { regex, replace, maxLength } = maskValues;
         let cleanedText = value.replace(/\D/g, "");
         cleanedText = cleanedText.slice(0, maxLength);
         return cleanedText
            .replace(regex, replace)
            .replace(/[\s.\-/:()]+$/, "");
   }
};
