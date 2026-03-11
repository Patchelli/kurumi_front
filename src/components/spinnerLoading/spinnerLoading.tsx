import React from "react";
import spinnerGif from "../../assets/spinner-loading.gif";

export const SpinnerLoading: React.FC = () => {
   return (
      <div className="flex items-center justify-center">
         <img src={spinnerGif} alt="Loading..." style={{ width: "50px" }} />
      </div>
   );
};
