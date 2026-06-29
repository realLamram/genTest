import React, { type ReactElement, useMemo, useState } from "react";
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
  const [dataPatch, setDataPatch] = useState<Partial<T> | null>(null);
  const data = useMemo(
    () => ({ ...props.data, ...dataPatch }) as T,
    [dataPatch, props.data],
  );

  const setData = (newData: T): void => {
    if (!newData || Object.keys(newData).length === 0) {
      setDataPatch({} as Partial<T>);
      return;
    }

    setDataPatch((currentData) => ({ ...currentData, ...newData }));
  };

  return (
    <DataContext.Provider value={{ data, setData }}>
      {props.children}
    </DataContext.Provider>
  );
}
