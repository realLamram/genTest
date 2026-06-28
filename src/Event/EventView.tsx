import type { ReactElement } from "react";
import { Box, Paper } from "@mui/material";
import { EventProvider } from "./Context";
import { EventTable } from "./Table";
import { Timeline } from "../ui";

export default function EventView(): ReactElement {
  return (
    <EventProvider>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "minmax(0, 1.65fr) minmax(360px, 0.85fr)",
          },
          gap: 3,
          alignItems: "start",
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <EventTable />
        </Box>
        <Paper
          elevation={1}
          sx={{
            minWidth: 0,
            p: 2,
            position: { lg: "sticky" },
            top: { lg: 24 },
            maxHeight: { lg: "calc(100vh - 48px)" },
            overflow: "auto",
          }}
        >
          <Timeline />
        </Paper>
      </Box>
    </EventProvider>
  );
}
