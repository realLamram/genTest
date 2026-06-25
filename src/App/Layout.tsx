import { Box, Container } from "@mui/material";
import { type ReactElement } from "react";
import { Outlet } from "react-router-dom";
import Topbar from "./Topbar";

export default function Layout(): ReactElement {
  return (
    <Box sx={{ display: "flex", flexDirection: "column" }}>
      <Topbar />

      <Container maxWidth="xl">
        <Outlet />
      </Container>
    </Box>
  );
}
