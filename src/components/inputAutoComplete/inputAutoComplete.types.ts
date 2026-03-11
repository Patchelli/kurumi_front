import type { ReactElement } from "react";

export type ItemsType = {
  value: any;
  label: string;
};

export type InputTypes = {
  control: any;
  name: string;
  errors: any;
  label?: string;
  mandatory?: boolean;
  disabled?: boolean;
  placeholder?: string;
  type?: string;
  maxLength?: number;
  height?: string;
  iconRight?: ReactElement;
  items: ItemsType[];
  onChangeProps: (event: any) => void;
  inputValueProps?: string;
  direction?: number | EDirection;
  id?: string;
  onSelect?: () => void;
};

export enum EDirection {
  BOTTOM = 1,
  TOP = 2,
}

export enum EInputChangeValue {
  EMPTY = "empty",
  CLEAR = "clear",
}
