import type { ReactElement } from "react";
import { EventView } from "../Event";
import { Box } from "@mui/material";

export default function Dashboard(): ReactElement {
  return (
    <Box sx={{ mt: "30px" }}>
      <EventView />
    </Box>
  );
}
