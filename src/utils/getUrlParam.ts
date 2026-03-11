export const getUrlParam = (param: string) => {
   // Corrige a URL para lidar com multiplos parametros que usam ? como separador
   const url = window.location.href;
   const fixedUrl = url.replace(/\?/g, (match, index) =>
      index === url.indexOf("?") ? match : "&"
   );

   // Cria URLSearchParams com a string de consulta corrigida
   const queryString = fixedUrl.split("?")[1] || "";
   const urlSearchParams = new URLSearchParams(queryString);

   // Retorna o valor do parametro ou string vazia
   const paramValue = urlSearchParams.get(param);
   return paramValue || "";
};
