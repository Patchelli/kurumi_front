import { useNavigate } from "react-router-dom";
import Button from "../../../components/button/button";
import Seo from "@src/components/seo/seo";
import BrandLockup from "@src/components/brand/BrandLockup";

export const NotAuthorized = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/");
  };

  const handleLogin = () => {
    navigate("/login");
  };

  return (
    <>
      <Seo
        title="Acesso negado | Kurumí"
        description="Você não tem permissão para acessar esta área do Kurumí."
        name="Kurumí"
        type="website"
      />

      <div className="m3-page-shell flex min-h-screen items-center justify-center px-4 py-8 sm:px-6">
        <div className="m3-surface-card w-full max-w-2xl overflow-hidden rounded-[28px]">
          <div className="grid gap-0 md:grid-cols-[0.95fr_1.05fr]">
            <div className="bg-[linear-gradient(180deg,color-mix(in_srgb,var(--md-sys-color-error)_16%,var(--md-sys-color-surface-container)),var(--md-sys-color-surface-container))] px-6 py-8 sm:px-8 sm:py-10">
              <BrandLockup />

              <div className="mt-10 text-[5.5rem] font-extrabold leading-none tracking-[-0.06em] text-[var(--md-sys-color-on-surface)]">
                403
              </div>

              <div className="mt-3 inline-flex rounded-full border border-[color-mix(in_srgb,var(--md-sys-color-error)_24%,var(--md-sys-color-outline-variant))] bg-[var(--md-sys-color-surface-bright)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--md-sys-color-error)]">
                Acesso negado
              </div>
            </div>

            <div className="px-6 py-8 sm:px-8 sm:py-10">
              <h1 className="text-3xl font-extrabold tracking-[-0.03em] text-[var(--md-sys-color-on-surface)]">
                Sua sessão não permite abrir esta página.
              </h1>

              <p className="mt-4 text-sm leading-6 text-[var(--md-sys-color-on-surface-variant)] sm:text-base">
                Você pode não ter permissão para esta área ou seu acesso ter
                expirado. Faça login novamente ou volte para a página inicial.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  description="Fazer login"
                  onClick={handleLogin}
                  style="primary"
                  className="w-full sm:w-auto"
                />
                <Button
                  description="Ir para o início"
                  onClick={handleGoHome}
                  style="primary-outline"
                  className="w-full sm:w-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
