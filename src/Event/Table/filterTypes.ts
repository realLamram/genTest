import { type Event } from "../../mockData";

export type EventFilter = {
  dateFrom: string | null;
  dateTo: string | null;
  title: string | null;
  category: Event["category"] | null;
  status: Event["status"] | null;
};

export const defaultFilter: EventFilter = {
  dateFrom: null,
  dateTo: null,
  title: null,
  category: null,
  status: null,
};

export type EventFilterChangeHandler = <TKey extends keyof EventFilter>(
  key: TKey,
  value: EventFilter[TKey] | "",
) => void;
