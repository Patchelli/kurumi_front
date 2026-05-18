import { useEffect, useRef } from "react";

const escapeCloseStack: symbol[] = [];

export const useCloseOnEscape = (onClose: () => void, enabled = true) => {
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!enabled) return;

    const modalId = Symbol("modal-escape-close");
    escapeCloseStack.push(modalId);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key !== "Escape" ||
        escapeCloseStack[escapeCloseStack.length - 1] !== modalId
      ) {
        return;
      }

      event.stopPropagation();
      onCloseRef.current();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);

      const modalIndex = escapeCloseStack.indexOf(modalId);
      if (modalIndex !== -1) {
        escapeCloseStack.splice(modalIndex, 1);
      }
    };
  }, [enabled]);
};
