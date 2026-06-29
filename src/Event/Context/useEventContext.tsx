import { useContext } from "react";
import { EventContext } from "./EventContext";

export default function useEventContext() {
  const context = useContext(EventContext);

  if (!context) {
    throw new Error("No EventProvider");
  }

  return context;
}
