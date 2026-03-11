import { z } from "zod";

export const ZPageParams = z.object({
   pageSize: z.number(),
   pageNumber: z.number(),
});

export interface TPaginatedResult<T> {
   items: T[];
   currentPage: number;
   totalPages: number;
   pageSize: number;
   totalCount
   : number;
}

export type TPageSliceResult<T> = {
  items: T[];
  currentPage: number;
  pageSize: number;
  hasNext: boolean;
};


export interface TDomainNotification {
   key: string;
   value: string;
}

export type TPageParams = z.infer<typeof ZPageParams>;
