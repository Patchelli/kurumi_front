import { useNavigate } from "react-router-dom";
import Button from "../../../components/button/button";
import LogoPartilha from "../../../assets/logo-partilha.svg";

export const NotAuthorized = () => {
   const navigate = useNavigate();

   const handleGoHome = () => {
      navigate("/");
   };

   const handleLogin = () => {
      navigate("/login");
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

            {/* Ilustração 403 */}
            <div className="mb-8">
               <div className="text-[6rem] lg:text-[8rem] font-bold text-red-200 leading-none select-none">
                  403
               </div>
               <div className="text-xl lg:text-2xl font-bold text-red-600 mt-[-0.5rem] select-none">
                  ACESSO NEGADO
               </div>
            </div>

            {/* Conteúdo principal */}
            <div className="mb-8">
               <p className="text-lg text-neutral-600 mb-6 leading-relaxed">
                  Você não tem permissão para acessar esta página ou seu login
                  expirou.
               </p>
            </div>

            {/* Botões de ação */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
               <Button
                  description="Fazer Login"
                  onClick={handleLogin}
                  style="primary"
                  maxWidth="140px"
               />
               <Button
                  description="Início"
                  onClick={handleGoHome}
                  style="primary-outline"
                  maxWidth="140px"
               />
            </div>
         </div>
      </div>
   );
};
