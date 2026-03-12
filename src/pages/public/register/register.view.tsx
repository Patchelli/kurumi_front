import { Eye, EyeClosed, Mail, User, KeyRound } from "lucide-react";
import { Link } from "react-router-dom";
import Input from "@src/components/input/input";
import Button from "@src/components/button/button";
import Seo from "@src/components/seo/seo";
import { useRegisterController } from "./register.controller";

export default function RegisterView({
  hookForm,
  onSubmit,
  passwordVisible,
  setPasswordVisible,
  confirmPasswordVisible,
  setConfirmPasswordVisible,
  canSubmit,
}: ReturnType<typeof useRegisterController>) {
  const {
    control,
    formState: { errors },
  } = hookForm;

  return (
    <>
      <Seo
        title="Register | Kurumi"
        description="Crie sua conta no Kurumi."
        name="Kurumi"
        type="website"
      />

      <main className="relative min-h-screen overflow-hidden bg-[var(--md-sys-color-surface)]">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.28)_0%,transparent_22%)]" />

        <div className="relative mx-auto flex min-h-screen max-w-[1440px] items-center px-4 py-4 sm:px-6 lg:px-8">
          <div className="grid min-h-[calc(100vh-32px)] w-full grid-cols-1 overflow-hidden rounded-[28px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container-low)] shadow-[0_20px_80px_rgba(0,0,0,0.08)] lg:grid-cols-[1.15fr_420px]">
            <aside className="relative hidden overflow-hidden lg:flex">
              <div className="absolute inset-0 bg-[linear-gradient(180deg,#B7F000_0%,#82DC6B_100%)]" />

              <div className="absolute right-[-36px] top-[90px] h-[220px] w-[220px] rounded-full bg-white/35" />
              <div className="absolute left-[-30px] bottom-[70px] h-[170px] w-[170px] rounded-full bg-white/45" />

              <div className="relative z-10 flex h-full w-full flex-col items-center justify-end px-10 pb-16 text-center">
                <p className="max-w-[280px] text-sm leading-6 text-[rgba(20,20,20,0.82)]">
                  Crie seu acesso e comece a organizar suas tarefas na plataforma.
                </p>
              </div>
            </aside>

            <section className="flex items-center justify-center px-4 py-8 sm:px-8 lg:px-6">
              <div className="w-full max-w-[310px] rounded-[20px] bg-[var(--md-sys-color-surface-bright)] px-6 py-8 shadow-[0_12px_32px_rgba(0,0,0,0.08)] sm:max-w-[360px] sm:px-8 sm:py-10">
                <h1 className="mb-6 text-center text-[2.4rem] font-extrabold tracking-[-0.05em] text-[var(--md-sys-color-primary)]">
                  Register
                </h1>

                <form onSubmit={onSubmit} className="space-y-4">
                  <Input
                    control={control}
                    name="name"
                    id="name"
                    label="Nome"
                    placeholder="Digite seu nome"
                    iconLeft={
                      <span className="flex h-full items-center">
                        <User className="h-4 w-4 text-[var(--md-sys-color-on-surface-variant)]" />
                      </span>
                    }
                    errors={errors}
                    mandatory
                  />

                  <Input
                    control={control}
                    name="email"
                    id="email"
                    label="Email"
                    type="email"
                    placeholder="Digite seu e-mail"
                    iconLeft={
                      <span className="flex h-full items-center">
                        <Mail className="h-4 w-4 text-[var(--md-sys-color-on-surface-variant)]" />
                      </span>
                    }
                    errors={errors}
                    mandatory
                  />

                  <Input
                    control={control}
                    name="password"
                    id="password"
                    label="Senha"
                    placeholder="Crie uma senha"
                    type={passwordVisible ? "text" : "password"}
                    iconLeft={
                      <span className="flex h-full items-center">
                        <KeyRound className="h-4 w-4 text-[var(--md-sys-color-on-surface-variant)]" />
                      </span>
                    }
                    iconRightSecondary={
                      <button
                        type="button"
                        onClick={() => setPasswordVisible((prev) => !prev)}
                        aria-label={passwordVisible ? "Ocultar senha" : "Mostrar senha"}
                        className="text-[var(--md-sys-color-on-surface-variant)]"
                      >
                        {passwordVisible ? <EyeClosed size={16} /> : <Eye size={16} />}
                      </button>
                    }
                    errors={errors}
                    mandatory
                  />

                  <Input
                    control={control}
                    name="confirmPassword"
                    id="confirmPassword"
                    label="Confirmar senha"
                    placeholder="Repita sua senha"
                    type={confirmPasswordVisible ? "text" : "password"}
                    iconLeft={
                      <span className="flex h-full items-center">
                        <KeyRound className="h-4 w-4 text-[var(--md-sys-color-on-surface-variant)]" />
                      </span>
                    }
                    iconRightSecondary={
                      <button
                        type="button"
                        onClick={() => setConfirmPasswordVisible((prev) => !prev)}
                        aria-label={confirmPasswordVisible ? "Ocultar senha" : "Mostrar senha"}
                        className="text-[var(--md-sys-color-on-surface-variant)]"
                      >
                        {confirmPasswordVisible ? <EyeClosed size={16} /> : <Eye size={16} />}
                      </button>
                    }
                    errors={errors}
                    mandatory
                  />

                  <Button
                    type="submit"
                    id="register-button"
                    description="Criar conta"
                    className="mt-2 w-full"
                    disabled={!canSubmit}
                  />
                </form>

                <p className="mt-6 text-center text-sm text-[var(--md-sys-color-on-surface-variant)]">
                  Ja possui conta?
                  <Link
                    to="/login"
                    className="ml-1 font-semibold text-[var(--md-sys-color-primary)] transition hover:opacity-80"
                  >
                    Entrar
                  </Link>
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}

