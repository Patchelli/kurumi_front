import { useNavigate } from "react-router-dom";
import Button from "../../../components/button/button";
import LogoPartilha from "../../../assets/logo-partilha.svg";

export const NotFound = () => {
   const navigate = useNavigate();

   const handleGoHome = () => {
      navigate("/");
   };

   const handleGoBack = () => {
      navigate(-1);
   };

   return (
      <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-neutral-100 flex items-center justify-center px-4">
         <div className="max-w-lg w-full text-center">
            {/* Logo */}
            <div className="mb-8">
               <img
                  src={LogoPartilha}
                  alt="Partilha Online"
                  className="mx-auto h-20 w-auto mb-6"
               />
            </div>

            {/* Ilustracao 404 */}
            <div className="mb-8">
               <div className="text-[6rem] lg:text-[8rem] font-bold text-primary-200 leading-none select-none">
                  404
               </div>
               <div className="text-xl lg:text-2xl font-bold text-primary-700 mt-[-0.5rem] select-none">
                  {"P\u00C1GINA N\u00C3O ENCONTRADA"}
               </div>
            </div>

            {/* Conteudo principal */}
            <div className="mb-8">
               <p className="text-lg text-neutral-600 mb-6 leading-relaxed">
                  {"A p\u00E1gina que voc\u00EA est\u00E1 procurando n\u00E3o existe ou foi removida."}
               </p>
            </div>

            {/* Botoes de acao */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
               <Button
                  description="Voltar"
                  onClick={handleGoBack}
                  style="primary-outline"
                  maxWidth="140px"
               />
               <Button
                  description={"In\u00EDcio"}
                  onClick={handleGoHome}
                  style="primary"
                  maxWidth="140px"
               />
            </div>
         </div>
      </div>
   );
};
