import React, { type ReactElement, useEffect, useState } from "react";
import DataContext from "./DataContext";
import { type Data } from "../Table/types";
// import { Data, useData } from "./utils";
// import { ComponentParams } from "../Component";

export type DataProviderProps<T> = React.PropsWithChildren & {
  data: T;
};

export default function DataProvider<T extends Data>(
  props: DataProviderProps<T>,
): ReactElement {
  const [data, setValue] = useState<T | null>(props.data);
  const setData = (newData: T): void => {
    !newData || Object.keys(newData).length === 0
      ? setValue({} as T)
      : setValue({ ...data, ...newData });
  };

  useEffect(() => {
    setValue(props.data);
  }, [props.data]);
  return (
    <DataContext.Provider value={{ data, setData }}>
      {props.children}
    </DataContext.Provider>
  );
}
