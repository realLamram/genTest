import AddIcon from "@mui/icons-material/Add";
import { Card, CardContent, CardHeader, Stack } from "@mui/material";
import { type ChangeEvent, type ReactElement, useMemo, useState } from "react";
import { Resource, RouterAction } from "../../App/utils";
import { type Event } from "../../mockData";
import {
  Button,
  ColumnSelector,
  Pagination,
  type SelectedColumnsProps,
  Table,
  TableProvider,
} from "../../ui";
import { useEventContext } from "../Context";
import { EventFields, EventHeadCells } from "./Fields";
import Filters from "./Filters";
import RowActions from "./RowActions";
import { filterEvents, paginateEvents, sortEvents } from "./data";
import { defaultFilter, type EventFilter } from "./filterTypes";
import { useEventTableUrlState } from "./urlState";

export default function EventTable(): ReactElement {
  const { events: data } = useEventContext();
  const [selectedColumns, setSelectedColumns] =
    useState<SelectedColumnsProps>(null);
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
  const filteredData = useMemo(
    () => filterEvents(data, filter),
    [data, filter],
  );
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

  const toolbar = (
    <Stack
      direction="row"
      spacing={1}
      sx={{
        alignItems: { xs: "stretch", sm: "center" },
        justifyContent: "flex-end",
        width: { xs: "100%", sm: "auto" },
      }}
    >
      <Button
        url={`/${Resource.EVENTS}/${RouterAction.NEW}`}
        icon={<AddIcon />}
        variant="contained"
        size="small"
      >
        Add Event
      </Button>
      <Stack
        direction="row"
        spacing={1}
        sx={{
          alignItems: "center",
          justifyContent: { xs: "flex-end", sm: "flex-start" },
        }}
      >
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
  );

  const $Table: ReactElement = (
    <TableProvider<Event>
      data={paginatedData}
      fetching={false}
      error={false}
      errorMessage="Unable to load events"
      headCells={headCells}
      fields={fields}
      noDataMessage="No Events Found"
      actions={<RowActions<Event> />}
      orderBy={orderBy}
      order={order}
      setOrder={setOrder}
      setOrderBy={setOrderBy}
      count={filteredData.length}
      page={page}
      setPage={setPage}
    >
      <Table aria-label="Events table" />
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
      <CardHeader
        title="Events"
        action={toolbar}
        sx={{
          alignItems: { xs: "stretch", sm: "center" },
          gap: 2,
          pb: 1,
          "& .MuiCardHeader-content": {
            minWidth: 0,
          },
          "& .MuiCardHeader-action": {
            alignSelf: "center",
            m: 0,
            width: { xs: "100%", sm: "auto" },
          },
        }}
      />
      <CardContent>{$Table}</CardContent>
    </Card>
  );
}
