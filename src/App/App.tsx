import { type ReactElement } from "react";
import { CssBaseline } from "@mui/material";
import Layout from "./Layout";
import { RouterProvider } from "./Router";
import { IntlProvider } from "react-intl";
import dayjs from "dayjs";
import localizedFormat from "dayjs/plugin/localizedFormat";
import "dayjs/locale/en-gb";
dayjs.extend(localizedFormat);
dayjs.locale("en-gb");

export default function App(): ReactElement {
  return (
    <RouterProvider>
      <IntlProvider locale={"en-gb"}>
        <CssBaseline />
        <Layout />
      </IntlProvider>
    </RouterProvider>
  );
}
