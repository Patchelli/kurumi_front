import React from "react";
import Button from "@components/button/button";
import { X } from "lucide-react";
import { useCloseOnEscape } from "@hooks/useCloseOnEscape";

type ModalFilterProps = {
  isOpen: boolean;
  title?: string;
  onClose: () => void;
  onApply?: () => void;
  onClear?: () => void;
  applyLabel?: string;
  clearLabel?: string;
  children: React.ReactNode;
};

const ModalFilter: React.FC<ModalFilterProps> = ({
  isOpen,
  title = "Filtros",
  onClose,
  onApply,
  onClear,
  applyLabel = "Aplicar",
  clearLabel = "Limpar",
  children,
}) => {
  useCloseOnEscape(onClose, isOpen);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center">
      <div className="absolute inset-0 z-[1000] bg-black/40" onClick={onClose} />

      <div className="relative z-[1001] pb-8 w-full max-w-lg md:max-w-2xl rounded-xl bg-white shadow-lg p-4 pt-3 mx-4 max-h-[80vh] overflow-y-auto h-[35vh] ">
        <div className="flex items-center justify-between pb-2">
          <h2 className="text-[18px] font-semibold text-neutral-800">{title}</h2>
          <button
            onClick={onClose}
            aria-label="Fechar"
            className="rounded-full p-1 text-gray-500 hover:bg-gray-100"
            type="button"
          >
            <X size={18} />
          </button>
        </div>

        <div className="pr-1 md:pr-2">
          {children}
        </div>

        <div className="pt-3 mt-3">
          <div className="flex gap-2 justify-end flex-wrap">
            {onClear && (
              <Button
                description={clearLabel}
                style="primary-outline"
                type="button"
                onClick={onClear}
              />
            )}
            {onApply && (
              <Button
                description={applyLabel}
                style="primary"
                type="button"
                onClick={onApply}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalFilter;
