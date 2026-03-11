import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { authenticationService } from "@business/service/Authentication.service";
import {
  TAuthenticationRequest,
  ZAuthenticationRequest,
} from "@business/dto/request/authentication.request";
import { useState } from "react";

export const UseFormController = () => {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [modalResetPassword, setModalResetPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const hookForm = useForm<TAuthenticationRequest>({
    defaultValues: {
      login: "",
      password: "",
      systemOrigin: import.meta.env.VITE_SYSTEM_ORIGIN,
    },
    resolver: zodResolver(ZAuthenticationRequest),
  });

  async function onSubmit(formEvent?: React.FormEvent) {
    formEvent?.preventDefault();
    const isValid = await hookForm.trigger();
    if (!isValid) return;

    const form = hookForm.getValues();
    // Lógica de autenticação
    const result = await authenticationService.generateAccessToken(form);
    if (!result) return;

    // Implementar armazenamento de token se rememberMe estiver marcado (ex.: localStorage)
    if (rememberMe) {
      localStorage.setItem("rememberEmail", form.login);
    } else {
      localStorage.removeItem("rememberEmail");
    }
    window.location.href = "/home";
  }

  function handleGoogleLogin() {
    // TODO: integração com OAuth do Google
    // Exemplo: authenticationService.loginWithGoogle();
  }

  return {
    hookForm,
    onSubmit,
    passwordVisible,
    setPasswordVisible,
    modalResetPassword,
    setModalResetPassword,
    rememberMe,
    setRememberMe,
    handleGoogleLogin,
  };
};
