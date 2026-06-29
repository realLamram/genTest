import { type Dispatch, type SetStateAction, createContext } from "react";
import { type Fields, type HeadCell, type Order } from "./types";

export type TableContextType<T> = {
  headCells: HeadCell<T>[];
  fields: Fields<T>;
  data: T[];
  page: number;
  fetching: boolean;
  error?: boolean;
  errorMessage?: string;
  setPage: Dispatch<SetStateAction<number>>;
  count: number;
  setData: (data: Partial<T>) => void;
  actions?: React.ReactNode;
  order: Order;
  setOrder: Dispatch<SetStateAction<Order>>;
  orderBy: keyof T;
  setOrderBy: Dispatch<SetStateAction<keyof T>>;
  filter?: Record<string, any> | null;
  setFilter?: Dispatch<SetStateAction<Record<keyof T, any>>>;
  noSorting?: boolean;
  noDataMessage?: string;
};

const TableContext = createContext<TableContextType<any>>(
  {} as TableContextType<any>,
);

export default TableContext;
