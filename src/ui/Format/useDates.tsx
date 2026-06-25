import dayjs from "dayjs";

export type FormatDateOptions = {
  format?: string;
};

export default function useDates(): (
  date?: Date | string | null,
  options?: FormatDateOptions,
) => string | null {
  return (date, options = {}) => {
    const { format = "L" } = options;
    return date ? dayjs(date).locale("en-gb").format(format) : null;
  };
}
