import { createContext } from "react";
import { z } from "zod";

export type ErrorProps = {
  [key: string]: {
    path: string;
    msg?: string;
  };
} | undefined;

export type ValidationProps<TData = Record<string, unknown>> = {
  isValid: boolean;
  errorPaths?: string[];
  errorMessages?: string[];
  errors?: ErrorProps;
  response?: TData;
};

export type ValidationContextType = {
  setInput: ({ name, value }: { name: string; value: any }) => void;
  validation: (schema: z.ZodSchema, input: any) => Promise<ValidationProps>;
};

const ValidationContext = createContext<ValidationContextType>({} as ValidationContextType);

export default ValidationContext;