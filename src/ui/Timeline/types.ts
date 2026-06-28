import { type Event } from "../../mockData";

export type TimelineGroup = [string, Event[]];
export type TimelineFocus = [number, number] | null;
export type PendingFocus = "first-day" | "last-day";
export type TimelineCategoryColor = {
  border: string;
  chipBg: string;
  chipColor: string;
  main: string;
  softBg: string;
};
