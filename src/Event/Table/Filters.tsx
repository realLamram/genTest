import FilterListIcon from "@mui/icons-material/FilterList";
import { Badge, MenuItem, Popover, Stack, TextField } from "@mui/material";
import { type MouseEvent, type ReactElement, useState } from "react";
import { type Event } from "../../mockData";
import { type EventFilter, type EventFilterChangeHandler } from "./filterTypes";
import { Button } from "../../ui";

type FiltersProps = {
  filter: EventFilter;
  onChange: EventFilterChangeHandler;
  onReset: () => void;
};

const getActiveFilterCount = (filter: EventFilter): number => {
  return Object.values(filter).filter(Boolean).length;
};

export default function Filters(props: FiltersProps): ReactElement {
  const { filter, onChange, onReset } = props;
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const open = Boolean(anchorEl);
  const activeFilterCount = getActiveFilterCount(filter);
  const popoverId = open ? "event-filters-popover" : undefined;

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  return (
    <>
      <Badge
        badgeContent={activeFilterCount}
        color="primary"
        invisible={activeFilterCount === 0}
      >
        <Button
          aria-controls={popoverId}
          aria-expanded={open}
          aria-haspopup="dialog"
          icon={<FilterListIcon />}
          tooltip="Filters"
          variant={activeFilterCount ? "contained" : "outlined"}
          size="small"
          onClick={handleClick}
          disabled={open}
        >
          Filters
        </Button>
      </Badge>
      <Popover
        id="event-filters-popover"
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
