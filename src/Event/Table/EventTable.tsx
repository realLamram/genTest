import { Card, CardContent, CardHeader, Stack } from "@mui/material";
import { type ChangeEvent, type ReactElement, useMemo, useState } from "react";
import { useBreakPoints } from "../../hooks";
import { type Event } from "../../mockData";
import {
  ColumnSelector,
  Pagination,
  type SelectedColumnsProps,
  Table,
  TableProvider,
} from "../../ui";
import { useEventContext } from "../Context";
import { EventFields, EventHeadCells } from "./Fields";
import Filters from "./Filters";
import { filterEvents, paginateEvents, sortEvents } from "./data";
import { defaultFilter, type EventFilter } from "./filterTypes";
import { useEventTableUrlState } from "./urlState";

export default function EventTable(): ReactElement {
  const { events: data } = useEventContext();
  const [selectedColumns, setSelectedColumns] =
    useState<SelectedColumnsProps>(null);
  const { downSM } = useBreakPoints();
  const {
    filter,
    order,
    orderBy,
    page,
    setOrder,
    setOrderBy,
    setPage,
    updateUrlState,
  } = useEventTableUrlState();

  const fields = EventFields(selectedColumns);
  const headCellsForSelector = EventHeadCells();
  const headCells = EventHeadCells(selectedColumns);
  const filteredData = useMemo(() => filterEvents(data, filter), [data, filter]);
  const sortedData = useMemo(
    () => sortEvents(filteredData, order, orderBy),
    [filteredData, order, orderBy],
  );
  const paginatedData = useMemo(
    () => paginateEvents(sortedData, page),
    [page, sortedData],
  );

  const handlePagination = (_: ChangeEvent<unknown>, page: number) => {
    updateUrlState({ page });
  };

  const handleFilterChange = <TKey extends keyof EventFilter>(
    key: TKey,
    value: EventFilter[TKey] | "",
  ) => {
    updateUrlState({
      filter: {
        ...filter,
        [key]: value || null,
      },
      page: 1,
    });
  };

  const handleResetFilter = () => {
    updateUrlState({ filter: defaultFilter, page: 1 });
  };

  const $Table: ReactElement = (
    <TableProvider<Event>
      data={paginatedData}
      fetching={false}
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
          fetching={false}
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
