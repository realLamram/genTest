import type { ReactElement } from "react";
import { NewEventForm } from "./NewEventForm";

export default function NewEventView(): ReactElement {
  return (
    <NewEventForm
      onClose={() => {
        console.log("SFDSFSD");
      }}
    />
  );
}
