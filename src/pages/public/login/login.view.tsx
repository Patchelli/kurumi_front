import { UseFormController } from "./login.controller";
import { Eye, EyeClosed, Key, User } from "lucide-react";
import Input from "../../../components/input/input";
import ModalResetPassword from "@src/components/modals/modalResetPassword/modalResetPassword.view";
import Seo from "@src/components/seo/seo";
import Button from "@src/components/button/button";

export default function LoginView({
  hookForm,
  onSubmit,
  passwordVisible,
  setPasswordVisible,
  setModalResetPassword,
  modalResetPassword,
  rememberMe,
  setRememberMe,
}: ReturnType<typeof UseFormController>) {
  const {
    control,
    formState: { errors },
  } = hookForm;

  return (
    <>
      <Seo
        title="Login | Kurumí"
        description="Acesse sua conta no Kurumí."
        name="Kurumí"
        type="website"
      />

      <main className="min-h-screen bg-[#ededed] p-3 md:p-4">
        <div className="mx-auto flex min-h-[calc(100vh-24px)] w-full max-w-[1780px] overflow-hidden rounded-[32px] border border-[#d8d8d8] bg-[#f3f3f3]">
          <div className="grid w-full grid-cols-1 lg:grid-cols-[1fr_555px]">
            <aside className="relative hidden overflow-hidden lg:block">
              <div className="absolute inset-0 bg-[linear-gradient(180deg,#b8f000_0%,#9ce23f_100%)]" />

              <div className="absolute left-[18px] top-[175px] h-[340px] w-[92px] rotate-[-31deg] rounded-[14px] bg-white/52" />
              <div className="absolute left-[300px] top-[150px] h-[300px] w-[185px] rotate-[-4deg] rounded-[14px] bg-white/50 shadow-[0_18px_34px_rgba(120,120,120,0.08)]" />
              <div className="absolute left-[210px] top-[245px] h-[210px] w-[210px] rounded-full bg-[#cbcbc7]/82" />

              <div className="absolute bottom-[86px] left-1/2 flex -translate-x-1/2 flex-col items-center text-center">
                <p className="max-w-[420px] text-[18px] font-normal leading-9 text-[#171717]">
                  Trazer com ilustrações o objetivo da aplicação
                </p>
                <p className="mt-2 text-[18px] font-normal leading-9 text-[#171717]">
                  onboarding
                </p>

                <div className="mt-8 flex items-center gap-2">
                  <span className="h-[9px] w-[9px] rounded-full bg-white/95" />
                  <span className="h-[9px] w-[9px] rounded-full bg-[#d58ae3]" />
                  <span className="h-[9px] w-[9px] rounded-full bg-white/85" />
                </div>
              </div>
            </aside>

            <section className="flex items-center justify-center px-5 py-8 sm:px-8 lg:px-10">
              <div className="w-full max-w-[450px] rounded-[26px] bg-[#ececec] px-10 py-12 sm:px-12 sm:py-14">
                <div className="mb-10 text-center">
                  <h1 className="text-[68px] font-extrabold leading-none tracking-[-0.07em] text-[#84c900]">
                    Kurumí
                  </h1>
                </div>

                <p className="mx-auto mb-10 max-w-[360px] text-center text-[18px] leading-[1.9] text-[#2d2d2d]">
                  Oi, entre com seu e-mail e senha para acessar sua conta.
                </p>

                <form onSubmit={onSubmit} className="space-y-5">
                  <div className="login-light-input">
                    <Input
                      control={control}
                      name="email"
                      id="email"
                      label="Email"
                      placeholder="Digite seu e-mail"
                      type="email"
                      iconLeft={
                        <span className="flex h-full items-center">
                          <User className="h-4 w-4 text-[#6f6f6f]" />
                        </span>
                      }
                      errors={errors}
                    />
                  </div>

                  <div className="login-light-input">
                    <Input
                      control={control}
                      name="password"
                      id="password"
                      label="Senha"
                      placeholder="Digite sua senha"
                      type={passwordVisible ? "text" : "password"}
                      iconLeft={
                        <span className="flex h-full items-center">
                          <Key className="h-4 w-4 text-[#6f6f6f]" />
                        </span>
                      }
                      iconRightSecondary={
                        <button
                          type="button"
                          onClick={() => setPasswordVisible((prev) => !prev)}
                          aria-label={
                            passwordVisible ? "Ocultar senha" : "Mostrar senha"
                          }
                          className="text-[#6f6f6f]"
                        >
                          {passwordVisible ? (
                            <EyeClosed size={16} />
                          ) : (
                            <Eye size={16} />
                          )}
                        </button>
                      }
                      errors={errors}
                      mandatory
                    />
                  </div>

                  <div className="pt-1">
                    <label className="flex items-center gap-3 text-[16px] text-[#161616]">
                      <input
                        type="checkbox"
                        className="h-[18px] w-[18px] rounded border border-[#9d9d9d] accent-[#b8f000]"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                      />
                      Lembrar meu acesso
                    </label>
                  </div>

                  <Button
                    type="submit"
                    id="login-button"
                    description="Entrar"
                    className="mt-2 w-full !rounded-[14px] !border-0 !bg-[#d9eed1] !py-4 !text-[18px] !font-medium !text-[#111111] shadow-none hover:!opacity-95"
                  />

                  <div className="flex items-center gap-4 py-3">
                    <div className="h-px flex-1 bg-[#9f9f9f]" />
                    <span className="text-[15px] text-[#4b4b4b]">ou</span>
                    <div className="h-px flex-1 bg-[#9f9f9f]" />
                  </div>

                  <button
                    type="button"
                    onClick={() => setModalResetPassword(true)}
                    className="w-full text-center text-[17px] font-normal text-[#333333] transition hover:opacity-80"
                  >
                    Esqueci minha senha
                  </button>
                </form>

                <p className="mt-14 text-center text-[16px] text-[#222222]">
                  Ainda não tem uma conta?
                  <a
                    href="/register"
                    className="ml-1 text-[#222222] hover:underline"
                  >
                    Crie sua conta
                  </a>
                </p>
              </div>
            </section>
          </div>
        </div>

        <style>{`
          .login-light-input label {
            color: #dcd8cf !important;
          }

          .login-light-input input {
            background: #f6f6f6 !important;
            color: #202020 !important;
            border: 1px solid #dcdcdc !important;
            border-radius: 14px !important;
            box-shadow: none !important;
          }

          .login-light-input input::placeholder {
            color: #8a8a8a !important;
            opacity: 1 !important;
          }

          .login-light-input svg {
            color: #777777 !important;
          }

          .login-light-input button {
            color: #777777 !important;
          }

          .login-light-input [class*="error"] {
            color: #c43d3d !important;
          }
        `}</style>

        {modalResetPassword && (
          <ModalResetPassword onClose={() => setModalResetPassword(false)} />
        )}
      </main>
    </>
  );
}