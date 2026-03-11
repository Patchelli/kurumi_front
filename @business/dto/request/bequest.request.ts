import z from "zod";

export const ZBequestRequest = z.object({
   legitimateHeir: z.boolean(),
   antecipationLegitimate: z.boolean(),
   amount: z.number(),
   acquisitionDate: z.date(),
   legitimateGrantee: z.string(),
   nonHeirGrantee: z.string(),
   descriptionOfTheProperty: z.string(),
   reviewId: z.number(),
});

export type TBequestRequest = z.infer<typeof ZBequestRequest>;
