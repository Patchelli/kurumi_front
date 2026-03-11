export const getErrorMessage = (name: string, errors: any) => {
   const fieldName = name;
   const [object, property] = fieldName.split(".");

   if (!!property) {
      return errors[object]?.[property];
   }
   return errors[object];
};
