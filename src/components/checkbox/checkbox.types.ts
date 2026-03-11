import type { EMask } from "@enums/EMask";
import type { ReactElement } from "react";

export type CheckboxTypes = {
  control: any;
  name: string;
  errors: any;
  label?: string;
  mandatory?: boolean;
  disabled?: boolean;
  height?: string;
  onChange?: (event: any) => void;
  value: string | number | boolean;
  id?: string;
};
