import type { ReactElement } from "react";
import { Box, Paper } from "@mui/material";
import { EventTable } from "./Table";
import { Timeline } from "../ui";

export default function EventView(): ReactElement {
  return (
    <>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "minmax(0, 1.65fr) minmax(360px, 0.85fr)",
          },
          gap: 3,
          alignItems: "start",
          minWidth: 0,
          overflowX: "clip",
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <EventTable />
        </Box>
        <Paper
          elevation={1}
          sx={{
            boxSizing: "border-box",
            maxWidth: "100%",
            minWidth: 0,
            p: 2,
            position: { lg: "sticky" },
            top: { lg: 24 },
            maxHeight: { lg: "calc(100vh - 48px)" },
            overflowY: "auto",
            overflowX: "hidden",
          }}
        >
          <Timeline />
        </Paper>
      </Box>
    </>
  );
}
