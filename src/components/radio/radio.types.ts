import { Control, FieldPath, FieldValues } from "react-hook-form";

export interface IRadioOption {
   label: string;
   value: string | number | boolean;
   id: string;
}

export interface IRadioGroupProps<
   TFieldValues extends FieldValues = FieldValues,
   TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> {
   label: string;
   title?: string;
   name: TName;
   control: Control<TFieldValues>;
   options: IRadioOption[];
   required?: boolean;
   error?: string;
   disabled?: boolean;
   className?: string;
   radioClassName?: string;
   labelClassName?: string;
   optionClassName?: string;
   containerClassName?: string;
   onChange?: (value: unknown) => void;
}
