import { AppBar, Toolbar, Typography } from "@mui/material";
import type { ReactElement } from "react";
import { Link } from "../ui";

export default function TopBar(): ReactElement {
  return (
    <AppBar position="sticky">
      <Toolbar variant="dense">
        <Link url="/" color="inherit" underline="none">
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            My Test App
          </Typography>
        </Link>
      </Toolbar>
    </AppBar>
  );
}
