import {
  Box,
  TableCell as MuiTableCell,
  type TableCellProps as MuiTableCellProps,
} from "@mui/material";
import { type ReactElement } from "react";
import { type Field } from "./types";
import { Link } from "../Navigation";
import { useDates, useNumbers } from "../Format";

export type TableCellProps<T> = MuiTableCellProps & {
  field: Field<T>;
  idx: number;
  row: T;
};

export default function TableCell<T extends Record<string, unknown>>(
  props: TableCellProps<T>,
) {
  const { field, idx, row } = props;

  const formatNumber = useNumbers();
  const formatDate = useDates();

  const getCell = (field: Field<T> | null, row: any): string | any => {
    if (!field) {
      return "";
    }

    if (field.child) {
      const childRow = row[field.child];
      const newField = { ...field, ...childRow };
      delete newField.child;

      if (childRow?.child) {
        newField.child = childRow.child;
      }

      return childRow ? getCell(newField, childRow) : getCell(null, "");
    }

    let value = row[field.cell];

    if (field?.fn && typeof field.fn === "function") {
      value = field.fn(value);
    }

    switch (field.type) {
      case "boolean": {
        return value ? "Yes" : "No";
      }
      case "date": {
        return formatDate(value) ?? "";
      }
      case "number": {
        const formatted = value ? formatNumber(value) : "NaN";

        const formattedNumber =
          formatted === "NaN" ? (field.ifNotValue ?? "0") : formatted;

        let startAdornment = "";

        if (field.startAdornment) {
          if (field.startAdornment?.symbol) {
            startAdornment = field.startAdornment.symbol;
          } else if (field.startAdornment?.cell) {
            startAdornment =
              row[field.startAdornment.child]?.[field.startAdornment.cell] ??
              row[field.startAdornment.cell];
          }
        }

        let endAdornment = "";

        if (field.endAdornment) {
          if (field.endAdornment?.symbol) {
            endAdornment = field.endAdornment.symbol;
          } else if (field.endAdornment?.cell) {
            endAdornment =
              row[field.endAdornment.child]?.[field.endAdornment.cell] ??
              row[field.endAdornment.cell];
          }
        }

        return `${formatted === "NaN" ? "" : startAdornment} ${formattedNumber} ${formatted === "NaN" ? "" : endAdornment}`.trim();
      }
      default: {
        let start = "";
        if (field.startAdornment) {
          if (field.startAdornment?.symbol) {
            start = field.startAdornment.symbol;
          } else if (field.startAdornment?.cell) {
            start =
              row[field.startAdornment.child]?.[field.startAdornment.cell] ??
              row[field.startAdornment.cell];
          }
        }

        let end = "";

        if (field.endAdornment) {
          if (field.endAdornment?.symbol) {
            end = field.endAdornment.symbol;
          } else if (field.endAdornment?.cell) {
            end =
              row[field.endAdornment.child]?.[field.endAdornment.cell] ??
              row[field.endAdornment.cell];
          }
        }

        const finalValue =
          value !== null && value !== undefined
            ? `${start}${String(value)}${end}`.trim()
            : (field.ifNotValue ?? "");

        return finalValue;
      }
    }
  };

  const Link_ = (props: { row: T }): ReactElement => {
    const { row } = props;

    let linkBase: string | undefined = undefined;

    if (Array.isArray(field.link?.base)) {
      linkBase = String(row?.[field?.link?.match as keyof T]);
      linkBase = field.link.base.find((b: any) => b.value === linkBase)?.path;
    } else {
      linkBase = field.link?.base;
    }

    if (field.link?.param) {
      const paramPref = field.link?.paramPref ?? "filter";
      const paramKey = field.link?.param ?? "paramKey";
      const cellKey = field.link?.cell ?? "cellKey";
      const cellValue = (row as any)[cellKey] ?? "cellValue";
      const param = paramKey
        ? JSON.stringify({ [paramKey]: cellValue })
        : cellValue;
      const encodedParam = encodeURIComponent(param);
      const url = `${linkBase}?${paramPref}=${encodedParam}`;

      return (
        <Link underline="always" sx={{}} url={`${url}`}>
          {getCell(field, row)}
        </Link>
      );
    } else {
      const url = field.link?.child
        ? `${linkBase ? linkBase + "/" : ""}${(row[field.link.child] as Record<string, any>)[field.link.cell ?? ""]}`
        : `${linkBase ? linkBase + "/" : ""}${(row as any)[field.link?.cell ?? ""]}`;
      return (
        <Link underline="always" sx={{}} url={url}>
          {getCell(field, row)}
        </Link>
      );
    }
  };

  const cell = "link" in field ? <Link_ row={row} /> : getCell(field, row);

  return (
    <MuiTableCell
      key={idx}
      align={field.type === "number" ? "right" : "left"}
      sx={{
        ...(field.sx || {}),
      }}
    >
      {field.ifNotValue && !row[field.cell] && field.type === "number" ? (
        <Box sx={{ mr: 1.5 }}>{cell}</Box>
      ) : field.ifNotValue && !row[field.cell] && field.type !== "number" ? (
        <Box sx={{ ml: 2 }}>{cell}</Box>
      ) : (
        cell
      )}
    </MuiTableCell>
  );
}
