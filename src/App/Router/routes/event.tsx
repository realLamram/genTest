import { type LoaderFunctionArgs } from "react-router-dom";
import { NewEventView } from "../../../Event";
import { Resource, RouterAction } from "../../utils";
import { type Loader, type RouterChildren } from "../Router";

export default function event(): RouterChildren[] {
  return [
    {
      path: `${Resource.EVENT}/${RouterAction.NEW}`,
      element: <NewEventView />,
      loader: async ({ params }: LoaderFunctionArgs): Promise<Loader> => ({
        resource: Resource.EVENT,
        action: RouterAction.NEW,
        params,
      }),
    },
  ];
}
