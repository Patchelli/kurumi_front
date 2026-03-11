import type { ReactElement } from "react";

export type ButtonTypes = {
  onClick?: () => void;
  description: string;
  type?: "button" | "submit";
  maxWidth?: string;
  className?: string;
  maxHeight?: string;
  style?:
    | "primary"
    | "primary-outline"
    | "secondary"
    | "secondary-outline"
    | "tertiary"
    | "tertiary-outline";
  icon?: ReactElement;
  id?: string;
  disabled?: boolean;
};
