export type PaginationPropsTypes = {
   onClick: (page: number) => void;
   currentPage: number;
   totalPages: number;
   totalItems?: number;
   id?: string;
};

export enum PaginationRangeType {
   FullRange, // For when total pages is small (e.g., <= 5)
   StartRange,
   EndRange,
   MiddleRange,
}
