import { ESpotLocationType } from "@business/enum/ESpotLocationType";
import { ESpotStatus } from "@business/enum/ESpotStatus";

export type TMySpotsPaginationResponse = {
  id: number;
  name: string;
  slug: string;
  ownerIdentifier: string;
  status: ESpotStatus;
  locationType: ESpotLocationType;
  activatedAt: string | null;
  totalScans: number;
  uniqueScans: number;
  lastScannedAt: string | null;
  createdAt: string;
  updatedAt: string;
  address?: {
    country: string;
    neighborhood: string;
    city: string;
    state: string;
  };
};
