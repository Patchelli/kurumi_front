import { Eye, EyeClosed, Mail, User, KeyRound } from "lucide-react";
import { Link } from "react-router-dom";
import Input from "@src/components/input/input";
import Seo from "@src/components/seo/seo";
import { useRegisterController } from "./register.controller";
import { registerTokens } from "./register.tokens";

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

      <main style={registerTokens.page}>
        <div style={registerTokens.overlay} />

        <div style={registerTokens.shell}>
          <div style={registerTokens.cardGrid}>
            <aside style={registerTokens.aside}>
              <div style={registerTokens.bubbleTop} />
              <div style={registerTokens.bubbleBottom} />

              <div style={registerTokens.asideContent}>
                <p style={registerTokens.asideText}>
                  Crie seu acesso e comece a organizar suas tarefas na plataforma.
                </p>
              </div>
            </aside>

            <section style={registerTokens.content}>
              <div style={registerTokens.formCard}>
                <h1 style={registerTokens.title}>Register</h1>

                <form onSubmit={onSubmit} style={registerTokens.form}>
                  <Input
                    control={control}
                    name="name"
                    id="name"
                    label="Nome"
                    placeholder="Digite seu nome"
                    iconLeft={
                      <span style={registerTokens.iconWrap}>
                        <User style={registerTokens.icon} />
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
                      <span style={registerTokens.iconWrap}>
                        <Mail style={registerTokens.icon} />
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
                      <span style={registerTokens.iconWrap}>
                        <KeyRound style={registerTokens.icon} />
                      </span>
                    }
                    iconRightSecondary={
                      <button
                        type="button"
                        onClick={() => setPasswordVisible((prev) => !prev)}
                        aria-label={passwordVisible ? "Ocultar senha" : "Mostrar senha"}
                        style={registerTokens.iconButton}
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
                      <span style={registerTokens.iconWrap}>
                        <KeyRound style={registerTokens.icon} />
                      </span>
                    }
                    iconRightSecondary={
                      <button
                        type="button"
                        onClick={() => setConfirmPasswordVisible((prev) => !prev)}
                        aria-label={confirmPasswordVisible ? "Ocultar senha" : "Mostrar senha"}
                        style={registerTokens.iconButton}
                      >
                        {confirmPasswordVisible ? <EyeClosed size={16} /> : <Eye size={16} />}
                      </button>
                    }
                    errors={errors}
                    mandatory
                  />

                  <button type="submit" id="register-button" style={registerTokens.submitButton} disabled={!canSubmit}>
                    Criar conta
                  </button>
                </form>

                <p style={registerTokens.loginText}>
                  Ja possui conta?
                  <Link to="/login" style={registerTokens.loginLink}>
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
