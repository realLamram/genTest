import { useContext } from "react";
import { EventContext, type EventContextValue } from "./EventContext";

export default function useEventContext() {
  const context = useContext(EventContext);
  return context as EventContextValue;
}
