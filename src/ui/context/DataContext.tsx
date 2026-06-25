import { createContext } from "react";

// export type DataContextType = {
//   data: any[];
//   setData: Dispatch<SetStateAction<any>>;
// };

export type DataContextType<T> = {
  data: T;
  setData: (data: T) => void;
  // type?: string;
};

const DataContext = createContext<DataContextType<any>>({} as DataContextType<any>);

export default DataContext;
