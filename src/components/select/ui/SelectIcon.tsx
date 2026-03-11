import type { ReactElement } from "react";

interface SelectIconProps {
   icon: ReactElement;
   position: "left" | "right";
   hasLabel?: boolean;
   onClick?: () => void;
}

export const SelectIcon = ({
   icon,
   position,
   hasLabel,
   onClick,
}: SelectIconProps) => {
   const getPositionClasses = () => {
      const baseClasses = "text-2xl absolute rounded-[0.7em] z-10";
      const topClass = hasLabel ? "top-[2rem]" : "top-[0.8rem]";

      switch (position) {
         case "left":
            return `${baseClasses} left-2 ${topClass}`;
         case "right":
            return `${baseClasses} right-9 ${hasLabel ? "top-[2.5rem]" : "top-[0.8rem]"}`;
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
