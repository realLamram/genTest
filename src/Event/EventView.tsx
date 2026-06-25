import { Box } from "@mui/material";
import type { ReactElement } from "react";
import { EventTable } from "./Table";

export default function EventView(): ReactElement {
  return (
    <>
      <Box sx={{ mt: "30px" }}>EventView</Box>
      <EventTable />
    </>
  );
}
