import type { ReactElement } from "react";

export const renderIconRight = (
   inputType: string,
   iconRight?: ReactElement,
   iconRightSecondary?: ReactElement
): ReactElement | undefined => {
   if (inputType === "password" && iconRightSecondary) {
      return iconRightSecondary;
   }
   return iconRight;
};
