import FormStep from "@src/components/formStep/formStep";

const SkeletonElement = ({ className }: { className?: string }) => (
   <div
      className={`rounded bg-[var(--md-sys-color-surface-container-high)] ${className}`}
   />
);

export const FormStepSkeleton = () => {
   return (
      <FormStep>
         <div className="animate-pulse">
            {/* Header Skeleton */}
            <div className="mb-6">
               <SkeletonElement className="h-8 w-1/4 mb-2" />
               <SkeletonElement className="h-4 w-1/2" />
            </div>

            {/* Form Fields Skeleton */}
            <div className="flex flex-col gap-6">
               {/* Row 1 */}
               <div className="grid grid-cols-4 gap-4">
                  <div className="col-span-2">
                     <SkeletonElement className="h-4 w-1/4 mb-2" />
                     <SkeletonElement className="h-10 w-full" />
                  </div>
                  <div className="col-span-1">
                     <SkeletonElement className="h-4 w-1/2 mb-2" />
                     <SkeletonElement className="h-10 w-full" />
                  </div>
               </div>

               {/* Row 2 */}
               <div className="grid grid-cols-4 gap-4">
                  <div className="col-span-1">
                     <SkeletonElement className="h-4 w-1/2 mb-2" />
                     <SkeletonElement className="h-10 w-full" />
                  </div>
                  <div className="col-span-1">
                     <SkeletonElement className="h-4 w-1/3 mb-2" />
                     <SkeletonElement className="h-10 w-full" />
                  </div>
               </div>

               {/* Row 3 */}
               <div className="grid grid-cols-6 gap-4">
                  <div className="col-span-2">
                     <SkeletonElement className="h-4 w-1/4 mb-2" />
                     <SkeletonElement className="h-10 w-full" />
                  </div>
                  <div className="col-span-1">
                     <SkeletonElement className="h-4 w-1/2 mb-2" />
                     <SkeletonElement className="h-10 w-full" />
                  </div>
               </div>
            </div>

            {/* Action Buttons Skeleton */}
            <div className="flex justify-end gap-4 mt-8">
               <SkeletonElement className="h-10 w-24" />
               <SkeletonElement className="h-10 w-24" />
            </div>
         </div>
      </FormStep>
   );
};
