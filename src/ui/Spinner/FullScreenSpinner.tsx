import { Backdrop, CircularProgress } from "@mui/material";
import type { ReactElement } from "react";

interface LoadingSpinnerProps {
  open?: boolean;
}

export default function LoadingSpinner({
  open,
}: LoadingSpinnerProps): ReactElement {
  return (
    <Backdrop
      sx={{
        color: "#fff",
        zIndex: (theme) => theme.zIndex.drawer + 1,
      }}
      open={open ?? true}
    >
      <CircularProgress color="inherit" />
    </Backdrop>
  );
}
