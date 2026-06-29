import { CssBaseline } from "@mui/material";
import dayjs from "dayjs";
import "dayjs/locale/en-gb";
import localizedFormat from "dayjs/plugin/localizedFormat";
import { type ReactElement } from "react";
import { EventProvider } from "../Event/Context";
import { IntlProvider } from "react-intl";
import { ValidationProvider } from "../validation";
import Layout from "./Layout";
import { RouterProvider } from "./Router";
dayjs.extend(localizedFormat);
dayjs.locale("en-gb");

export default function App(): ReactElement {
  return (
    <RouterProvider>
      <IntlProvider locale={"en-gb"}>
        <ValidationProvider>
          <EventProvider>
            <CssBaseline />
            <Layout />
          </EventProvider>
        </ValidationProvider>
      </IntlProvider>
    </RouterProvider>
  );
}
