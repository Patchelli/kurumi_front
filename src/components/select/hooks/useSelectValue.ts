type ItemsType = {
   value: any;
   label: string;
};

export const useSelectValue = (items?: ItemsType[]) => {
   const handleSelectValue = (
      value: any,
      onChange: (...event: any[]) => void,
      onSelect?: (value: any) => void,
      closeList?: () => void
   ) => {
      onSelect?.(value);
      onChange(value);
      closeList?.();
   };

   const getSelectedLabel = (value: any, placeholder?: string) => {
      const selected = items?.find((item) => item.value === value)?.label;
      return selected ?? placeholder ?? "Selecione";
   };

   return {
      handleSelectValue,
      getSelectedLabel,
   };
};
