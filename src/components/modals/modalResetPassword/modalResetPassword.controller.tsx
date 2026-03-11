import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { formSchema, TFormData } from "./modalResetPassword.type";
import { userService } from "@business/service/User.service";

export const useModalResetPasswordController = () => {
  const {
    control,
    formState: { errors },
    setValue,
    getValues,
    trigger,
    reset,
  } = useForm<TFormData>({
    defaultValues: {
      email: "",
    },
    resolver: zodResolver(formSchema),
  });

  const handleResetPasswordSubmit = async () => {
    const isValid = await trigger();
    if (!isValid) return false;
    const data = getValues();
    const result = await userService.resetPasswordSendEmail(data);
    if (result) {
      reset();
    }
    return result;
  };

  return {
    control,
    errors,
    setValue,
    handleResetPasswordSubmit,
    getValues,
  };
};
