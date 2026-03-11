import LoginView from "./login.view";
import { UseFormController } from "./login.controller";

export default function Login() {
   const c = UseFormController();
   return <LoginView {...c} />;
}
