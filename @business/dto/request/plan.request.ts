import { z } from "zod";

export const ZPlanRequest = z.object({
   id: z.number(),
   name: z.string(),
   price: z.number(),
   premiumBalance: z.number(),
   remainingBalance: z.number(),
   user: z.number(),
   startDate: z.string(),
   finishDate: z.string(),
});
