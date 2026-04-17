import ReactDOM from "react-dom/client";
import "./globals.css";
import "react-toastify/dist/ReactToastify.css";
import "./i18n";
import i18n from "i18next";
import { Provider } from "react-redux";
import store from "../@libs/redux/store";
import App from "./app";
import { ToastContainer } from "react-toastify";
import { getTokenLanguage } from "@src/utils/localStorageProperty";
import { initializeTheme } from "@src/utils/theme";

async function bootstrap() {
  initializeTheme();

  const lang = getTokenLanguage();

  await i18n.changeLanguage(lang);
  localStorage.setItem("i18nextLng", lang);

  ReactDOM.createRoot(document.getElementById("root")!).render(
    <Provider store={store}>
      <App />
      <ToastContainer
        position="top-center"
        newestOnTop
        theme="colored"
        style={{ zIndex: 2147483647 }}
      />
    </Provider>
  );
}

bootstrap();
