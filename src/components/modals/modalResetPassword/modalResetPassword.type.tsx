import { fields } from "@src/extensions/messages";
import { z } from "zod";

export const formSchema = z.object({
  email: z.string().min(1, fields.required).email("Digite um email válido"),
});

export type TFormData = z.infer<typeof formSchema>;
