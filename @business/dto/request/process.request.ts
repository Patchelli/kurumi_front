import { EProcessStatus } from "@business/enum/EProcessStatus";
import z from "zod";

export const ZProcessRequest = z.object({
   processNumber: z.string().optional(),
   status: z.nativeEnum(EProcessStatus).optional(),
});

export const ZProcessPaginationRequest = z.object({
   processNumber: z.string().optional(),
   status: z.nativeEnum(EProcessStatus).optional(),
   textParam: z.string().optional(),
   pageSize: z.number(),
   pageNumber: z.number(),
});

export type TProcessRequest = z.infer<typeof ZProcessRequest>;
export type TProcessPaginationRequest = z.infer<
   typeof ZProcessPaginationRequest
>;
