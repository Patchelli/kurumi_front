import { toastMessage } from "./toastMessage";

export function mergeDateAndTimeToISOString(
   dateStr: string,
   timeStr: string
): string {
   if (!dateStr || !timeStr) return "";

   const [day, month, year] = dateStr.split("/");
   const [hour, minute] = timeStr.split(":");

   return `${year}-${month.padStart(2, "0")}-${day.padStart(
      2,
      "0"
   )}T${hour.padStart(2, "0")}:${minute.padStart(2, "0")}:00.000Z`;
}

export function formatDateToISO(dateStr: string): string {
   if (!dateStr) return "";

   const [day, month, year] = dateStr.split("/");

   if (!day || !month || !year) return "";

   const formatted = `${year}-${month.padStart(2, "0")}-${day.padStart(
      2,
      "0"
   )}`;
   const date = new Date(formatted);

   if (isNaN(date.getTime())) {
      toastMessage("Data inválida", "error");
      return "";
   }

   return date.toISOString().split("T")[0];
}

export const getBrasiliaDate = (): Date => {
   const now = new Date();

   const utc = now.getTime() + now.getTimezoneOffset() * 60000;
   const brasiliaOffset = -3 * 60 * 60000;

   return new Date(utc + brasiliaOffset);
};

//USAR ESSA DATA PARA HORARIO BRASILEIRO
export const getBrasiliaISO = (): string => {
   const date = getBrasiliaDate();

   // Converte para formato ISO sem alterar o horário (manter UTC-3 como local)
   const pad = (n: number) => String(n).padStart(2, "0");

   const year = date.getFullYear();
   const month = pad(date.getMonth() + 1);
   const day = pad(date.getDate());
   const hours = pad(date.getHours());
   const minutes = pad(date.getMinutes());
   const seconds = pad(date.getSeconds());

   return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
};

export function convertISOToDateInput(isoString: string): string {
   if (!isoString) return "";

   // Extrai apenas a parte da data do ISO string (YYYY-MM-DD)
   const dateOnly = isoString.split("T")[0];

   // Verifica se está no formato correto
   if (dateOnly.match(/^\d{4}-\d{2}-\d{2}$/)) {
      return dateOnly;
   }

   return "";
}

export function convertDateStringToDate(dateStr: string): Date | null {
   if (!dateStr) return null;

   // Verifica se está no formato yyyy-mm-dd (formato padrão do input date)
   if (dateStr.includes("-") && dateStr.match(/^\d{4}-\d{2}-\d{2}$/)) {
      const date = new Date(dateStr);

      // Verifica se a data é válida
      if (isNaN(date.getTime())) {
         return null;
      }

      return date;
   }

   // Fallback para formatos dd-mm-yyyy ou dd/mm/yyyy (caso ainda seja necessário)
   const separators = ["-", "/"];
   let parts: string[] = [];

   for (const separator of separators) {
      if (dateStr.includes(separator)) {
         parts = dateStr.split(separator);
         break;
      }
   }

   if (parts.length !== 3) return null;

   const [day, month, year] = parts;

   if (!day || !month || !year) return null;

   // Cria a data no formato correto (year, month-1, day)
   const date = new Date(Number(year), Number(month) - 1, Number(day));

   // Verifica se a data é válida
   if (isNaN(date.getTime())) {
      return null;
   }

   return date;
}
