import type { ReactElement } from "react";

interface InputIconProps {
   icon: ReactElement;
   position: "left" | "right" | "rightSecondary";
   hasLabel?: boolean;
   onClick?: () => void;
}

export const InputIcon = ({
   icon,
   position,
   hasLabel,
   onClick,
}: InputIconProps) => {
   const getPositionClasses = () => {
      const baseClasses = "text-2xl absolute rounded-[0.7em] z-10";
      const topClass = hasLabel ? "top-[1.8rem]" : "top-4";

      switch (position) {
         case "left":
            return `${baseClasses} left-3 ${hasLabel ? "top-[.55rem]" : "top-2"}`;
         case "right":
            return `${baseClasses} right-4 ${topClass}`;
         case "rightSecondary":
            return `${baseClasses} right-0 ${hasLabel ? "top-[0.65rem] pr-4" : "top-4"} cursor-pointer`;
         default:
            return baseClasses;
      }
   };

   return (
      <div className={getPositionClasses()} onClick={onClick}>
         {icon}
      </div>
   );
};
