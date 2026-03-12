import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { authenticationService } from "@business/service/Authentication.service";
import {
  TAuthenticationRequest,
  ZAuthenticationRequest,
} from "@business/dto/request/authentication.request";

export const UseFormController = () => {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [modalResetPassword, setModalResetPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const hookForm = useForm<TAuthenticationRequest>({
    defaultValues: {
      email: "",
      password: "",
      systemOrigin: import.meta.env.VITE_SYSTEM_ORIGIN,
    },
    resolver: zodResolver(ZAuthenticationRequest),
  });

  useEffect(() => {
    const rememberedEmail = localStorage.getItem("rememberEmail");

    if (rememberedEmail) {
      hookForm.setValue("email", rememberedEmail);
      setRememberMe(true);
    }
  }, [hookForm]);

  async function onSubmit(formEvent?: React.FormEvent) {
    formEvent?.preventDefault();

    const isValid = await hookForm.trigger();
    if (!isValid) return;

    const form = hookForm.getValues();
    const result = await authenticationService.generateAccessToken(form);
    if (!result) return;

    if (rememberMe) {
      localStorage.setItem("rememberEmail", form.email);
    } else {
      localStorage.removeItem("rememberEmail");
    }

    window.location.href = "/home";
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
  };
};  