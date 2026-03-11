import FormStep from "@src/components/formStep/formStep";

const SkeletonElement = ({ className }: { className?: string }) => (
   <div className={`bg-primary-100/90 rounded ${className}`} />
);

export const TableSkeleton = () => {
   const tableRows = Array.from({ length: 8 });
   const tableColumns = Array.from({ length: 5 });

   return (
      <div className="animate-pulse w-full p-4">
         <div className="rounded-lg overflow-hidden">
            <div className="grid grid-cols-5 gap-4 bg-gray-50 p-4">
               {tableColumns.map((_, index) => (
                  <SkeletonElement key={index} className="h-6 w-full" />
               ))}
            </div>

            <div>
               {tableRows.map((_, rowIndex) => (
                  <div key={rowIndex} className="grid grid-cols-5 gap-4 p-4">
                     {tableColumns.map((_, colIndex) => (
                        <SkeletonElement
                           key={colIndex}
                           className="h-6 w-full"
                        />
                     ))}
                  </div>
               ))}
            </div>
         </div>
      </div>
   );
};
