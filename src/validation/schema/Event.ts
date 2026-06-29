import { z } from "zod";
import { Categories, Statuses } from "../../mockData";

const requiredField = "Required field";
const invalidDate = "Enter a valid date";

export const eventNew = z.object({
  title: z.string().min(1, requiredField),
  date: z
    .string()
    .min(1, requiredField)
    .refine((value) => {
      const timestamp = Date.parse(value);
      if (Number.isNaN(timestamp)) return false;

      return new Date(timestamp).toISOString().slice(0, 10) === value;
    }, invalidDate),
  category: z
    .enum(Categories)
    .catch(Categories[0])
    .refine(() => true, { message: requiredField }),
  status: z
    .enum(Statuses)
    .catch(Statuses[0])
    .refine(() => true, { message: requiredField }),
  description: z.string().optional(),
});

export type EventInput = z.infer<typeof eventNew>;
