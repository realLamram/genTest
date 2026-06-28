import { createContext } from "react";
import { type Event } from "../../mockData";

export interface EventContextValue {
  events: Event[];
  addEvent: (event: Omit<Event, "id">) => void;
  updateEvent: (event: Event) => void;
}

export const EventContext = createContext<EventContextValue>({
  events: [],
  addEvent: () => {},
  updateEvent: () => {},
});
