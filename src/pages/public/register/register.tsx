import RegisterView from "./register.view";
import { useRegisterController } from "./register.controller";

export default function Register() {
  const c = useRegisterController();
  return <RegisterView {...c} />;
}

