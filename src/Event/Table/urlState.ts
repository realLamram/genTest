import {
  type Dispatch,
  type SetStateAction,
  useCallback,
  useMemo,
  useRef,
} from "react";
import { useLocation } from "react-router-dom";
import { useUrlParams } from "../../hooks";
import { Categories, Statuses, type Event } from "../../mockData";
import { type Order } from "../../ui";
import { EVENT_ORDER_FIELDS } from "./constants";
import { type EventFilter } from "./filterTypes";

export type EventTableUrlState = {
  filter: EventFilter;
  order: Order;
  orderBy: keyof Event;
  page: number;
};

const getFilterParams = (filter: EventFilter): Record<string, string> => ({
  ...(filter.dateFrom ? { dateFrom: filter.dateFrom } : {}),
  ...(filter.dateTo ? { dateTo: filter.dateTo } : {}),
  ...(filter.title ? { title: filter.title } : {}),
  ...(filter.category ? { category: filter.category } : {}),
  ...(filter.status ? { status: filter.status } : {}),
});

const getEventTableUrlState = (search: string): EventTableUrlState => {
  const params = new URLSearchParams(search);
  const orderParam = params.get("order");
  const orderByParam = params.get("orderBy") as keyof Event | null;
  const pageParam = Number(params.get("page"));
  const category = params.get("category");
  const status = params.get("status");

  return {
    order: orderParam === "asc" || orderParam === "desc" ? orderParam : "desc",
    orderBy:
      orderByParam && EVENT_ORDER_FIELDS.includes(orderByParam)
        ? orderByParam
        : "date",
    page: Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1,
    filter: {
      dateFrom: params.get("dateFrom"),
      dateTo: params.get("dateTo"),
      title: params.get("title"),
      category: Categories.includes(category as Event["category"])
        ? (category as Event["category"])
        : null,
      status: Statuses.includes(status as Event["status"])
        ? (status as Event["status"])
        : null,
    },
  };
};

const getEventTableParams = (
  state: EventTableUrlState,
): Record<string, string> => ({
  ...(state.order !== "desc" ? { order: state.order } : {}),
  ...(state.orderBy !== "date" ? { orderBy: String(state.orderBy) } : {}),
  ...(state.page !== 1 ? { page: state.page.toString() } : {}),
  ...getFilterParams(state.filter),
});

const resolveSetStateAction = <TValue,>(
  action: SetStateAction<TValue>,
  currentValue: TValue,
): TValue => {
  return typeof action === "function"
    ? (action as (value: TValue) => TValue)(currentValue)
    : action;
};

export const useEventTableUrlState = () => {
  const { setParams } = useUrlParams();
  const location = useLocation();
  const pendingOrder = useRef<Order | null>(null);

  const urlState = useMemo(
    () => getEventTableUrlState(location.search),
    [location.search],
  );
  const { order, orderBy, page } = urlState;

  const updateUrlState = useCallback(
    (nextState: Partial<EventTableUrlState>) => {
      setParams(getEventTableParams({ ...urlState, ...nextState }));
    },
    [setParams, urlState],
  );

  const setOrder: Dispatch<SetStateAction<Order>> = useCallback(
    (action) => {
      const nextOrder = resolveSetStateAction(action, order);
      pendingOrder.current = nextOrder;
      updateUrlState({ order: nextOrder });
    },
    [order, updateUrlState],
  );

  const setOrderBy: Dispatch<SetStateAction<keyof Event>> = useCallback(
    (action) => {
      const nextOrderBy = resolveSetStateAction(action, orderBy);
      const nextOrder = pendingOrder.current ?? order;
      pendingOrder.current = null;
      updateUrlState({ order: nextOrder, orderBy: nextOrderBy });
    },
    [order, orderBy, updateUrlState],
  );

  const setPage: Dispatch<SetStateAction<number>> = useCallback(
    (action) => {
      updateUrlState({ page: resolveSetStateAction(action, page) });
    },
    [page, updateUrlState],
  );

  return {
    ...urlState,
    setOrder,
    setOrderBy,
    setPage,
    updateUrlState,
  };
};
