import { ESpotLocationType } from "@business/enum/ESpotLocationType";
import { ESpotStatus } from "@business/enum/ESpotStatus";

export type TMySpotsResponse = {
  id: number;
  name: string;
  slug: string;
  status: ESpotStatus;
  locationType: ESpotLocationType;
  activatedAt: string | null;
  totalScans: number;
  uniqueScans: number;
  lastScannedAt: string | null;
  createdAt: string;
  updatedAt: string;
  address?: {
    street: string;
    number: string;
    complement?: string;
    neighborhood: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
};
