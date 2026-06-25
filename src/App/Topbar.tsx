import { AppBar, Toolbar, Typography } from "@mui/material";
import type { ReactElement } from "react";

export default function TopBar(): ReactElement {
  return (
    <AppBar position="static">
      <Toolbar variant="dense">
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          My Test App
        </Typography>
      </Toolbar>
    </AppBar>
  );
}
