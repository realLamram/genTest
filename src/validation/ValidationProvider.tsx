import { type PropsWithChildren, type ReactElement } from "react";
import { z } from "zod";
import ValidationContext, {
  type ErrorProps,
  type ValidationProps,
} from "./ValidationContext";
import zodValidation from "./zodValidation"; // Import your new zod utility

export type ValidationProviderProps = PropsWithChildren;

export default function ValidationProvider({
  children,
}: ValidationProviderProps): ReactElement {
  const setInput = ({ name, value }: { name: string; value: any }) => {
    // Implement state management for your inputs here

    console.log(`Setting ${name} to ${value}`);
  };

  const validation = async (
    schema: z.ZodSchema,
    input: { [key: string]: any },
  ): Promise<ValidationProps> => {
    const { isValid, errorPaths, errorMessages } = await zodValidation(
      schema,
      input,
    );

    const errors: ErrorProps = errorPaths?.reduce<NonNullable<ErrorProps>>(
      (acc, path, index) => {
        acc[path] = {
          path: path,
          msg: errorMessages?.[index],
        };
        return acc;
      },
      {},
    );

    return { isValid, errors, errorPaths, errorMessages };
  };

  return (
    <ValidationContext.Provider value={{ setInput, validation }}>
      {children}
    </ValidationContext.Provider>
  );
}
