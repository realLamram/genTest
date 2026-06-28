import { useCallback, useState, type ReactNode } from "react";
import { EventContext } from "./EventContext";
import { mockData, type Event } from "../../mockData";

export default function EventProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<Event[]>(mockData || []);

  const addEvent = useCallback((ev: Omit<Event, "id">) => {
    setEvents((prev) => [...prev, { ...ev, id: crypto.randomUUID() }]);
  }, []);

  const updateEvent = useCallback((ev: Event) => {
    setEvents((prev) => prev.map((e) => (e.id === ev.id ? ev : e)));
  }, []);

  return (
    <EventContext.Provider value={{ events, addEvent, updateEvent }}>
      {children}
    </EventContext.Provider>
  );
}
