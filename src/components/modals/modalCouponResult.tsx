import React, { useState, useEffect } from "react";
import Button from "@components/button/button";
import { X, Copy, Check } from "lucide-react";
import { toastMessage } from "@src/utils/toastMessage";
import { useCloseOnEscape } from "@hooks/useCloseOnEscape";

type ModalCouponResultProps = {
  isOpen: boolean;
  onClose: () => void;
  couponCode: string;
};

// Gerador de QR Code usando API online
const generateQRCode = (text: string, size: number = 200): string => {
  const encodedText = encodeURIComponent(text);
  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodedText}`;
};

const ModalCouponResult: React.FC<ModalCouponResultProps> = ({
  isOpen,
  onClose,
  couponCode,
}) => {
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);
  useCloseOnEscape(onClose, isOpen);
  
  const couponUrl = `https://www.partilhaonline.com/planos?couponCode=${couponCode}`;

  useEffect(() => {
    if (isOpen && couponCode) {
      const qrCodeUrl = generateQRCode(couponUrl);
      setQrCodeDataUrl(qrCodeUrl);
    }
  }, [isOpen, couponCode, couponUrl]);

  const handleCopyCoupon = async () => {
    try {
      await navigator.clipboard.writeText(couponUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toastMessage("Erro ao copiar código", "error");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      
      <div className="relative z-[1001] w-full max-w-md rounded-xl bg-white shadow-lg p-6 mx-4">
        <div className="flex items-center justify-between pb-4">
          <h2 className="text-lg font-semibold text-neutral-800">Cupom Gerado</h2>
          <button
            onClick={onClose}
            aria-label="Fechar"
            className="rounded-full p-1 text-gray-500 hover:bg-gray-100"
            type="button"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-4">
          {/* QR Code */}
          <div className="flex justify-center">
            <div className="border-2 border-gray-200 rounded-lg p-4">
              {qrCodeDataUrl && (
                <img 
                  src={qrCodeDataUrl} 
                  alt="QR Code do cupom" 
                  className="w-48 h-48"
                  onError={(e) => {
                    console.error('Erro ao carregar QR Code:', e);
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');
                    if (ctx) {
                      canvas.width = 200;
                      canvas.height = 200;
                      ctx.fillStyle = '#ffffff';
                      ctx.fillRect(0, 0, 200, 200);
                      ctx.fillStyle = '#000000';
                      ctx.font = '12px Arial';
                      ctx.fillText('QR Code', 80, 100);
                    }
                    e.currentTarget.src = canvas.toDataURL();
                  }}
                />
              )}
            </div>
          </div>

          {/* Código do cupom */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              Código do cupom:
            </label>
            <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg border">
              <code className="flex-1 text-sm font-mono text-gray-800 break-all">
                {couponUrl}
              </code>
              <button
                onClick={handleCopyCoupon}
                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-200 rounded"
                title="Copiar código"
              >
                {copied ? (
                  <Check size={16} className="text-green-600" />
                ) : (
                  <Copy size={16} />
                )}
              </button>
            </div>
          </div>

          {/* Informações adicionais */}
          <div className="text-sm text-gray-600 text-center">
            <p>Escaneie o QR Code ou copie o link para usar o cupom</p>
          </div>
        </div>

        <div className="pt-4 mt-4 border-t border-gray-200">
          <Button
            description="Fechar"
            style="primary"
            type="button"
            onClick={onClose}
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
};

export default ModalCouponResult;
