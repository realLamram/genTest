import { useContext } from "react";
import TableContext, { type TableContextType } from "./Context";

export default function useTableContext<T>() {
  const context = useContext(TableContext);
  return context as TableContextType<T>;
}
