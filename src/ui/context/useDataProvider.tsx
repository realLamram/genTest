import { useContext } from "react";
import DataContext from "./DataContext";

export default function useDataProvider<T>() {
  const context = useContext(DataContext);
  return context;
}
