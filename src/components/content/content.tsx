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
      <div className="m3-surface-card w-full p-6 flex flex-col gap-6">
         {children}
      </div>
   );
}
