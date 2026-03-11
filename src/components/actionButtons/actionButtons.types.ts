import { ReactNode } from "react";

export interface ActionButtonsProps {
   onSubmit: () => Promise<unknown>;
   onBack?: () => void;
   onNext?: () => void;
   disableNext?: boolean;
   disableSave?: boolean;
   disableBack?: boolean;
   children?: ReactNode;
}
