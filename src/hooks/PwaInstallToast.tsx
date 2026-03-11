import { useEffect } from "react";
import { toast } from "react-toastify";
import { usePwaInstall } from "@hooks/usePwaInstall";

const KEY = "kurumi_install_toast_hidden";
const DAYS = 2;

function shouldHide() {
  const raw = localStorage.getItem(KEY);
  if (!raw) return false;
  const last = Number(raw);
  if (!Number.isFinite(last)) return false;
  return (Date.now() - last) / (1000 * 60 * 60 * 24) < DAYS;
}

function hide() {
  localStorage.setItem(KEY, String(Date.now()));
}

export default function PwaInstallToast() {
  const { canInstallAndroid, installAndroid, shouldShowIosHint, isStandalone } =
    usePwaInstall();

  useEffect(() => {
    if (isStandalone) return;
    if (shouldHide()) return;

    const id = toast(
      ({ closeToast }) => (
        <div className="pwa-toast">
          <div className="pwa-toast__left">
            <div className="pwa-toast__icon" aria-hidden>
              QR
            </div>

            <div className="pwa-toast__text">
              <div className="pwa-toast__title">Instale o Kurumi</div>

              <div className="pwa-toast__subtitle">
                {shouldShowIosHint
                  ? "iPhone: Compartilhar → Adicionar à Tela de Início."
                  : canInstallAndroid
                    ? "Use como app e acesse mais rápido."
                    : "Chrome: Menu ⋮ → Instalar app."}
              </div>
            </div>
          </div>

          <div className="pwa-toast__actions">
            <button
              className="pwa-toast__btn pwa-toast__btn--ghost"
              onClick={() => {
                hide();
                toast.dismiss(id);
                closeToast?.();
              }}
            >
              Agora não
            </button>

            <button
              className="pwa-toast__btn pwa-toast__btn--primary"
              onClick={async () => {
                if (canInstallAndroid) await installAndroid();
                toast.dismiss(id);
                closeToast?.();
              }}
            >
              {canInstallAndroid ? "Instalar" : "Ok"}
            </button>

            <button
              className="pwa-toast__close"
              aria-label="Fechar"
              onClick={() => {
                hide();
                toast.dismiss(id);
                closeToast?.();
              }}
            >
              ×
            </button>
          </div>
        </div>
      ),
      {
        autoClose: false,
        closeOnClick: false,
        closeButton: false,
        draggable: false,
        className: "pwa-toast-wrapper",
        style: { width: "auto" }
      }
    );

    return () => toast.dismiss(id);
  }, [canInstallAndroid, shouldShowIosHint, isStandalone]);

  return null;
}
