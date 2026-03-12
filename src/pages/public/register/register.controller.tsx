import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toastMessage } from "@src/utils/toastMessage";

const ZRegisterRequest = z
  .object({
    name: z.string().min(1, "Campo obrigatorio"),
    email: z.string().email("Digite um email valido"),
    password: z
      .string()
      .min(8, "A senha deve ter no minimo 8 caracteres"),
    confirmPassword: z.string().min(1, "Campo obrigatorio"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "As senhas nao conferem",
  });

export type TRegisterRequest = z.infer<typeof ZRegisterRequest>;

export const useRegisterController = () => {
  const navigate = useNavigate();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

  const hookForm = useForm<TRegisterRequest>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    resolver: zodResolver(ZRegisterRequest),
  });

  const canSubmit = useMemo(() => !hookForm.formState.isSubmitting, [hookForm.formState.isSubmitting]);

  async function onSubmit(formEvent?: React.FormEvent) {
    formEvent?.preventDefault();

    const isValid = await hookForm.trigger();
    if (!isValid) return;

    toastMessage("Cadastro recebido com sucesso", "success");
    navigate("/login");
  }

  return {
    hookForm,
    onSubmit,
    passwordVisible,
    setPasswordVisible,
    confirmPasswordVisible,
    setConfirmPasswordVisible,
    canSubmit,
  };
};

