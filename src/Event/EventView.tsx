import type { ReactElement } from "react";
import { EventProvider } from "./Context";
import { EventTable } from "./Table";
import { Timeline } from "../ui";

export default function EventView(): ReactElement {
  return (
    <EventProvider>
      <Timeline />
      <EventTable />
    </EventProvider>
  );
}
