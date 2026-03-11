import { getUrlParam } from "@src/utils/getUrlParam";
import { IHeaderStep } from "./headerStep.types";

const HeaderStep = ({ title, subtitle }: IHeaderStep) => {
   return (
      <header className="w-full flex flex-col gap-3 pb-5">
         <div className="flex flex-row justify-between">
            <div>
               <div className="flex flex-row items-center">
                  <h2
                     id="title"
                     className="font-roboto font-bold  text-[1.1rem] tracking-normal text-primary-700"
                  >
                     {title}
                  </h2>
               </div>
            </div>
            <div className="flex flex-row items-center gap-2">
               <div className="flex bg-neutral-200 px-3 py-1 rounded-md text-[0.875rem]">
                  Passo {getUrlParam("step")} de 21
               </div>
            </div>
         </div>
         <div className="w-full h-[1px] bg-gray-200"></div>
         <h3 className="font-roboto font-normal text-[0.875rem] leading-[100%] text-gray-500">
            {subtitle}
         </h3>
      </header>
   );
};

export default HeaderStep;
