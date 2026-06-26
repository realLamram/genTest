import { Button, MenuItem, Popover, Stack, TextField } from "@mui/material";
import { type ReactElement, useRef, useState } from "react";
import { type Event } from "../../mockData";
import { ToggleFilter } from "../../ui";

export type EventFilter = {
  dateFrom: string | null;
  dateTo: string | null;
  title: string | null;
  category: Event["category"] | null;
  status: Event["status"] | null;
};

export const defaultFilter: EventFilter = {
  dateFrom: null,
  dateTo: null,
  title: null,
  category: null,
  status: null,
};

export type EventFilterChangeHandler = <TKey extends keyof EventFilter>(
  key: TKey,
  value: EventFilter[TKey] | "",
) => void;

type FiltersProps = {
  filter: EventFilter;
  onChange: EventFilterChangeHandler;
  onReset: () => void;
};

export default function Filters(props: FiltersProps): ReactElement {
  const { filter, onChange, onReset } = props;
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const buttonRef = useRef<HTMLSpanElement | null>(null);
  const open = Boolean(anchorEl);
  const activeFilter = Object.fromEntries(
    Object.entries(filter).filter(([, value]) => value),
  );

  return (
    <>
      <span ref={buttonRef}>
        <ToggleFilter
          filter={activeFilter}
          openDialog={open}
          onClick={() => setAnchorEl(buttonRef.current)}
          size="small"
        />
      </span>
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
      >
        <Stack direction="column" spacing={2} sx={{ p: 2, width: 260 }}>
          <TextField
            label="Date from"
            type="date"
            size="small"
            value={filter.dateFrom ?? ""}
            onChange={(event) => onChange("dateFrom", event.target.value)}
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <TextField
            label="Date to"
            type="date"
            size="small"
            value={filter.dateTo ?? ""}
            onChange={(event) => onChange("dateTo", event.target.value)}
            slotProps={{ inputLabel: { shrink: true } }}
          />
          <TextField
            label="Title"
            size="small"
            value={filter.title ?? ""}
            onChange={(event) => onChange("title", event.target.value)}
          />
          <TextField
            select
            label="Category"
            size="small"
            value={filter.category ?? ""}
            onChange={(event) =>
              onChange("category", event.target.value as Event["category"] | "")
            }
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="Meeting">Meeting</MenuItem>
            <MenuItem value="Deadline">Deadline</MenuItem>
            <MenuItem value="Task">Task</MenuItem>
          </TextField>
          <TextField
            select
            label="Status"
            size="small"
            value={filter.status ?? ""}
            onChange={(event) =>
              onChange("status", event.target.value as Event["status"] | "")
            }
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="Pending">Pending</MenuItem>
            <MenuItem value="Completed">Completed</MenuItem>
            <MenuItem value="Cancelled">Cancelled</MenuItem>
          </TextField>
          <Button size="small" onClick={onReset}>
            Clear filters
          </Button>
        </Stack>
      </Popover>
    </>
  );
}
