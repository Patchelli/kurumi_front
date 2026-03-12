import { z } from "zod";

export const ZAuthenticationRequest = z.object({
  email: z.string().email("Digite um email válido"),
  password: z.string().min(1, "Campo obrigatório"),
  systemOrigin: z.string(),
});

export type TAuthenticationRequest = z.infer<typeof ZAuthenticationRequest>;
