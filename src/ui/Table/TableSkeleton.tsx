import {
  Skeleton,
  Table,
  TableBody,
  TableCell,
  type TableProps,
  TableRow,
} from "@mui/material";
import { type ReactElement } from "react";

export type TableSkeletonProps = TableProps & { cols?: number; rows?: number };

export default function TableSkeleton(props: TableSkeletonProps): ReactElement {
  const { cols = 5, rows = 10, ...other } = props;

  const createArray = (length: number) =>
    Array.from({ length }, (_, index) => index);
  return (
    <Table {...other}>
      <TableBody>
        {createArray(rows).map((key) => (
          <TableRow key={key}>
            {createArray(cols).map((key) => (
              <TableCell key={key}>
                <Skeleton />
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
