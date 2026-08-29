import { useNavigate } from "react-router-dom";

const CONCURSOS_LOGIN_URL = "https://concursos.okurumi.com.br/entrar";

export const usePublicIndexController = () => {
  const navigate = useNavigate();

  return {
    onGoToKurumi: () => navigate("/login"),
    concursosLoginUrl: CONCURSOS_LOGIN_URL,
  };
};
