import { Card, CardContent, CardHeader, Stack } from "@mui/material";
import {
  type ChangeEvent,
  type ReactElement,
  useEffect,
  useState,
} from "react";
import { useLocation } from "react-router-dom";
import { useBreakPoints, useUrlParams } from "../../hooks";
import { type Event, mockData } from "../../mockData";
import {
  ColumnSelector,
  type Order,
  type SelectedColumnsProps,
  Table,
  TableProvider,
} from "../../ui";
import { EventFields, EventHeadCells } from "./Fields";

export default function EventTable(): ReactElement {
  const { getParam, setParams, resetParams } = useUrlParams();
  const [order, setOrder] = useState<Order>("desc");
  const [orderBy, setOrderBy] = useState<keyof Event>("date");
  const [fetching, setFetching] = useState<boolean>(false);
  const [selectedColumns, setSelectedColumns] =
    useState<SelectedColumnsProps>(null);

  const [page, setPage] = useState<number>(1);

  const [data, setData] = useState<Event[]>(mockData);

  console.log("mockData", data);

  const location = useLocation();
  const { downSM } = useBreakPoints();

  useEffect(() => {
    const order = getParam("order") as Order;
    const orderBy = getParam("orderBy") as keyof Event;
    const page = getParam("page") as string;

    if (order) {
      setOrder(order);
    }
    if (orderBy) {
      setOrderBy(orderBy);
    }
    if (page) {
      setPage(parseInt(page));
    }
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.size === 0) {
      resetParams();
      setPage(1);
      setOrder("desc");
      setOrderBy("date");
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
    };

    setParams(par);
  }, [order, orderBy, page]);

  const fields = EventFields(selectedColumns);

  const headCellsForSelector = EventHeadCells();
  const headCells = EventHeadCells(selectedColumns);

  const handlePagination = (_: ChangeEvent<any>, page: number) => {
    setPage(page);
  };

  const $Table: ReactElement = (
    <TableProvider<Event>
      data={(data ?? []) as unknown as Event[]}
      fetching={fetching}
      headCells={headCells}
      fields={fields}
      noDataMessage="No Events Data Available Yet"
      // actions={<RowActions<ProductAdoption> />}
      orderBy={orderBy}
      order={order}
      setOrder={setOrder}
      setOrderBy={setOrderBy}
      // count={count?.data?.productAdoptionsCount ?? 0}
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
        {/* <Pagination
          count={count?.data?.productAdoptionsCount ?? 0}
          page={page}
          onChange={handlePagination}
          fetching={fetching}
          sx={{ marginTop: 1 }}
        /> */}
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
