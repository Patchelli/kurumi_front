import { EProcessStatus } from "@business/enum/EProcessStatus";

export const getStatusClassColor = (status: EProcessStatus) => {
   let classColor = "";
   switch (status) {
      case EProcessStatus.InProgress:
         classColor = "bg-[#CCE0FF] text-[#0055CC]";
         break;
      case EProcessStatus.Concluded:
         classColor = "bg-yellow-200 text-neutral-700";
         break;
      case EProcessStatus.Archived:
         classColor = "bg-red-500 text-white";
         break;
      case EProcessStatus.GeneratedDocument:
         classColor = "bg-green-500 text-white";
         break;
      default:
         classColor = "bg-gray-500";
         break;
   }
   classColor =
      classColor +
      " rounded-md px-3 py-1 text-[.9rem] font-medium w-fit shadow-md";

   return classColor;
};
