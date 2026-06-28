import { useCallback, useState, type ReactNode } from "react";
import { EventContext, type AppEvent } from "./EventContext";
import { mockData } from "../../mockData";

export default function EventProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<AppEvent[]>(mockData || []);

  const addEvent = useCallback((ev: Omit<AppEvent, "id">) => {
    setEvents((prev) => [...prev, { ...ev, id: crypto.randomUUID() }]);
  }, []);

  const updateEvent = useCallback((ev: AppEvent) => {
    setEvents((prev) => prev.map((e) => (e.id === ev.id ? ev : e)));
  }, []);

  return (
    <EventContext.Provider value={{ events, addEvent, updateEvent }}>
      {children}
    </EventContext.Provider>
  );
}
