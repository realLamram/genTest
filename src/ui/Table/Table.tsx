import {
  Box,
  Table as MuiTable,
  TableCell as MuiTableCell,
  type TableProps as MuiTableProps,
  Paper,
  type PaperProps,
  Skeleton,
  TableBody,
  TableContainer,
  TableRow,
  Typography,
} from "@mui/material";
import { type ReactElement } from "react";
import TableCell from "./TableCell";
import TableHead from "./TableHead";
import useTableContext from "./useTableContext";
import { DataProvider } from "../context";
import type { Field } from "./types";

type WithId = {
  id: number | string;
};

export type TableProps = MuiTableProps & {
  paperProps?: PaperProps;
};

export default function Table<T extends WithId>(
  props: TableProps,
): ReactElement {
  const { paperProps, ...other } = props;

  const {
    fetching,
    error,
    errorMessage,
    actions,
    data = [],
    fields = [],
    noDataMessage,
  } = useTableContext<T>();

  return (
    <Box sx={{ width: "100%" }}>
      <TableContainer component={Paper} {...paperProps}>
        <MuiTable {...other}>
          <TableHead<T> />
          <TableBody>
            {error ? (
              <TableRow hover>
                <MuiTableCell
                  width={"100%"}
                  colSpan={fields.length + (actions ? 1 : 0)}
                >
                  <Typography
                    role="alert"
                    variant="subtitle1"
                    sx={{ p: 1 }}
                    color="error"
                  >
                    {errorMessage ?? "Unable to load records"}
                  </Typography>
                </MuiTableCell>
              </TableRow>
            ) : fetching ? (
              Array.from({ length: 10 }).map((_, idx) => (
                <TableRow key={idx}>
                  {fields.map((field: Field<T>, idx: number) => (
                    <MuiTableCell
                      key={idx}
                      align={field.type === "number" ? "right" : "left"}
                      {...{ sx: field.sx }}
                    >
                      <Skeleton key={idx} variant="rounded" height={30} />
                    </MuiTableCell>
                  ))}
                  {actions && (
                    <MuiTableCell sx={{ width: "5%" }} align="right">
                      {actions}
                    </MuiTableCell>
                  )}
                </TableRow>
              ))
            ) : data.length === 0 ? (
              <TableRow hover>
                <MuiTableCell
                  width={"100%"}
                  colSpan={fields.length + (actions ? 1 : 0)}
                >
                  <Typography
                    variant="subtitle1"
                    sx={{ p: 1 }}
                    color="text.secondary"
                  >
                    {noDataMessage ? noDataMessage : "No records found"}
                  </Typography>
                </MuiTableCell>
              </TableRow>
            ) : (
              data.map((row: T, idx: number) => (
                <DataProvider<T> data={row} key={`${row.id ?? idx}`}>
                  <TableRow key={`${row.id ?? idx}_row`} hover>
                    {fields.map((field: Field<T>, idx: number) => {
                      return (
                        <TableCell<T>
                          key={`${row.id ?? idx}${idx}_cell`}
                          field={field}
                          idx={idx}
                          row={row}
                        />
                      );
                    })}
                    {actions && (
                      <MuiTableCell sx={{ width: "5%" }} align="right">
                        {actions}
                      </MuiTableCell>
                    )}
                  </TableRow>
                </DataProvider>
              ))
            )}
          </TableBody>
        </MuiTable>
      </TableContainer>
    </Box>
  );
}
