import { useAppSelector } from "../../../@libs/redux/store";
import LoadingGif from "@assets/loading-gif.gif";

const Loading = ({ isLoading = false }: { isLoading?: boolean }) => {
   const { isLoading: isLoadingRedux } = useAppSelector(
      (state) => state.loading
   );

   return (
      (isLoading || isLoadingRedux) && (
         <div
            className="w-full h-full fixed top-0 left-0 flex justify-center items-center bg-white opacity-90 z-[999]"
            id="loading"
         >
            <img src={LoadingGif || "/placeholder.svg"} alt="" />
         </div>
      )
   );
};

export default Loading;
