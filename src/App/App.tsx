import { type ReactElement } from "react";
import { CssBaseline } from "@mui/material";
import Layout from "./Layout";
import { RouterProvider } from "./Router";

export default function App(): ReactElement {
  return (
    <RouterProvider>
      <CssBaseline />
      <Layout />
    </RouterProvider>
  );
}
