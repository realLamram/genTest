import {
  type Fields,
  FieldType,
  type HeadCell,
  type SelectedColumnsProps,
} from "../../ui";
import { type Event } from "../../mockData";

export const EventFields = (
  selectedColumns?: SelectedColumnsProps,
): Fields<Event> => {
  const allFields = [
    { cell: "date", type: FieldType.DATE, sx: { width: "5%" } },
    {
      cell: "title",
      sx: { width: "25%", pr: 0 },
    },
    {
      cell: "category",
      sx: { width: "15%", pr: 0 },
    },
    {
      cell: "status",
      ifNotValue: "—",
      sx: { width: "5%" },
    },
  ];

  const result = !selectedColumns
    ? allFields
    : allFields.filter((field) => {
        const key = field.cell as keyof Event;
        const column = selectedColumns?.[key as keyof typeof selectedColumns];
        return (
          column &&
          typeof column === "object" &&
          "visibility" in column &&
          column.visibility !== false
        );
      });

  return result;
};

export const EventHeadCells = (
  selectedColumns?: SelectedColumnsProps,
): HeadCell<Event>[] => {
  const allHeadCells: HeadCell<Event>[] = [
    { id: "date", disablePadding: true, label: "Date" },
    { id: "title", label: "Title" },
    { id: "category", label: "Category" },
    {
      id: "status",
      label: "Status",
    },
  ];
  return allHeadCells.filter((cell) => {
    const visibility =
      selectedColumns?.[cell.id as keyof typeof selectedColumns] &&
      "visibility" in selectedColumns[cell.id as keyof typeof selectedColumns]
        ? (
            selectedColumns[
              cell.id as keyof typeof selectedColumns
            ] as unknown as {
              visibility: boolean;
            }
          ).visibility
        : undefined;
    return visibility !== false;
  });
};
