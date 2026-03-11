import z from "zod";

// Save Request Schema
export const ZSystemPlanSaveRequest = z.object({
   id: z.number().optional(),
   // Add specific fields based on the repository
   // This is a template - customize based on actual requirements
});

export type TSystemPlanSaveRequest = z.infer<typeof ZSystemPlanSaveRequest>;

// Update Request Schema  
export const ZSystemPlanUpdateRequest = z.object({
   id: z.number(),
   // Add specific fields based on the repository
   // This is a template - customize based on actual requirements
});

export type TSystemPlanUpdateRequest = z.infer<typeof ZSystemPlanUpdateRequest>;
