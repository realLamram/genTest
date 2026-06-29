import { z } from "zod";

export default async function zodValidation(
  schema: z.ZodSchema,
  input: any,
): Promise<{
  isValid: boolean;
  errorPaths?: string[];
  errorMessages?: string[];
}> {
  const result = await schema.safeParseAsync(input);

  if (result.success) {
    return { isValid: true };
  }

  const errorPaths: string[] = [];
  const errorMessages: string[] = [];

  result.error.issues.forEach((issue) => {
    errorPaths.push(issue.path.join("."));
    errorMessages.push(issue.message);
  });

  return {
    isValid: false,
    errorPaths,
    errorMessages,
  };
}
