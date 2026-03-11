import type { ReactElement } from "react";

export type ItemsType = {
  value: any;
  label: string;
  type?: string;
  entityId?: number;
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
  onSelect?: () => void;
  id?: string;
};

export enum EDirection {
  BOTTOM = 1,
  TOP = 2,
}

export enum EInputChangeValue {
  EMPTY = "empty",
  CLEAR = "clear",
}
