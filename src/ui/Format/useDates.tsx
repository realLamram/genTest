import { useCallback } from "react";
import dayjs from "dayjs";
import type { FormatDateOptions } from "react-intl";

export default function useDates() {
  return useCallback(
    (date: Date | string | null = null, options: FormatDateOptions = {}) => {
      const { format = "L" } = options;
      if (!date) return null;
      return dayjs(date).locale("cs").format(format); // Použijte 'cs' nebo dle potřeby
    },
    [],
  );
}
