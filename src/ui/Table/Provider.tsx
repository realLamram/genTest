import React, {
  type Dispatch,
  type ReactElement,
  type SetStateAction,
} from "react";
import TableContext, { type TableContextType } from "./Context";
import { type Fields, type HeadCell, type Order } from "./types";

export type TableProviderProps<T> = React.PropsWithChildren & {
  data: T[] | null | undefined;
  fetching: boolean;
  error?: boolean;
  errorMessage?: string;
  headCells: HeadCell<T>[];
  fields: Fields<T>;
  actions?: React.ReactNode;
  order: Order;
  setOrder: Dispatch<SetStateAction<Order>>;
  orderBy: keyof T;
  setOrderBy: Dispatch<SetStateAction<keyof T>>;
  page?: number;
  setPage?: Dispatch<SetStateAction<number>>;
  count?: number;
  noSorting?: boolean;
  noDataMessage?: string;
};

export default function TableProvider<T>(
  props: TableProviderProps<T>,
): ReactElement {
  const {
    data,
    fetching,
    error,
    errorMessage,
    headCells,
    fields,
    actions,
    count,
    order,
    orderBy,
    setOrder,
    setOrderBy,
    page,
    setPage,
    noSorting,
    noDataMessage,
  } = props;

  return (
    <TableContext.Provider
      value={
        {
          data: data ?? [],
          fetching,
          error,
          errorMessage,
          headCells,
          fields,
          actions,
          page,
          setPage,
          order,
          setOrder,
          orderBy,
          setOrderBy,
          count,
          noSorting,
          noDataMessage,
        } as TableContextType<T>
      }
    >
      {props.children}
    </TableContext.Provider>
  );
}
