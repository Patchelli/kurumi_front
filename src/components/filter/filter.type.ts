export type TOptionItemType = {
   value: any;
   label: string;
   type?:
      | "select"
      | "input"
      | "multiSelect"
      | "inputDate"
      | "select"
      | "selectTwoIcons";
};

export type TOptionParams = {
   name: string;
   size?: number;
   label: string;
   fixed?: boolean;
   items?: TOptionItemType[];
   initialValue?: any;
   type?:
      | "select"
      | "input"
      | "multiSelect"
      | "inputDate"
      | "select"
      | "selectTwoIcons";
   disabled?: boolean;
};

export type TFilterPropsTypes = {
   options: TOptionParams[];
   onFilter: (values: any) => void;
   withUrlParams?: boolean;
   itemsGrid?: number;
   cyTestName?: string;
   selectDynamicItems?: any[];
};

export type TFilterForm = {
   options: TOptionParams[];
   selectedOptions: string[];
};
