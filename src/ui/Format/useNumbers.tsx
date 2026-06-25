import { useIntl, type FormatNumberOptions } from "react-intl";

const useNumbers = (
  options: FormatNumberOptions = { style: "decimal" },
): ((value: number | string | null | undefined) => string | null) => {
  const intl = useIntl();

  return (value) => {
    const numericValue =
      typeof value === "string" ? parseFloat(value) : (value ?? null);

    if (numericValue === null || Number.isNaN(numericValue)) return null;

    return intl.formatNumber(numericValue, options);
  };
};

export default useNumbers;
