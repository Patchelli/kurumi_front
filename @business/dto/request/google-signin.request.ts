import { z } from "zod";

export const ZGoogleSignInRequest = z.object({
  credential: z.string(),
  systemOrigin: z.string(),
});

export type TGoogleSignInRequest = z.infer<typeof ZGoogleSignInRequest>;
