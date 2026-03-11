import z from "zod";

// Save Request Schema
export const ZHeirSaveRequest = z.object({
   id: z.number().optional(),
   // Add specific fields based on the repository
   // This is a template - customize based on actual requirements
});

export type THeirSaveRequest = z.infer<typeof ZHeirSaveRequest>;

// Update Request Schema  
export const ZHeirUpdateRequest = z.object({
   id: z.number(),
   // Add specific fields based on the repository
   // This is a template - customize based on actual requirements
});

export type THeirUpdateRequest = z.infer<typeof ZHeirUpdateRequest>;
