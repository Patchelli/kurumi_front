import { EStep } from "@business/enum/EStep";

export type TStepResponse = {
   id: number;
   description: string;
   stepStage: EStep;
   subStage: number;
   extraData?: string;
   registrationDate: string;
};
