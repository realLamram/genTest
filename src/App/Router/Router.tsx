import { type ReactElement } from "react";
import {
    createBrowserRouter,
    type LoaderFunctionArgs,
    type Params,
    RouterProvider
} from "react-router-dom";
import App from "../App";

import { Dashboard } from "../../Dashboard";
import { FullScreenSafeticaSpinner } from "../../ui";
import NotFoundPage from "../NotFoundPage";
import { Resource, RouterAction } from "../utils";
import { event } from "./routes";

export type RouterChildren = {
  path: string;
  element: ReactElement;
  loader?: (args: LoaderFunctionArgs) => Promise<Loader>;
  errorElement?: ReactElement;
  children?: RouterChildren[];
};

export type Loader = {
  resource?: Resource | string;
  action?: string;
  params?: Params<string>;
};

const router = () =>
  createBrowserRouter([
    {
      path: "/",
      element: <App />,
      HydrateFallback: () => <FullScreenSafeticaSpinner />,
      errorElement: <div>Something is wrong!</div>,
      children: [
        {
          path: "/",
          element: <Dashboard />,
          loader: async ({ params }: LoaderFunctionArgs): Promise<Loader> => ({
            resource: Resource.DASHBOARD,
            action: RouterAction.INDEX,
            params,
          }),
          errorElement: <div>Something is wrong!</div>,
        },
        ...event(),

        {
          path: "*",
          element: <NotFoundPage />,
          loader: async ({ params }: LoaderFunctionArgs): Promise<Loader> => ({
            resource: "notfound",
            action: "index",
            params,
          }),
        },
      ],
    },
  ]);

export default function Router(): ReactElement {
  return <RouterProvider router={router()} />;
}
