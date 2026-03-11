import type { ItemsType } from "../../inputAutoComplete/inputAutoComplete.types";
import type { ReactElement } from "react";

export type InputTypes = {
   disabled?: boolean;
   placeholder?: string;
   type?: string;
   maxLength?: number;
   height?: string;
   iconRight?: ReactElement;
   items: ItemsType[];
   setInputText: (value: string) => void;
   setOpenList: (value: boolean) => void;
   inputText: string;
   handleOnChange: (value: string, onChange: (event: any) => void) => void;
   onChange: (event: any) => void;
   hookValue: string;
   id?: string;
};
