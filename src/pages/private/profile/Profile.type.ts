import { z } from "zod";

export const formSchema = z.object({
   newPassword: z.string(),
   confirmPassword: z.string(),
});

export type TFormData = z.infer<typeof formSchema>;
