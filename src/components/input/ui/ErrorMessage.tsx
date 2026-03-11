import { memo } from "react";

interface ErrorMessageProps {
   error?: {
      message: string;
   };
   id?: string;
}

export const ErrorMessage = memo(({ error, id }: ErrorMessageProps) => {
   if (!error) return null;

   return (
      <span className="w-full p-0 text-sm text-red-500" id={id}>
         {error.message}
      </span>
   );
});
