import { createContext } from "react";

export interface AppEvent {
  id: string;
  title: string;
  date: string;
  description?: string;
}

export interface EventContextValue {
  events: AppEvent[];
  addEvent: (event: Omit<AppEvent, "id">) => void;
  updateEvent: (event: AppEvent) => void;
}

export const EventContext = createContext<EventContextValue>({
  events: [],
  addEvent: () => {},
  updateEvent: () => {},
});
