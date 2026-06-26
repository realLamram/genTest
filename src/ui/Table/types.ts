import { type SxProps } from "@mui/material";

export type Data = {
  [x: string]: any;
};

export type Align = "left" | "center" | "right";
export type Order = "asc" | "desc";

type BaseProps = {
  path: string;
  value: string;
};

export type HeadCell<T> = {
  id: keyof T;
  label: string;
  disablePadding?: boolean;
  numeric?: boolean;
  child?: keyof T;
  sortable?: boolean;
  sx?: SxProps;
};

export const FieldType = {
  STRING: "string",
  DATE: "date",
  NUMBER: "number",
  BOOLEAN: "boolean",
} as const;

export type FieldType = (typeof FieldType)[keyof typeof FieldType];

export type Field<T> = {
  cell: string;
  child?: keyof T;
  type?: FieldType;
  ifNotValue?: string; //NOTE: only for FieldType.Number and default
  align?: Align;
  link?: {
    base?: string | BaseProps[];
    match?: keyof T;
    cell?: string;
    child?: keyof T;
    paramPref?: string;
    param?: string;
  };
  startAdornment?: { child?: keyof T; cell?: string; symbol?: string };
  endAdornment?: { child?: keyof T; cell?: string; symbol?: string };
  sx?: SxProps;
  fn?: (text?: string | null, args?: unknown) => string | undefined | null;
  // actions?: ReactElement;
};
export type Fields<T> = Field<T>[];

export type ColumnConfig = {
  visibility?: boolean;
  label?: string;
};

export type SelectedColumnsProps = Record<string, ColumnConfig> | null;
