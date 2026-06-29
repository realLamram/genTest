import { type Order } from "../../ui";
import { type Event } from "../../mockData";
import { PAGE_SIZE } from "./constants";
import { type EventFilter } from "./filterTypes";

const compareEventValues = (
  first: Event[keyof Event],
  second: Event[keyof Event],
  orderBy: keyof Event,
): number => {
  if (orderBy === "date") {
    return new Date(String(first)).getTime() - new Date(String(second)).getTime();
  }

  return String(first).localeCompare(String(second));
};

export const filterEvents = (events: Event[], filter: EventFilter): Event[] => {
  return events.filter((event) => {
    const eventDate = new Date(event.date).getTime();
    const dateFrom = filter.dateFrom
      ? new Date(filter.dateFrom).getTime()
      : null;
    const dateTo = filter.dateTo
      ? new Date(`${filter.dateTo}T23:59:59.999`).getTime()
      : null;

    const matchesDateFrom = dateFrom === null || eventDate >= dateFrom;
    const matchesDateTo = dateTo === null || eventDate <= dateTo;
    const matchesTitle =
      !filter.title ||
      event.title.toLowerCase().includes(filter.title.toLowerCase());
    const matchesCategory =
      !filter.category || event.category === filter.category;
    const matchesStatus = !filter.status || event.status === filter.status;

    return (
      matchesDateFrom &&
      matchesDateTo &&
      matchesTitle &&
      matchesCategory &&
      matchesStatus
    );
  });
};

export const sortEvents = (
  events: Event[],
  order: Order,
  orderBy: keyof Event,
): Event[] => {
  return [...events].sort((first, second) => {
    const result = compareEventValues(first[orderBy], second[orderBy], orderBy);
    return order === "asc" ? result : -result;
  });
};

export const paginateEvents = (events: Event[], page: number): Event[] => {
  const start = (page - 1) * PAGE_SIZE;
  return events.slice(start, start + PAGE_SIZE);
};
