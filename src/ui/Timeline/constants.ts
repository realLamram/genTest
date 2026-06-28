import { type Event } from "../../mockData";
import { type TimelineCategoryColor } from "./types";

export const DAYS_PER_PAGE = 3;

export const CATEGORY_COLORS: Record<Event["category"], TimelineCategoryColor> =
  {
    Meeting: {
      main: "#2563eb",
      border: "#93c5fd",
      softBg: "#eff6ff",
      chipBg: "#dbeafe",
      chipColor: "#1e40af",
    },
    Deadline: {
      main: "#dc2626",
      border: "#fca5a5",
      softBg: "#fef2f2",
      chipBg: "#fee2e2",
      chipColor: "#991b1b",
    },
    Task: {
      main: "#16a34a",
      border: "#86efac",
      softBg: "#f0fdf4",
      chipBg: "#dcfce7",
      chipColor: "#166534",
    },
  };
