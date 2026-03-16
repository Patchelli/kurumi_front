import { useNavigate } from "react-router-dom";
import Seo from "@src/components/seo/seo";
import BrandLockup from "@src/components/brand/BrandLockup";
import { notFoundTokens } from "./not-found.tokens";

export const NotFound = () => {
  const navigate = useNavigate();

  return (
    <>
      <Seo
        title="Página não encontrada | Kurumi"
        description="A rota acessada não foi encontrada no Kurumi."
        name="Kurumi"
        type="website"
      />

      <div style={notFoundTokens.page}>
        <div style={notFoundTokens.card}>
          <div style={notFoundTokens.grid}>
            <div style={notFoundTokens.left}>
              <BrandLockup />

              <div style={notFoundTokens.code}>404</div>
              <div style={notFoundTokens.badge}>Página não encontrada</div>
            </div>

            <div style={notFoundTokens.right}>
              <h1 style={notFoundTokens.title}>Essa rota não existe mais.</h1>

              <p style={notFoundTokens.description}>
                A página que você tentou abrir pode ter sido removida, renomeada ou digitada incorretamente.
              </p>

              <div style={notFoundTokens.actions}>
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  style={{ ...notFoundTokens.actionButton, ...notFoundTokens.actionOutline }}
                >
                  Voltar
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/")}
                  style={{ ...notFoundTokens.actionButton, ...notFoundTokens.actionPrimary }}
                >
                  Ir para o início
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
