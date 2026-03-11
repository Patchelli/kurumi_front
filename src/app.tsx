import RoutesComponent from "./routes/routes";
import { HelmetProvider } from "react-helmet-async";
import PwaInstallToast from "./hooks/PwaInstallToast";

function App() {
  return (
    <HelmetProvider>
      <PwaInstallToast />
      <RoutesComponent />
    </HelmetProvider>
  );
}

export default App;
