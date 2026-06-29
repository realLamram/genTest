import { Card, CardContent, CardHeader, Stack } from "@mui/material";
import {
  type ChangeEvent,
  type ReactElement,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useLocation } from "react-router-dom";
import { useBreakPoints, useUrlParams } from "../../hooks";
import { type Event } from "../../mockData";
import {
  ColumnSelector,
  type Order,
  Pagination,
  type SelectedColumnsProps,
  Table,
  TableProvider,
} from "../../ui";
import { useEventContext } from "../Context";
import { EventFields, EventHeadCells } from "./Fields";
import Filters, { defaultFilter, type EventFilter } from "./Filters";

const PAGE_SIZE = 10;
const eventCategories: Event["category"][] = ["Meeting", "Deadline", "Task"];
const eventStatuses: Event["status"][] = ["Pending", "Completed", "Cancelled"];

const compareEventValues = (
  first: Event[keyof Event],
  second: Event[keyof Event],
  orderBy: keyof Event,
): number => {
  if (orderBy === "date") {
    return new Date(String(first)).getTime() - new Date(String(second)).getTime();
  }

  return String(first).localeCompare(String(second));
};

const getFilterParams = (filter: EventFilter): Record<string, string> => ({
  ...(filter.dateFrom ? { dateFrom: filter.dateFrom } : {}),
  ...(filter.dateTo ? { dateTo: filter.dateTo } : {}),
  ...(filter.title ? { title: filter.title } : {}),
  ...(filter.category ? { category: filter.category } : {}),
  ...(filter.status ? { status: filter.status } : {}),
});

export default function EventTable(): ReactElement {
  const { events: data } = useEventContext();

  const { getParam, setParams, resetParams } = useUrlParams();
  const [order, setOrder] = useState<Order>("desc");
  const [orderBy, setOrderBy] = useState<keyof Event>("date");
  const fetching = false;
  const [selectedColumns, setSelectedColumns] =
    useState<SelectedColumnsProps>(null);
  const [filter, setFilter] = useState<EventFilter>(defaultFilter);

  const [page, setPage] = useState<number>(1);

  const location = useLocation();
  const { downSM } = useBreakPoints();

  useEffect(() => {
    const order = getParam("order") as Order;
    const orderBy = getParam("orderBy") as keyof Event;
    const page = getParam("page") as string;
    const category = getParam("category");
    const status = getParam("status");

    if (order) {
      setOrder(order);
    }
    if (orderBy) {
      setOrderBy(orderBy);
    }
    if (page) {
      setPage(parseInt(page));
    }
    setFilter({
      dateFrom: getParam("dateFrom"),
      dateTo: getParam("dateTo"),
      title: getParam("title"),
      category: eventCategories.includes(category as Event["category"])
        ? (category as Event["category"])
        : null,
      status: eventStatuses.includes(status as Event["status"])
        ? (status as Event["status"])
        : null,
    });
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.size === 0) {
      resetParams();
      setPage(1);
      setOrder("desc");
      setOrderBy("date");
      setFilter(defaultFilter);
    }
  }, [location.search]);

  const [hasInitialized, setHasInitialized] = useState(false);

  useEffect(() => {
    if (!hasInitialized) {
      setHasInitialized(true);
      return;
    }
    const par = {
      ...(order && order !== "desc" ? { order } : {}),
      ...(orderBy && orderBy !== "date" ? { orderBy } : {}),
      ...(page && page !== 1 ? { page: page.toString() } : {}),
      ...getFilterParams(filter),
    };

    setParams(par);
  }, [filter, order, orderBy, page]);

  const fields = EventFields(selectedColumns);

  const headCellsForSelector = EventHeadCells();
  const headCells = EventHeadCells(selectedColumns);
  const filteredData = useMemo(() => {
    return data.filter((event) => {
      const eventDate = new Date(event.date).getTime();
      const dateFrom = filter.dateFrom
        ? new Date(filter.dateFrom).getTime()
        : null;
      const dateTo = filter.dateTo
        ? new Date(`${filter.dateTo}T23:59:59.999`).getTime()
        : null;

      const matchesDateFrom = dateFrom === null || eventDate >= dateFrom;
      const matchesDateTo = dateTo === null || eventDate <= dateTo;
      const matchesTitle =
        !filter.title ||
        event.title.toLowerCase().includes(filter.title.toLowerCase());
      const matchesCategory =
        !filter.category || event.category === filter.category;
      const matchesStatus = !filter.status || event.status === filter.status;

      return (
        matchesDateFrom &&
        matchesDateTo &&
        matchesTitle &&
        matchesCategory &&
        matchesStatus
      );
    });
  }, [data, filter]);

  const sortedData = useMemo(() => {
    return [...filteredData].sort((first, second) => {
      const result = compareEventValues(
        first[orderBy],
        second[orderBy],
        orderBy,
      );
      return order === "asc" ? result : -result;
    });
  }, [filteredData, order, orderBy]);

  const paginatedData = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return sortedData.slice(start, start + PAGE_SIZE);
  }, [page, sortedData]);

  const handlePagination = (_: ChangeEvent<unknown>, page: number) => {
    setPage(page);
  };

  const handleFilterChange = <TKey extends keyof EventFilter>(
    key: TKey,
    value: EventFilter[TKey] | "",
  ) => {
    setFilter((currentFilter) => ({
      ...currentFilter,
      [key]: value || null,
    }));
    setPage(1);
  };

  const handleResetFilter = () => {
    setFilter(defaultFilter);
    setPage(1);
  };

  const $Table: ReactElement = (
    <TableProvider<Event>
      data={paginatedData}
      fetching={fetching}
      headCells={headCells}
      fields={fields}
      noDataMessage="No Events Found"
      // actions={<RowActions<ProductAdoption> />}
      orderBy={orderBy}
      order={order}
      setOrder={setOrder}
      setOrderBy={setOrderBy}
      count={filteredData.length}
      page={page}
      setPage={setPage}
    >
      <Stack
        direction={!downSM ? "row" : "column"}
        sx={{
          justifyContent: "space-between",
          spacing: 1,
          textAlign: "center",
        }}
      >
        <Stack direction="row" sx={{ alignItems: "center" }} spacing={3}>
          <Filters
            filter={filter}
            onChange={handleFilterChange}
            onReset={handleResetFilter}
          />
          <ColumnSelector<Event>
            headCells={headCellsForSelector}
            selectedColumns={selectedColumns}
            onChange={(columns) => {
              setSelectedColumns(columns);
            }}
          />
        </Stack>
      </Stack>
      <Table />
      <Stack direction="row" sx={{ justifyContent: "center" }}>
        <Pagination
          count={filteredData.length}
          page={page}
          onChange={handlePagination}
          fetching={fetching}
          sx={{ marginTop: 1 }}
        />
      </Stack>
    </TableProvider>
  );

  return (
    <Card>
      <CardHeader title="Events" />
      <CardContent>{$Table}</CardContent>
    </Card>
  );
}
