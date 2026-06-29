import { type Event } from "../../mockData";

export const PAGE_SIZE = 10;

export const EVENT_ORDER_FIELDS: (keyof Event)[] = [
  "date",
  "title",
  "category",
  "status",
];
