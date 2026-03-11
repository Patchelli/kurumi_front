import { set, z } from "zod";

export const ZGoodsVehicleRequest = z.object({
   renavam: z.string().optional(),
   plateNumber: z.string().optional(),
   manufacturer: z.string().optional(),
   model: z.string().optional(),
   year: z.number().optional(),
   vehicleState: z.string().optional(),
   fipeTable: z.string().optional(),
   vUFregister: z.string().optional(),
   hasPropertyTitle: z.boolean().optional(),
});

export type TGoodsVehicleRequest = z.infer<typeof ZGoodsVehicleRequest>;
