import { useAppSelector } from "../../../@libs/redux/store";
import React from "react";

const FooterActionMobile: React.FC = () => {
   const { options } = useAppSelector((state) => state.footerActionMobile);

   if (options.length === 0) {
      return null;
   }

   return (
      <div className="fixed bottom-0 left-0 w-full h-16 bg-white border-t border-[#d8d8d8] flex justify-between items-center px-4 py-3 z-[1000] md:hidden">
         {options.map((option) => {
            const baseClasses =
               "h-full px-[0.6rem] rounded flex items-center justify-center gap-2 cursor-pointer hover:opacity-80";
            const styleClasses =
               option.style === 1
                  ? "bg-white border border-[#6C2673] text-[#6C2673] hover:bg-[#6C2673] hover:text-white transition"
                  : option.style === 2
                    ? "bg-[#7E2D86] border border-[#7E2D86] text-white hover:bg-white hover:text-[#7E2D86] transition"
                    : option.style === 3
                      ? "bg-white border border-[#6C2673] text-[#6C2673] hover:bg-[#6C2673] hover:text-white transition"
                      : "bg-white border border-black text-neutral-900";

            return (
               <button
                  key={option.id}
                  onClick={option.action}
                  className={`${baseClasses} ${styleClasses}`}
               >
                  <span className="text-[24px]">{option.icon}</span>
               </button>
            );
         })}
      </div>
   );
};

export default FooterActionMobile;
