import { createContext } from "react";

export type DataContextType<T> = {
  data: T;
  setData: (data: T) => void;
};

const DataContext = createContext<DataContextType<any>>(
  {} as DataContextType<any>,
);

export default DataContext;
