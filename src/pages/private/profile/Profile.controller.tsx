import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { formSchema, TFormData } from "./Profile.type";
import { zodResolver } from "@hookform/resolvers/zod";
import { userService } from "@business/service/User.service";
import { useState } from "react";

export const useProfileController = () => {
   const navigate = useNavigate();
   const [modalOpen, setModalOpen] = useState(false);

   const {
      control,
      formState: { errors },
      trigger,
      getValues,
      watch,
      reset,
   } = useForm<TFormData>({
      defaultValues: {
         newPassword: "",
         confirmPassword: "",
      },
      resolver: zodResolver(formSchema),
      mode: "onChange",
   });

   const password = watch("newPassword");
   const confirmPassword = watch("confirmPassword");
   const [passwordVisible, setPasswordVisible] = useState(false);
   const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

   const rules = [
      {
         test: (pw: string) => pw.length >= 8 && pw.length <= 20,
         label: "Possuir de 8 caracteres a 20 caracteres",
      },
      {
         test: (pw: string) => /[a-z]/.test(pw),
         label: "Possuir letras minúsculas",
      },
      {
         test: (pw: string) => /[A-Z]/.test(pw),
         label: "Possuir letras maiúsculas",
      },
      {
         test: (pw: string) => /[0-9]/.test(pw),
         label: "Possuir número",
      },
      {
         test: (pw: string) => /[^A-Za-z0-9]/.test(pw),
         label: "Possuir caractere especial",
      },
      {
         test: () => password === confirmPassword && password !== "",
         label: "Senhas correspondentes",
      },
   ];

   const handleGoHome = () => {
      navigate("/home");
   };

   const handleValidateAndConfirmChangePassword = async () => {
      const isValid = await trigger();
      if (!isValid) return false;
      setModalOpen(true);
   };

   const validationForm = () => {
      // Verifica se todas as regras de senha são atendidas
      for (const rule of rules) {
         if (!rule.test(password)) {
            return false;
         }
      }
      return true;
   };

   const handleSubmit = async (event?: React.FormEvent<HTMLFormElement>) => {
      event?.preventDefault();
      const isValid = validationForm();
      if (!isValid) return false;
      const data = getValues();
      const result = await userService.changePassword(data);
      if (result) {
         reset();
         setModalOpen(false);
         return true;
      } else {
         setModalOpen(false);
      }
   };

   return {
      handleGoHome,
      control,
      errors,
      handleSubmit,
      setModalOpen,
      modalOpen,
      rules,
      password,
      passwordVisible,
      setPasswordVisible,
      confirmPasswordVisible,
      setConfirmPasswordVisible,
      handleValidateAndConfirmChangePassword,
      validationForm,
   };
};
