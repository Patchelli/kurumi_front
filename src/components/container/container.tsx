import React from "react";
import Sidebar from "@components/sidebar/sidebar";

interface ContainerProps {
   children: React.ReactNode;
   className?: string;
}

const Container: React.FC<ContainerProps> = ({ children, className }) => {
   return (
      <React.Fragment>
         <Sidebar />
         <div
            className={`m3-page-shell mr-0 flex min-h-screen w-full flex-col items-start justify-start px-3 py-4 sm:px-4 sm:py-6 lg:ml-20 lg:max-w-[95%] lg:px-10 lg:py-8 ${className}`}
         >
            {children}
         </div>
      </React.Fragment>
   );
};

export default Container;
