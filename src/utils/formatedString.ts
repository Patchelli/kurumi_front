export const formatedShortString = (
   name: string,
   maxLength: number = 25
): string => {
   let formatedName = name || "";
   if (formatedName.length > maxLength) {
      formatedName = `${name.slice(0, maxLength)}...`;
   }

   return formatedName;
};

export const removeSpecialCharacters = (string: string) => {
   return string.replace(/\D/g, "");
};

export const formatDocumentForCpfOrCnpj = (document: string) => {
   const cleaned = document.replace(/\D/g, "");

   if (cleaned.length === 11) {
      return cleaned.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
   } else if (cleaned.length === 14) {
      return cleaned.replace(
         /(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/,
         "$1.$2.$3/$4-$5"
      );
   }

   return document;
};
