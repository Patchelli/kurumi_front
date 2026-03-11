import { AiOutlineExclamationCircle } from "react-icons/ai";

export const NoRegister = () => {
   return (
      <div className="mt-10 w-full mb-24 h-full items-center justify-center flex-col flex">
         <AiOutlineExclamationCircle height="56px" width="56px" />
         <h2 className="text-[1.125rem] mt-6 text-[#262626] font-semibold">
            Nenhum Registro Encontrado!
         </h2>
         <span className="text-[0.875rem] mt-2 text-[#595959] font-normal">
            Nenhuma informação disponível ou o filtro aplicado não possui
            registros.
         </span>
      </div>
   );
};
