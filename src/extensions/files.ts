import { EFileType } from "@enums/EFileType";
import { toastMessage } from "@utils/toastMessage";

const base64ToBytes = (base64String: string) => {
   const binaryString = atob(base64String);
   const bytes = new Uint8Array(binaryString.length);
   for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
   }
   return bytes;
};

export const downloadFile = (
   fileData: string | Uint8Array,
   type: string,
   name: string
): void => {
   try {
      const content = handleFileContent(fileData, type);
      const blob = new Blob([content as BlobPart], { type: type });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = name;
      link.click();
      URL.revokeObjectURL(url);
   } catch (error) {
      toastMessage("Falha ao carregar o documento.", "error");
   }
};

const handleFileContent = (
   content: string | Uint8Array,
   type: string
): string | Uint8Array => {
   if (typeof content !== "string") return content;

   if (
      type === EFileType.CSV ||
      type === EFileType.JSON ||
      type === EFileType.TXT
   )
      return content;
   return base64ToBytes(content);
};

export async function getDataListFromCSV<T>(file: File): Promise<T[]> {
   const XLSX = await import("xlsx");
   return new Promise((resolver) => {
      const reader = new FileReader();

      reader.onload = async (event: ProgressEvent<FileReader>) => {
         try {
            const data = event.target?.result;
            const workbook = XLSX.read(data, { type: "binary" });
            const sheetName = workbook.SheetNames[0];
            const worksheet = workbook.Sheets[sheetName];
            const jsonUsers: T[] = XLSX.utils.sheet_to_json<T>(worksheet);

            resolver(jsonUsers);
         } catch (error) {
            toastMessage("Ocorreu um erro ao processar o arquivo.", "error");
            resolver([]);
         }
      };

      reader.onerror = () => {
         toastMessage("Falha ao ler o arquivo.", "error");
         resolver([]);
      };

      reader.readAsBinaryString(file);
   });
}
