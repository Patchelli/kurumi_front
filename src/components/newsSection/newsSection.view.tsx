import React from "react";
import { useNewsSectionController } from "./newsSection.controller";
import { SpinnerLoading } from "../spinnerLoading/spinnerLoading";

export const NewsSectionView = ({
   news,
   loading,
}: ReturnType<typeof useNewsSectionController>) => {
   if (loading) {
      return (
         <div className="w-64 h-full flex items-center justify-center p-4 bg-[#F7F7F7] border border-[#CCCCCC] rounded-lg">
            <SpinnerLoading />
         </div>
      );
   }

   return (
      <div className="w-64 p-4 bg-[#F7F7F7] border border-[#CCCCCC] rounded-lg flex flex-col gap-6">
         <h2 className="text-lg font-bold text-[rgba(0,0,0,0.87)]">Notícias</h2>
         <div className="flex flex-col gap-4">
            {news.map((item, index) => (
               <a
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col gap-2 no-underline"
               >
                  {item.imageUrl && (
                     <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-32 object-cover rounded"
                     />
                  )}
                  <p className="text-sm text-[rgba(0,0,0,0.87)] m-0">
                     {item.title}
                  </p>
               </a>
            ))}
         </div>
      </div>
   );
};
