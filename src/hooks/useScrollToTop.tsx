import { useCallback } from "react";

/**
 * @description Hook customizado que provê uma função para rolar a tela para o topo.
 * @returns Retorna um objeto com a função `scrollToTop`.
 */
export const useScrollToTop = () => {
   const scrollToTop = useCallback(() => {
      try {
         window.scroll({
            top: 0,
            left: 0,
            behavior: "smooth",
         });
      } catch (error) {
         // Fallback para navegadores que não suportam 'behavior: smooth'
         window.scrollTo(0, 0);
      }
   }, []);

   return { scrollToTop };
};
