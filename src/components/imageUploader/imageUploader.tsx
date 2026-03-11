

import { Camera, Trash2 } from "lucide-react";
import { useState, useRef, useEffect } from "react";

type Props = {
  defaultPreview?: string;
  onFileSelect?: (file: File | null) => void;
};

export default function ImageUploader({ defaultPreview, onFileSelect }: Props) {
  const [filePreview, setFilePreview] = useState<string | null>(
    defaultPreview ?? null
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setFilePreview(defaultPreview ?? null);
  }, [defaultPreview]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.match("image.*")) {
      setFilePreview(URL.createObjectURL(file));
      onFileSelect?.(file);
    }
  };

  const handleClick = () => fileInputRef.current?.click();

  const handleRemove = () => {
    setFilePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    onFileSelect?.(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.match("image.*")) {
      setFilePreview(URL.createObjectURL(file));
      onFileSelect?.(file);
    }
  };

  return (
    <div
      onClick={handleClick}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className={`relative border-2 border-dashed border-gray-300 rounded-lg w-full flex flex-col items-center justify-center cursor-pointer text-center p-4 hover:border-purple-500 transition ${filePreview ? "" : "min-h-[16rem]"
        }`}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />
      {filePreview ? (
        <>
          <img
            src={filePreview}
            alt="Preview"
            className="w-full h-auto max-h-70 object-contain rounded-lg"
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleRemove();
            }}
            className="absolute bottom-6 right-6 bg-white p-1 rounded shadow hover:bg-red-100"
          >
            <Trash2 className="w-5 h-5 text-red-600" />
          </button>
        </>
      ) : (
        <div className="flex flex-col items-center text-gray-500">
          <Camera className="w-8 h-8 mb-2" />
          <p className="text-sm">Arraste uma imagem aqui</p>
          <p className="text-sm">ou clique para fazer upload</p>
          <p className="text-xs mt-1 text-gray-400">
            Até 5MB, formato .JPG ou .PNG
          </p>
        </div>
      )}
    </div>
  );
}
