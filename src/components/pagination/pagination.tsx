import {
   type PaginationPropsTypes,
   PaginationRangeType,
} from "./pagination.types";
import { MdKeyboardArrowLeft as ArrowLeftIcon } from "react-icons/md";
import { MdKeyboardArrowRight as ArrowRightIcon } from "react-icons/md";
import { memo, useMemo, useCallback } from "react";

const Pagination = memo(
   ({
      onClick,
      currentPage = 1,
      totalPages = 1,
      totalItems = 1,
      id,
   }: PaginationPropsTypes) => {
      const pageNumbers = useMemo(() => {
         const getRangeType = (): PaginationRangeType => {
            if (totalPages <= 5) return PaginationRangeType.FullRange;
            if (currentPage <= 3) return PaginationRangeType.StartRange;
            if (currentPage >= totalPages - 2)
               return PaginationRangeType.EndRange;
            return PaginationRangeType.MiddleRange;
         };

         const rangeType = getRangeType();
         let pages: (number | string)[] = [];

         switch (rangeType) {
            case PaginationRangeType.FullRange:
               pages = Array.from({ length: totalPages }, (_, i) => i + 1);
               break;
            case PaginationRangeType.StartRange:
               pages = [1, 2, 3, 4, "...", totalPages];
               break;
            case PaginationRangeType.EndRange:
               pages = [
                  1,
                  "...",
                  totalPages - 3,
                  totalPages - 2,
                  totalPages - 1,
                  totalPages,
               ];
               break;
            case PaginationRangeType.MiddleRange:
               pages = [
                  1,
                  "...",
                  currentPage - 1,
                  currentPage,
                  currentPage + 1,
                  "...",
                  totalPages,
               ];
               break;
            default:
               break;
         }
         return pages;
      }, [currentPage, totalPages]);

      const handlePageClick = useCallback(
         (page: number | string) => {
            if (typeof page === "number") {
               onClick(page);
            }
         },
         [onClick]
      );

      if (!totalItems || totalItems === 0 || totalPages <= 1) {
         return null;
      }

      return (
         <nav
            className="w-full flex justify-center items-center"
            aria-label="Paginação"
            id={id}
         >
            <div className="flex justify-center items-center border border-neutral-200 rounded overflow-hidden">
               <button
                  onClick={() => handlePageClick(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`w-[2rem] h-[2rem] flex justify-center items-center border-r border-neutral-200 bg-white text-neutral-500 cursor-pointer disabled:bg-neutral-200 disabled:cursor-not-allowed ${
                     currentPage !== 1 && "hover:bg-gray-100"
                  }`}
                  aria-label="Ir para a página anterior"
               >
                  <ArrowLeftIcon
                     height="1rem"
                     width="1rem"
                     aria-hidden="true"
                  />
               </button>

               {pageNumbers.map((page, index) =>
                  page === "..." ? (
                     <span
                        key={`ellipsis-${index}`}
                        className="h-[2rem] w-[2rem] flex justify-center items-center border-r border-neutral-200 text-neutral-700 bg-white"
                        aria-hidden="true"
                     >
                        ...
                     </span>
                  ) : (
                     <button
                        key={page}
                        onClick={() => handlePageClick(page)}
                        className={`h-[2rem] w-[2rem] flex justify-center items-center border-r border-neutral-200 text-[0.75rem] font-medium ${
                           page === currentPage
                              ? "bg-primary-500 text-neutral-0 cursor-default"
                              : "bg-white text-neutral-600 cursor-pointer hover:bg-gray-100"
                        }`}
                        aria-label={`Ir para a página ${page}`}
                        aria-current={page === currentPage ? "page" : undefined}
                     >
                        {page}
                     </button>
                  )
               )}

               <button
                  onClick={() => handlePageClick(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`w-[2rem] h-[2rem] flex justify-center items-center bg-white text-neutral-700 cursor-pointer disabled:bg-neutral-200 disabled:cursor-not-allowed ${
                     currentPage !== totalPages && "hover:bg-gray-100"
                  }`}
                  aria-label="Ir para a próxima página"
               >
                  <ArrowRightIcon
                     height="1rem"
                     width="1rem"
                     aria-hidden="true"
                  />
               </button>
            </div>
         </nav>
      );
   }
);

export default Pagination;
