import { ReactNode } from "react";
import { ButtonTypes } from "../button/button.types";

export interface IHeader {
  title: string;
  subtitle?: string;
  pageRoad?: string[];
  actions?: ButtonTypes[];
  rightExtras?: ReactNode;
}
