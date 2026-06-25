import { useContext } from "react";
import TableContext from "./Context";

export default function useTableContext<Data>() {
  const context = useContext(TableContext);
  return context;
}
