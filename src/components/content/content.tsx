import { FormStepSkeleton } from "../formStepSkeleton/FormStepSkeleton";

export default function Content({
   children,
   isLoading,
}: {
   children: React.ReactNode;
   isLoading?: boolean;
}) {
   return isLoading ? (
      <FormStepSkeleton />
   ) : (
      <div className="m3-surface-card flex w-full flex-col gap-6 p-4 sm:p-6">
         {children}
      </div>
   );
}
