import { EProcessStatus } from "@business/enum/EProcessStatus";
import { THolderResponse } from "./holder.response";
import {
   TReviewResponse,
   TReviewResponseWithEntities,
} from "./review.response";
import { TRequesterResponse } from "./requester.response";

export type TProcessResponse = {
   id: number;
   statusResponse: EProcessStatus;
   registrationDate: string;
   processNumber: string;
   holderResponse: THolderResponse;
   requesterResponse: TRequesterResponse;
   reviewResponses: TReviewResponse[];
};

export type TProcessAfterSaveResponse = {
   processId: number;
   reviewId: number;
};

export type TProcessAndRequestersResponse = {
   id: number;
   processNumber: string;
   requesterResponse: TRequesterResponse;
};

export type TProcessWithOneReviewResponse = {
   id: number;
   statusResponse: EProcessStatus;
   registrationDate: string;
   processNumber: string;
   holderResponse: THolderResponse;
   requesterResponse: TRequesterResponse;
   reviewResponseWithEntities: TReviewResponseWithEntities;
};

export type TAnalysisResponse = {
   name: string;
   height: number | null;
   width: null;
   type: "application/octet-stream";
   fileArray: string;
};
