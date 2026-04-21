import React from "react";

interface FormStepProps {
   children: React.ReactNode;
   className?: string;
}

const FormStep: React.FC<FormStepProps> = ({ children, className }) => {
   return (
      <React.Fragment>
         <div
            className={`w-full rounded-lg border border-[var(--md-sys-color-outline-variant)] bg-[var(--md-sys-color-surface-bright)] p-6 shadow-md ${className}`}
         >
            <main className="col-span-10">{children}</main>
         </div>
      </React.Fragment>
   );
};

export default FormStep;
