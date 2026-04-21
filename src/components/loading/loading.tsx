import { useAppSelector } from "../../../@libs/redux/store";
import LoadingGif from "@assets/loading-gif.gif";

const Loading = ({ isLoading = false }: { isLoading?: boolean }) => {
   const { isLoading: isLoadingRedux } = useAppSelector(
      (state) => state.loading
   );

   return (
      (isLoading || isLoadingRedux) && (
         <div
            className="fixed left-0 top-0 z-[999] flex h-full w-full items-center justify-center bg-[var(--md-sys-color-surface)]/95"
            id="loading"
         >
            <img src={LoadingGif || "/placeholder.svg"} alt="" />
         </div>
      )
   );
};

export default Loading;
