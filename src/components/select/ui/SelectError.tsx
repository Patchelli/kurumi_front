interface SelectErrorProps {
   error?: {
      message: string;
   };
}

export const SelectError = ({ error }: SelectErrorProps) => {
   if (!error) return null;

   return <span className="w-full p-0 text-red-500 text-sm">{error.message}</span>;
};
