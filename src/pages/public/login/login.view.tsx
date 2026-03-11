import { UseFormController } from "./login.controller";
import { Eye, EyeClosed, Key, User } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import Input from "../../../components/input/input";
import ModalResetPassword from "@src/components/modals/modalResetPassword/modalResetPassword.view";
import Seo from "@src/components/seo/seo";
// @ts-ignore
import qrIllustration from "@assets/illustration-qr-login.png?w=400;800;1200&format=webp;avif&as=srcset";

export default function LoginView({
  hookForm,
  onSubmit,
  passwordVisible,
  setPasswordVisible,
  setModalResetPassword,
  modalResetPassword,
  rememberMe,
  setRememberMe,
  handleGoogleLogin,
}: ReturnType<typeof UseFormController>) {
  const { control, formState: { errors } } = hookForm;

  return (
    <>
      <Seo
        title="Login | Kurumi"
        description="Acesse sua conta no Kurumi."
        name="Kurumi"
        type="website"
      />
      <main className="w-screen h-screen flex flex-col md:flex-row bg-neutral-0">
        {/* Coluna do formulário */}
        <section className="flex-1 flex flex-col justify-center items-center px-6 md:px-16 py-8">
          <div className="w-full max-w-md">
            <h1 className="text-2xl md:text-[28px] font-bold text-neutral-800 mb-2">
              Acesse sua conta no Kurumi
            </h1>
            <p className="text-sm text-neutral-500 mb-6">
              Acesse sua conta para continuar.
            </p>
            <form onSubmit={onSubmit} className="space-y-4">
              <Input
                control={control}
                name="login"
                id="login"
                label="Email"
                placeholder="Digite seu email"
                type="email"
                iconLeft={
                  <span className="flex items-center h-full">
                     <User className="w-4 h-4 text-neutral-500" />
                  </span>
               }
                errors={errors}
              />
              <Input
                control={control}
                name="password"
                id="password"
                label="Senha "
                placeholder="Digite sua senha"
                type={passwordVisible ? "text" : "password"}
                iconLeft={
                  <span className="flex items-center h-full">
                     <Key className="w-4 h-4 text-neutral-500" />
                  </span>
               }
                iconRightSecondary={
                  <button
                    type="button"
                    onClick={() => setPasswordVisible((prev) => !prev)}
                    aria-label={passwordVisible ? "Ocultar senha" : "Mostrar senha"}
                  >
                    {passwordVisible ? <EyeClosed size={16}/> : <Eye size={16}/>}
                  </button>
                }
                errors={errors}
                mandatory
              />
              <div className="flex items-center justify-between">
                <label className="flex items-center text-sm text-neutral-800">
                  <input
                    type="checkbox"
                    className="mr-2 h-4 w-4 accent-[#6F1FB8]"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  Lembrar minha senha
                </label>
                <button
                  type="button"
                  onClick={() => setModalResetPassword(true)}
                  className="text-sm hover:underline"
                >
                  Esqueci minha senha
                </button>
              </div>
               <button
                  type="submit"
                  id="login-button"
                  onClick={onSubmit}
                  className="w-full py-3 px-4 rounded-lg text-neutral-0 font-medium bg-[#6F1FB8] hover:bg-[#5A1C96] focus:ring focus:ring-[#6F1FB8] focus:ring-opacity-50 transition-colors"
               >
                  Entrar
               </button>
            </form>
            <p className="text-sm text-neutral-600 text-center mt-4">
              Não tem uma conta ainda?
              <a href="/register" className="ml-1 text-[#6F1FB8] hover:underline">
                Cadastre-se
              </a>
            </p>
            <div className="flex items-center my-4">
              <hr className="flex-grow border-neutral-200" />
              <span className="px-2 text-neutral-400 text-sm">ou</span>
              <hr className="flex-grow border-neutral-200" />
            </div>
            {/* Botão Google login */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="flex items-center justify-center w-full border border-neutral-200 rounded-lg py-3 text-neutral-800 hover:bg-neutral-50 transition-colors"
              id="login-google-button"
            >
              <FcGoogle className="mr-2 h-5 w-5" />
              Continuar com Google
            </button>
          </div>
        </section>
        {/* Coluna da ilustração */}
        <aside className="hidden md:flex md:w-1/2 items-center justify-center relative">
          {/* Linha divisória */}
          <div className="absolute left-0 my-8 h-[80%] border-l border-neutral-200"></div>
          <img
            src={qrIllustration}
            srcSet={qrIllustration}
            alt="Pessoa escaneando um QR code"
            loading="lazy"
            decoding="async"
            className="w-3/4 h-auto"
          />
        </aside>
        {modalResetPassword && (
          <ModalResetPassword onClose={() => setModalResetPassword(false)} />
        )}
      </main>
    </>
  );
}
