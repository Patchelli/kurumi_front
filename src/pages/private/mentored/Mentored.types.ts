import { z } from "zod";

export const mentoredFormSchema = z.object({
  name: z.string().trim().min(2, "Informe o nome."),
  email: z.string().trim().email("Informe um e-mail válido."),
  password: z.string().refine((value) => value.length === 0 || value.length >= 6, "A senha deve ter pelo menos 6 caracteres."),
  confirmPassword: z.string(),
  personalData: z.object({
    socialName: z.string().trim().min(2, "Informe o nome social."),
    cellPhone: z.string().optional(),
    document: z.string().trim().min(1, "Informe o documento."),
    birthDate: z.string().min(1, "Informe a data de nascimento."),
    profileImageType: z.enum(["default", "curupira", "saci", "iara", "boitata", "cuca", "boto", "mulaSemCabeca", "caipora", "lobisomem"]),
  }),
}).refine((data) => data.password === data.confirmPassword, {
  path: ["confirmPassword"],
  message: "As senhas precisam ser iguais.",
});

export type TMentoredForm = z.infer<typeof mentoredFormSchema>;
