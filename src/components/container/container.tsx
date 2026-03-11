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
            className={`m3-page-shell container max-w-[100%] min-h-screen flex flex-col items-start justify-start px-5 py-8 mr-0 ${className} lg:ml-20 lg:max-w-[95%] lg:px-10`}
         >
            {children}
         </div>
      </React.Fragment>
   );
};

export default Container;
