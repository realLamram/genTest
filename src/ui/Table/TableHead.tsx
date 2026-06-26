import {
  Box,
  TableHead as MuiTableHead,
  TableCell,
  TableRow,
  TableSortLabel,
} from "@mui/material";
import { visuallyHidden } from "@mui/utils";
import useTableContext from "./useTableContext";

export default function TableHead<T>() {
  const {
    actions,
    noSorting,
    headCells = [],
    order,
    setOrder,
    orderBy,
    setOrderBy,
  } = useTableContext<T>();

  const onRequestSort = (_: React.MouseEvent<unknown>, property: keyof T) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const createSortHandler =
    (property: keyof T) => (event: React.MouseEvent<unknown>) => {
      onRequestSort(event, property);
    };

  return (
    <MuiTableHead
      sx={{
        backgroundColor: "grey.100",
        borderBottom: "2px solid",
        borderColor: "divider",
      }}
    >
      <TableRow>
        {headCells.map((headCell) => (
          <TableCell
            key={headCell.label}
            align={headCell.numeric ? "right" : "left"}
            sx={{
              fontWeight: 700,
              color: "text.primary",
              ...headCell.sx,
            }}
          >
            {headCell?.sortable === false || noSorting ? (
              headCell.label
            ) : (
              <TableSortLabel
                active={orderBy === headCell.id}
                direction={orderBy === headCell.id ? order : "asc"}
                onClick={createSortHandler(headCell.id as keyof T)}
                sx={{
                  fontWeight: 700,
                  "& .MuiTableSortLabel-icon": {
                    color: "text.secondary",
                  },
                  "&.Mui-active": {
                    color: "text.primary",
                  },
                }}
              >
                {headCell.label}

                {orderBy === headCell.id ? (
                  <Box component="span" sx={visuallyHidden}>
                    {order === "desc"
                      ? "sorted descending"
                      : "sorted ascending"}
                  </Box>
                ) : null}
              </TableSortLabel>
            )}
          </TableCell>
        ))}
        {actions && <TableCell sx={{ width: "5%" }} />}
      </TableRow>
    </MuiTableHead>
  );
}
