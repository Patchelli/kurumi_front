import { UseFormController } from "./login.controller";
import { Eye, EyeClosed, Key, User } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import Input from "../../../components/input/input";
import ModalResetPassword from "@src/components/modals/modalResetPassword/modalResetPassword.view";
import Seo from "@src/components/seo/seo";
import Button from "@src/components/button/button";
import BrandLockup from "@src/components/brand/BrandLockup";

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

      <main className="m3-page-shell relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(198,255,0,0.22),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(124,179,66,0.16),_transparent_24%),var(--md-sys-color-surface)]">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,rgba(255,255,255,0.72),transparent)]" />

        <div className="relative mx-auto flex min-h-screen w-full max-w-[1360px] items-center px-5 py-8 sm:px-8 lg:px-12">
          <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)]">
            <section className="m3-surface-card relative overflow-hidden px-6 py-7 sm:px-8 sm:py-9">
              <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-[color-mix(in_srgb,var(--md-sys-color-primary)_20%,transparent)] blur-2xl" />

              <div className="relative">
                <BrandLockup className="mb-6" />

                <div className="mb-6 inline-flex items-center rounded-full border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-container)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--md-sys-color-on-surface-variant)]">
                  Plataforma mentorada
                </div>

                <h1 className="max-w-[16ch] text-3xl font-extrabold tracking-[-0.03em] text-[var(--md-sys-color-on-surface)] sm:text-[2.35rem]">
                  Entre para organizar finanças, rotina e progresso.
                </h1>

                <p className="mt-3 max-w-[42ch] text-sm leading-6 text-[var(--md-sys-color-on-surface-variant)] sm:text-[0.95rem]">
                  O Kurumí conecta gestão financeira, produtividade e mentoria
                  gamificada em um só fluxo. Acompanhe tarefas, metas,
                  movimentações e recompensas com clareza operacional.
                </p>

                <form onSubmit={onSubmit} className="mt-8 space-y-4">
                  <Input
                    control={control}
                    name="login"
                    id="login"
                    label="Email"
                    placeholder="Digite seu e-mail"
                    type="email"
                    iconLeft={
                      <span className="flex h-full items-center">
                        <User className="h-4 w-4 text-[var(--md-sys-color-on-surface-variant)]" />
                      </span>
                    }
                    errors={errors}
                  />

                  <Input
                    control={control}
                    name="password"
                    id="password"
                    label="Senha"
                    placeholder="Digite sua senha"
                    type={passwordVisible ? "text" : "password"}
                    iconLeft={
                      <span className="flex h-full items-center">
                        <Key className="h-4 w-4 text-[var(--md-sys-color-on-surface-variant)]" />
                      </span>
                    }
                    iconRightSecondary={
                      <button
                        type="button"
                        onClick={() => setPasswordVisible((prev) => !prev)}
                        aria-label={
                          passwordVisible ? "Ocultar senha" : "Mostrar senha"
                        }
                        className="text-[var(--md-sys-color-on-surface-variant)]"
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

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <label className="flex items-center gap-2 text-sm text-[var(--md-sys-color-on-surface)]">
                      <input
                        type="checkbox"
                        className="h-4 w-4 rounded accent-[var(--md-sys-color-primary)]"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                      />
                      Lembrar meu acesso
                    </label>

                    <button
                      type="button"
                      onClick={() => setModalResetPassword(true)}
                      className="text-sm font-semibold text-[var(--md-sys-color-secondary)] transition hover:opacity-80"
                    >
                      Esqueci minha senha
                    </button>
                  </div>

                  <Button
                    type="submit"
                    id="login-button"
                    description="Entrar"
                    className="mt-2 w-full"
                  />
                </form>

                <div className="my-6 flex items-center gap-3">
                  <div className="h-px flex-1 bg-[var(--md-sys-color-outline-variant)]" />
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--md-sys-color-on-surface-variant)]">
                    ou continue com
                  </span>
                  <div className="h-px flex-1 bg-[var(--md-sys-color-outline-variant)]" />
                </div>

                <Button
                  type="button"
                  onClick={handleGoogleLogin}
                  description="Google"
                  style="secondary-outline"
                  className="w-full"
                  id="login-google-button"
                  icon={<FcGoogle className="h-5 w-5" />}
                />

                <p className="mt-6 text-center text-sm text-[var(--md-sys-color-on-surface-variant)]">
                  Não tem uma conta?
                  <a
                    href="/register"
                    className="ml-1 font-semibold text-[var(--md-sys-color-secondary)] transition hover:opacity-80"
                  >
                    Cadastre-se
                  </a>
                </p>
              </div>
            </section>

            <aside className="hidden min-h-[640px] overflow-hidden rounded-[28px] border border-[var(--md-sys-color-outline-variant)] bg-[linear-gradient(160deg,color-mix(in_srgb,var(--md-sys-color-primary)_14%,var(--md-sys-color-surface-bright)),var(--md-sys-color-surface-container))] lg:flex lg:flex-col lg:justify-between">
              <div className="p-8 xl:p-10">
                <div className="inline-flex items-center rounded-full bg-[var(--md-sys-color-surface-bright)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--md-sys-color-on-surface-variant)] shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
                  Ecossistema Kurumí
                </div>

                <h2 className="mt-6 max-w-[14ch] text-[2.2rem] font-extrabold leading-tight tracking-[-0.04em] text-[var(--md-sys-color-on-surface)]">
                  Disciplina com visibilidade financeira e progresso real.
                </h2>

                <p className="mt-4 max-w-[48ch] text-sm leading-6 text-[var(--md-sys-color-on-surface-variant)]">
                  Mentores estruturam tarefas, acompanham execução, liberam
                  conquistas e reforçam hábitos com incentivos. A experiência
                  pública agora conversa com o visual da área interna.
                </p>

                <div className="mt-8 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-[20px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-bright)] px-4 py-4">
                    <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--md-sys-color-on-surface-variant)]">
                      Tarefas ativas
                    </div>
                    <div className="mt-2 text-2xl font-extrabold text-[var(--md-sys-color-on-surface)]">
                      24
                    </div>
                  </div>

                  <div className="rounded-[20px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-bright)] px-4 py-4">
                    <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--md-sys-color-on-surface-variant)]">
                      Metas concluídas
                    </div>
                    <div className="mt-2 text-2xl font-extrabold text-[var(--md-sys-color-on-surface)]">
                      87%
                    </div>
                  </div>

                  <div className="rounded-[20px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-bright)] px-4 py-4">
                    <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--md-sys-color-on-surface-variant)]">
                      Recompensas
                    </div>
                    <div className="mt-2 text-2xl font-extrabold text-[var(--md-sys-color-on-surface)]">
                      09
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative flex flex-1 items-end justify-center p-8 pt-0">
                <div className="absolute inset-x-10 bottom-8 h-24 rounded-full bg-[color-mix(in_srgb,var(--md-sys-color-primary)_20%,transparent)] blur-3xl" />
                <div className="relative z-10 grid w-full max-w-[520px] gap-4">
                  <div className="ml-auto w-[72%] rounded-[24px] border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-bright)] p-5 shadow-[0_18px_50px_rgba(22,35,16,0.12)]">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--md-sys-color-on-surface-variant)]">
                          Carteira da semana
                        </p>
                        <p className="mt-2 text-3xl font-black tracking-[-0.05em] text-[var(--md-sys-color-on-surface)]">
                          R$ 1.240
                        </p>
                      </div>
                      <span className="rounded-full bg-[color-mix(in_srgb,var(--md-sys-color-primary)_18%,transparent)] px-3 py-1 text-xs font-semibold text-[var(--md-sys-color-primary)]">
                        +12%
                      </span>
                    </div>
                    <div className="mt-5 h-2 rounded-full bg-[var(--md-sys-color-surface-container-high)]">
                      <div className="h-2 w-[68%] rounded-full bg-[var(--md-sys-color-primary)]" />
                    </div>
                  </div>

                  <div className="mr-auto w-[82%] rounded-[28px] border border-[var(--md-sys-color-outline-variant)] bg-[linear-gradient(180deg,var(--md-sys-color-surface-bright),color-mix(in_srgb,var(--md-sys-color-secondary-container)_72%,white))] p-6 shadow-[0_22px_60px_rgba(18,39,14,0.14)]">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--md-sys-color-on-surface-variant)]">
                          Jornada do mentorado
                        </p>
                        <h3 className="mt-2 text-2xl font-black tracking-[-0.04em] text-[var(--md-sys-color-on-surface)]">
                          Nível 7 desbloqueado
                        </h3>
                      </div>
                      <div className="flex h-14 w-14 items-center justify-center rounded-[18px] bg-[var(--md-sys-color-primary-container)] text-2xl">
                        🌱
                      </div>
                    </div>

                    <div className="mt-6 space-y-3">
                      <div className="flex items-center justify-between rounded-[18px] bg-[rgba(255,255,255,0.62)] px-4 py-3">
                        <span className="text-sm text-[var(--md-sys-color-on-surface)]">
                          Revisar orçamento
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--md-sys-color-primary)]">
                          concluído
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-[18px] border border-dashed border-[var(--md-sys-color-outline)] px-4 py-3">
                        <span className="text-sm text-[var(--md-sys-color-on-surface)]">
                          Check-in de hábitos
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--md-sys-color-secondary)]">
                          18:00
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>

        {modalResetPassword && (
          <ModalResetPassword onClose={() => setModalResetPassword(false)} />
        )}
      </main>
    </>
  );
}
