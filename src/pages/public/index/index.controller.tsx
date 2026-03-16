import { useNavigate } from "react-router-dom";

export const usePublicIndexController = () => {
  const navigate = useNavigate();

  const onGoToLogin = () => {
    navigate("/login");
  };

  const onGoToRegister = () => {
    navigate("/register");
  };

  return {
    onGoToLogin,
    onGoToRegister,
  };
};
