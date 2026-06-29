import { Box, Typography } from "@mui/material";
import {
  type ChangeEvent,
  type KeyboardEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useEventContext } from "../../Event";
import { Pagination } from "../Navigation";
import { DAYS_PER_PAGE } from "./constants";
import TimelineDayGroup from "./TimelineDayGroup";
import TimelineHeader from "./TimelineHeader";
import { type PendingFocus, type TimelineFocus } from "./types";
import { formatDay, formatShortDay, formatTime, groupByDay } from "./utils";

export default function Timeline() {
  const { events } = useEventContext();
  const groups = useMemo(() => groupByDay(events), [events]);

  const [page, setPage] = useState(1);
  const [focused, setFocused] = useState<TimelineFocus>(null);
  const [announcement, setAnnouncement] = useState("");

  const itemRefs = useRef<(HTMLDivElement | null)[][]>([]);
  const pendingFocus = useRef<PendingFocus | null>(null);

  const pageCount = Math.max(1, Math.ceil(groups.length / DAYS_PER_PAGE));
  const currentPage = Math.min(page, pageCount);
  const visibleGroups = useMemo(() => {
    const start = (currentPage - 1) * DAYS_PER_PAGE;
    return groups.slice(start, start + DAYS_PER_PAGE);
  }, [currentPage, groups]);
  const visibleEventsCount = visibleGroups.reduce(
    (total, [, items]) => total + items.length,
    0,
  );
  const rangeLabel =
    visibleGroups.length > 0
      ? `${formatShortDay(visibleGroups[0][0])} - ${formatShortDay(
          visibleGroups[visibleGroups.length - 1][0],
        )}`
      : "No dates";

  useEffect(() => {
    itemRefs.current = visibleGroups.map((_, gi) => itemRefs.current[gi] ?? []);
  }, [visibleGroups]);

  useEffect(() => {
    if (!pendingFocus.current || visibleGroups.length === 0) return;

    const groupIndex =
      pendingFocus.current === "first-day" ? 0 : visibleGroups.length - 1;
    pendingFocus.current = null;
    itemRefs.current[groupIndex]?.[0]?.focus();
  }, [currentPage, visibleGroups.length]);

  const announce = useCallback((text: string) => setAnnouncement(text), []);

  const handleItemFocus = useCallback(
    (gi: number, ii: number) => {
      const [day, items] = visibleGroups[gi];

      setFocused([gi, ii]);
      announce(
        `${formatDay(day)}, item ${ii + 1} of ${items.length}: ${items[ii].title} at ${formatTime(items[ii].date)}`,
      );
    },
    [announce, visibleGroups],
  );

  const setItemRef = useCallback(
    (gi: number, ii: number, element: HTMLDivElement | null) => {
      if (!itemRefs.current[gi]) itemRefs.current[gi] = [];
      itemRefs.current[gi][ii] = element;
    },
    [],
  );

  const moveFocus = useCallback(
    (gi: number, ii: number) => {
      if (gi < 0 || gi >= visibleGroups.length) return;
      const [day, items] = visibleGroups[gi];
      if (ii < 0 || ii >= items.length) return;

      setFocused([gi, ii]);
      itemRefs.current[gi]?.[ii]?.focus();

      announce(
        `${formatDay(day)}, item ${ii + 1} of ${items.length}: ${items[ii].title} at ${formatTime(items[ii].date)}`,
      );
    },
    [visibleGroups, announce],
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDivElement>, gi: number, ii: number) => {
      switch (e.key) {
        case "ArrowRight":
          e.preventDefault();
          if (gi + 1 < visibleGroups.length) {
            moveFocus(gi + 1, 0);
            announce(`Moved to group: ${formatDay(visibleGroups[gi + 1][0])}`);
          } else if (currentPage < pageCount) {
            pendingFocus.current = "first-day";
            setFocused(null);
            setPage(currentPage + 1);
          }
          break;
        case "ArrowLeft":
          e.preventDefault();
          if (gi - 1 >= 0) {
            moveFocus(gi - 1, 0);
            announce(`Moved to group: ${formatDay(visibleGroups[gi - 1][0])}`);
          } else if (currentPage > 1) {
            pendingFocus.current = "last-day";
            setFocused(null);
            setPage(currentPage - 1);
          }
          break;
        case "ArrowDown":
          e.preventDefault();
          moveFocus(gi, ii + 1);
          break;
        case "ArrowUp":
          e.preventDefault();
          moveFocus(gi, ii - 1);
          break;
      }
    },
    [visibleGroups, moveFocus, announce, currentPage, pageCount],
  );

  const handlePagination = (_: ChangeEvent<unknown>, value: number) => {
    pendingFocus.current = null;
    setPage(value);
    setFocused(null);
  };

  if (events.length === 0) {
    return (
      <Box
        role="status"
        sx={{
          py: 6,
          textAlign: "center",
          color: "text.secondary",
          fontSize: 15,
        }}
      >
        No events yet. Add one using the "New Event" button.
      </Box>
    );
  }

  return (
    <Box sx={{ minWidth: 0, overflowX: "hidden", pb: 1 }}>
      <Box
        aria-live="polite"
        aria-atomic="true"
        sx={{
          position: "absolute",
          width: 1,
          p: 0,
          overflow: "hidden",
          clip: "rect(0 0 0 0)",
          clipPath: "inset(50%)",
          whiteSpace: "nowrap",
          border: 0,
        }}
      >
        {announcement}
      </Box>

      <TimelineHeader
        daysCount={visibleGroups.length}
        eventsCount={visibleEventsCount}
        rangeLabel={rangeLabel}
      />

      <Box
        role="tree"
        aria-label="Event timeline"
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2.5,
          minWidth: 0,
        }}
      >
        {visibleGroups.map((group, gi) => (
          <TimelineDayGroup
            key={group[0]}
            focused={focused}
            group={group}
            groupIndex={gi}
            onItemFocus={handleItemFocus}
            onKeyDown={handleKeyDown}
            setItemRef={setItemRef}
          />
        ))}
      </Box>

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          minWidth: 0,
          maxWidth: "100%",
          pt: 2,
          mt: 2,
          borderTop: "1px solid",
          borderColor: "divider",
        }}
      >
        <Pagination
          count={groups.length}
          page={currentPage}
          pageSize={DAYS_PER_PAGE}
          onChange={handlePagination}
          fetching={false}
          aria-label="Timeline days pagination"
          sx={{
            "& .MuiPaginationItem-root": {
              minWidth: 28,
            },
          }}
        />
      </Box>

      <Typography
        variant="caption"
        aria-hidden="true"
        sx={{
          display: "block",
          textAlign: "center",
          color: "text.disabled",
          mt: 2,
        }}
      >
        ← → navigate between days and pages · ↑ ↓ navigate within a day
      </Typography>
    </Box>
  );
}
