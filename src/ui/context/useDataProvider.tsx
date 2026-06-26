import { useContext } from "react";
import DataContext, { type DataContextType } from "./DataContext";

export default function useDataProvider<T>() {
  const context = useContext(DataContext);
  return context as DataContextType<T>;
}
